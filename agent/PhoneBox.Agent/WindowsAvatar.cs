namespace PhoneBox.Agent;

/// <summary>
/// The Windows account picture of the user running the agent, for the Feed clock's avatar. Windows keeps it in
/// %APPDATA%\Microsoft\Windows\AccountPictures\*.accountpicture-ms, a container that holds the picture at several sizes
/// as plain PNG or JPEG streams; the biggest one is returned. Read-only, only that folder, never a path from the phone.
/// </summary>
public static class WindowsAvatar
{
    private static readonly byte[] PngSignature = [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A];
    private static readonly byte[] PngEnd = [0x49, 0x45, 0x4E, 0x44, 0xAE, 0x42, 0x60, 0x82];

    /// <summary>The picture bytes and their content type, or null (not Windows, no picture set, nothing readable).</summary>
    public static (byte[] Bytes, string ContentType)? Read()
    {
        if (!OperatingSystem.IsWindows()) return null;
        try
        {
            var dir = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "Microsoft", "Windows", "AccountPictures");
            if (!Directory.Exists(dir)) return null;
            var file = new DirectoryInfo(dir).GetFiles("*.accountpicture-ms").OrderByDescending(f => f.LastWriteTimeUtc).FirstOrDefault();
            return file is null || file.Length > 8_000_000 ? null : Biggest(File.ReadAllBytes(file.FullName));
        }
        catch (Exception ex) when (ex is IOException or UnauthorizedAccessException)
        {
            return null;
        }
    }

    /// <summary>The largest PNG or JPEG stream inside a container; null when there is none.</summary>
    internal static (byte[] Bytes, string ContentType)? Biggest(byte[] data)
    {
        (int Start, int Length, string Type)? best = null;
        for (var i = 0; i + 8 < data.Length; i++)
        {
            if (data.AsSpan(i, 8).SequenceEqual(PngSignature))
            {
                var end = data.AsSpan(i).IndexOf(PngEnd);
                if (end >= 0 && (best is null || end + 8 > best.Value.Length)) best = (i, end + 8, "image/png");
            }
            else if (data[i] == 0xFF && data[i + 1] == 0xD8 && data[i + 2] == 0xFF)
            {
                // the end of the stream: the last FF D9 before the next stream or the end of the data
                var end = data.AsSpan(i).IndexOf((byte[])[0xFF, 0xD9]);
                if (end >= 0 && (best is null || end + 2 > best.Value.Length)) best = (i, end + 2, "image/jpeg");
            }
        }
        return best is { } b ? (data.AsSpan(b.Start, b.Length).ToArray(), b.Type) : null;
    }
}
