using System;
using System.Diagnostics;
using System.IO;
using System.IO.Compression;
using System.Reflection;
using System.Windows.Forms;

internal static class StartLite
{
    [STAThread]
    private static void Main()
    {
        try
        {
            if (Process.GetProcessesByName("pebbly").Length != 0)
            {
                MessageBox.Show("Exit the existing Pebbly from its tray icon, then open this file again.", "Pebbly Lite", MessageBoxButtons.OK, MessageBoxIcon.Information);
                return;
            }
            string root = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "PebblyLite", "Apps");
            Directory.CreateDirectory(root);
            string final = Path.Combine(root, "receiver-v2");
            if (!File.Exists(Path.Combine(final, "pebbly.exe")) || !File.Exists(Path.Combine(final, "tv", "tv.js")))
            {
                string temp = Path.Combine(root, ".install-" + Guid.NewGuid().ToString("N"));
                Directory.CreateDirectory(temp);
                try
                {
                    string zip = Path.Combine(temp, "payload.zip");
                    using (Stream input = Assembly.GetExecutingAssembly().GetManifestResourceStream("payload.zip"))
                    using (FileStream output = File.Create(zip))
                    {
                        if (input == null) throw new InvalidOperationException("Missing bundled application.");
                        input.CopyTo(output);
                    }
                    string app = Path.Combine(temp, "app");
                    ZipFile.ExtractToDirectory(zip, app);
                    if (!File.Exists(Path.Combine(app, "pebbly.exe"))) throw new InvalidOperationException("Incomplete package.");
                    if (Directory.Exists(final)) final += "-" + Guid.NewGuid().ToString("N");
                    Directory.Move(app, final);
                }
                finally { if (Directory.Exists(temp)) Directory.Delete(temp, true); }
            }
            Environment.SetEnvironmentVariable("PEBBLY_TOP_ISLAND", "1");
            Process.Start(new ProcessStartInfo(Path.Combine(final, "pebbly.exe")) { WorkingDirectory = final, UseShellExecute = false });
        }
        catch (Exception ex)
        {
            MessageBox.Show(ex.Message, "Pebbly Lite", MessageBoxButtons.OK, MessageBoxIcon.Error);
        }
    }
}
