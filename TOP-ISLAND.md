# Pebbly Lite — portable custom Windows build

Quit the old Pebbly first (tray icon > Exit). Extract the complete ZIP into a new
folder and run START-LITE.bat. No development tools, GitHub account, or build are
needed to run a successfully compiled package.

## Features
- Original music player, album artwork, controls, clock and weather design.
- TV / radio / IPTV panel, with the existing channel lists and streaming support.
- Switch activities with the mouse wheel over the island. Right-click the tray
  icon for Weather, TV / Radio / IPTV, Notifications, Settings and Exit.
- The notification previews are experimental. Right-click the tray icon and
  select Enable notification previews, then grant the Windows permission if offered.
  The reader polls the official Windows notification API asynchronously and displays
  up to eight current notification previews in the original cards; use the wheel to
  switch between them and click to expand. Only Windows notifications are read,
  not app conversations. Preview text is limited to 120 characters and titles to 40.
  Notification contents are never written to disk or uploaded. Choose Disable
  notification previews to clear the previews and stop reading. Permission must be
  enabled for the current session. The separate Windows notification center item
  is the fallback for systems that do not support this API in unpackaged apps.
- The Lite settings are stored separately in %APPDATA%\PebblyLite. On first launch
  it imports the original appearance/weather settings if found, without overwriting
  the previous settings. Autostart is initially off. The existing TV profile is
  retained for IPTV lists. The old Pebbly and Lite should not run simultaneously.
- Game tracking, Bluetooth/headset tracking, sports, screen time, Claude hooks,
  screenshot monitoring, file-transfer monitoring and upstream auto-updates
  are disabled; the original settings window remains available for appearance,
  weather, music and other relevant controls. Some inactive worker types remain
  in the original code. Resource use has not been measured on Windows.

This is an unsigned custom fork, not an official Pebbly release. A successful
build and automated tests do not establish working notification access or all
live streams on a user's Windows installation.

Source: https://github.com/hichamelahnoud/pebbly/tree/pebbly-lite
Upstream: https://github.com/nixesty/pebbly
Copyright 2026 nixesty; GPL-3.0-only. See LICENSE and upstream asset notices.
