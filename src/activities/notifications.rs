//! Opt-in, in-memory Windows notification previews. Poll async operations without blocking
//! the UI thread or using undocumented notification databases. No notifications are persisted.
use windows::UI::Notifications::{KnownNotificationBindings, NotificationKinds, UserNotification};
use windows::UI::Notifications::Management::{UserNotificationListener, UserNotificationListenerAccessStatus as Access};
use windows_collections::IVectorView;
use windows_future::{AsyncStatus, IAsyncOperation};

pub const PREFIX: &str = "windows-notification:";
#[derive(Clone)]
pub struct Notice {
    pub id: String,
    pub app: String,
    pub title: String,
    pub body: String,
    created: i64,
}

impl Notice {
    fn from_os(n: UserNotification) -> windows::core::Result<Self> {
        let app = n.AppInfo().and_then(|i| i.DisplayInfo()).and_then(|i| i.DisplayName())
            .map(|s| s.to_string_lossy()).unwrap_or_else(|_| "Windows".into());
        let binding = n.Notification()?.Visual()?.GetBinding(&KnownNotificationBindings::ToastGeneric()?)?;
        let texts = binding.GetTextElements()?;
        let mut lines = (0..texts.Size()?.min(16)).filter_map(|i| texts.GetAt(i).ok())
            .filter_map(|t| t.Text().ok()).map(|s| s.to_string_lossy())
            .filter(|s| !s.trim().is_empty());
        let title = lines.next().unwrap_or_else(|| app.clone());
        let body = lines.collect::<Vec<_>>().join(" · ");
        Ok(Self { id: format!("{PREFIX}{}", n.Id()?), app, title, body, created: n.CreationTime()?.UniversalTime })
    }
}

#[derive(Default)]
pub struct Reader {
    listener: Option<UserNotificationListener>,
    permission: Option<IAsyncOperation<Access>>,
    pending: Option<IAsyncOperation<IVectorView<UserNotification>>>,
}

pub enum Poll { Idle, Denied, Snapshot(Vec<Notice>) }

impl Reader {
    pub fn active(&self) -> bool { self.listener.is_some() }
    // Called only by an explicit user gesture, on the window's UI thread.
    pub fn enable(&mut self) -> windows::core::Result<()> {
        if self.active() { return Ok(()); }
        let listener = UserNotificationListener::Current()?;
        let permission = listener.RequestAccessAsync()?;
        self.listener = Some(listener);
        self.permission = Some(permission);
        Ok(())
    }

    pub fn disable(&mut self) {
        if let Some(op) = self.permission.take() { let _ = op.Cancel(); }
        if let Some(op) = self.pending.take() { let _ = op.Cancel(); }
        self.listener = None;
    }

    fn advance(&mut self) -> windows::core::Result<Poll> {
        let Some(listener) = self.listener.as_ref() else { return Ok(Poll::Idle); };
        if let Some(op) = self.permission.as_ref() {
            if op.Status()? == AsyncStatus::Started { return Ok(Poll::Idle); }
            let granted = op.GetResults()? == Access::Allowed;
            self.permission = None;
            if !granted { return Ok(Poll::Denied); }
        }
        if listener.GetAccessStatus()? != Access::Allowed { return Ok(Poll::Denied); }
        if let Some(op) = self.pending.as_ref() {
            if op.Status()? == AsyncStatus::Started { return Ok(Poll::Idle); }
            let data = op.GetResults()?;
            self.pending = None;
            let mut notices: Vec<_> = (0..data.Size()?).filter_map(|i| data.GetAt(i).ok())
                .filter_map(|n| Notice::from_os(n).ok()).collect();
            notices.sort_by_key(|n| std::cmp::Reverse(n.created));
            notices.truncate(8);
            return Ok(Poll::Snapshot(notices));
        }
        self.pending = Some(listener.GetNotificationsAsync(NotificationKinds::Toast)?);
        Ok(Poll::Idle)
    }

    pub fn poll(&mut self) -> Poll {
        match self.advance() {
            Ok(Poll::Denied) | Err(_) => { self.disable(); Poll::Denied },
            Ok(result) => result,
        }
    }
}
