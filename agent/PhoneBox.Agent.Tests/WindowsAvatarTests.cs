using Xunit;

namespace PhoneBox.Agent.Tests;

public class WindowsAvatarTests
{
    private static readonly byte[] PngHead = [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A];
    private static readonly byte[] PngEnd = [0x49, 0x45, 0x4E, 0x44, 0xAE, 0x42, 0x60, 0x82];

    private static byte[] Png(int body) => [.. PngHead, .. new byte[body], .. PngEnd];

    [Fact]
    public void BiggestReturnsTheLargestStreamOfTheContainer()
    {
        var small = Png(10);
        var big = Png(200);
        var container = new byte[] { 1, 2, 3 }.Concat(small).Concat(new byte[] { 9, 9 }).Concat(big).Concat(new byte[] { 7 }).ToArray();
        var pic = WindowsAvatar.Biggest(container);
        Assert.NotNull(pic);
        Assert.Equal("image/png", pic!.Value.ContentType);
        Assert.Equal(big, pic.Value.Bytes);
    }

    [Fact]
    public void BiggestFindsAJpegAndNothingInPlainData()
    {
        var jpeg = new byte[] { 0xFF, 0xD8, 0xFF, 0xE0, 1, 2, 3, 0xFF, 0xD9 };
        Assert.Equal("image/jpeg", WindowsAvatar.Biggest([0, 0, .. jpeg, 0])!.Value.ContentType);
        Assert.Null(WindowsAvatar.Biggest(new byte[100]));
    }
}
