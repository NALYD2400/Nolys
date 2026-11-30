param([string]$AppRoot = (Split-Path $PSScriptRoot -Parent), [switch]$ModulesOnly)
$ErrorActionPreference = 'Stop'
$AppRoot = (Resolve-Path -LiteralPath $AppRoot).Path
Add-Type -AssemblyName System.Drawing

$cropHelper = @'
using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class BrandIconProcessor {
    public static void ExportCenteredSquare(string sourcePath, string destPath, int canvasSize, int maxContentSize) {
        using (var src = new Bitmap(sourcePath))
        using (var argb = new Bitmap(src.Width, src.Height, PixelFormat.Format32bppArgb)) {
            using (var g = Graphics.FromImage(argb)) {
                g.CompositingMode = CompositingMode.SourceCopy;
                g.DrawImage(src, 0, 0, src.Width, src.Height);
            }
            int w = argb.Width, h = argb.Height;
            var data = argb.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
            int bytes = Math.Abs(data.Stride) * h;
            byte[] buf = new byte[bytes];
            Marshal.Copy(data.Scan0, buf, 0, bytes);

            int minX = w, maxX = -1, minY = h, maxY = -1;
            for (int y = 0; y < h; y++) {
                int row = y * data.Stride;
                for (int x = 0; x < w; x++) {
                    int idx = row + x * 4;
                    byte a = buf[idx + 3];
                    if (a <= 10) {
                        buf[idx] = 0; buf[idx + 1] = 0; buf[idx + 2] = 0; buf[idx + 3] = 0;
                    } else if (a > 32) {
                        if (x < minX) minX = x;
                        if (x > maxX) maxX = x;
                        if (y < minY) minY = y;
                        if (y > maxY) maxY = y;
                    }
                }
            }
            if (maxX < minX) { minX = 0; maxX = w - 1; minY = 0; maxY = h - 1; }
            int pad = 12;
            minX = Math.Max(0, minX - pad); minY = Math.Max(0, minY - pad);
            maxX = Math.Min(w - 1, maxX + pad); maxY = Math.Min(h - 1, maxY + pad);
            for (int y = 0; y < h; y++) {
                int row = y * data.Stride;
                for (int x = 0; x < w; x++) {
                    if (x < minX || x > maxX || y < minY || y > maxY) {
                        int idx = row + x * 4;
                        buf[idx] = 0; buf[idx + 1] = 0; buf[idx + 2] = 0; buf[idx + 3] = 0;
                    }
                }
            }
            Marshal.Copy(buf, 0, data.Scan0, bytes);
            argb.UnlockBits(data);

            int cw = maxX - minX + 1, ch = maxY - minY + 1;
            double scale = Math.Min((double)maxContentSize / cw, (double)maxContentSize / ch);
            int nw = Math.Max(1, (int)Math.Round(cw * scale));
            int nh = Math.Max(1, (int)Math.Round(ch * scale));
            int dx = (canvasSize - nw) / 2;
            int dy = (canvasSize - nh) / 2;

            using (var outBmp = new Bitmap(canvasSize, canvasSize, PixelFormat.Format32bppArgb)) {
                using (var g = Graphics.FromImage(outBmp)) {
                    g.Clear(Color.Transparent);
                    g.CompositingMode = CompositingMode.SourceCopy;
                    g.InterpolationMode = InterpolationMode.HighQualityBicubic;
                    g.PixelOffsetMode = PixelOffsetMode.HighQuality;
                    g.SmoothingMode = SmoothingMode.HighQuality;
                    g.DrawImage(argb, new Rectangle(dx, dy, nw, nh), new Rectangle(minX, minY, cw, ch), GraphicsUnit.Pixel);
                }
                outBmp.Save(destPath, ImageFormat.Png);
            }
        }
    }
}
'@
$drawingTypes = @(
    [System.Drawing.Bitmap],
    [System.Drawing.Image],
    [System.Drawing.Graphics],
    [System.Drawing.Rectangle],
    [System.Drawing.Color],
    [System.Drawing.Drawing2D.CompositingMode],
    [System.Drawing.Imaging.ImageFormat],
    [System.Runtime.InteropServices.Marshal]
)
$referenced = New-Object 'System.Collections.Generic.HashSet[string]'
foreach ($type in $drawingTypes) {
    for ($t = $type; $t; $t = $t.BaseType) {
        if ($t.Assembly.Location) { [void]$referenced.Add($t.Assembly.Location) }
        foreach ($iface in $t.GetInterfaces()) {
            if ($iface.Assembly.Location) { [void]$referenced.Add($iface.Assembly.Location) }
        }
    }
}
foreach ($asm in [AppDomain]::CurrentDomain.GetAssemblies()) {
    if ($asm.GetName().Name -in @('netstandard', 'System.Runtime') -and $asm.Location) {
        [void]$referenced.Add($asm.Location)
    }
}
Add-Type -TypeDefinition $cropHelper -ReferencedAssemblies ([string[]]$referenced)

# L'outil officiel Tauri produit l'ICO multirésolution ; seuls ses exports Windows
# sont copiés dans le projet. Les sources haute résolution restent dans branding/.
if (!$ModulesOnly) {
    $staging = Join-Path $AppRoot ('.impeccable/runtime/brand-icons-' + [Guid]::NewGuid().ToString('N'))
    & node (Join-Path $AppRoot 'node_modules/@tauri-apps/cli/tauri.js') icon (Join-Path $AppRoot 'branding/icon-source.png') --output $staging
    if ($LASTEXITCODE -ne 0) { throw 'Export des icônes Tauri impossible.' }
    foreach ($name in @('32x32.png', '128x128.png', '128x128@2x.png', 'icon.png', 'icon.ico')) {
        Copy-Item -LiteralPath (Join-Path $staging $name) -Destination (Join-Path $AppRoot "src-tauri/icons/$name")
    }
    # Supprimer la marge transparente autour de la tuile pour le raccourci Windows.
    $sourceImage = [System.Drawing.Image]::FromFile((Join-Path $AppRoot 'branding/icon-source.png'))
    try {
        $crop = [int]($sourceImage.Width * 0.925)
        $offset = [int](($sourceImage.Width - $crop) / 2)
        $cropped = [System.Drawing.Bitmap]::new($crop, $crop, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        try {
            $graphics = [System.Drawing.Graphics]::FromImage($cropped)
            try {
                $graphics.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceCopy
                $graphics.DrawImage($sourceImage, [System.Drawing.Rectangle]::new(0, 0, $crop, $crop), $offset, $offset, $crop, $crop, [System.Drawing.GraphicsUnit]::Pixel)
            } finally { $graphics.Dispose() }
            $croppedSource = Join-Path $staging 'desktop-source.png'
            $cropped.Save($croppedSource, [System.Drawing.Imaging.ImageFormat]::Png)
        } finally { $cropped.Dispose() }
    } finally { $sourceImage.Dispose() }
    $desktopStaging = Join-Path $staging 'desktop'
    & node (Join-Path $AppRoot 'node_modules/@tauri-apps/cli/tauri.js') icon $croppedSource --output $desktopStaging
    if ($LASTEXITCODE -ne 0) { throw "Export de l'icône Windows impossible." }
    Copy-Item -LiteralPath (Join-Path $desktopStaging 'icon.ico') -Destination (Join-Path $AppRoot 'src-tauri/icons/icon.ico')
}

function Export-Png([string]$Source, [string]$Destination, [int]$Width, [int]$Height = $Width) {
    $image = [System.Drawing.Image]::FromFile($Source)
    try {
        $bitmap = [System.Drawing.Bitmap]::new($Width, $Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        try {
            $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
            try {
                $graphics.Clear([System.Drawing.Color]::Transparent)
                $graphics.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceCopy
                $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
                $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
                $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
                $graphics.DrawImage($image, 0, 0, $Width, $Height)
            } finally { $graphics.Dispose() }
            $bitmap.Save($Destination, [System.Drawing.Imaging.ImageFormat]::Png)
        } finally { $bitmap.Dispose() }
    } finally { $image.Dispose() }
}

if (!$ModulesOnly) {
    $source = Join-Path $AppRoot 'branding/icon-source.png'
    Export-Png $source (Join-Path $AppRoot 'src-tauri/icons/64x64.png') 64
    Copy-Item -LiteralPath (Join-Path $AppRoot 'src-tauri/icons/128x128@2x.png') -Destination (Join-Path $AppRoot 'src/public/assets/app-logo.png')
}

$glassOutlineSources = Join-Path $AppRoot 'branding/module-sources/glass-outline'
if (Test-Path -LiteralPath $glassOutlineSources) {
    $glassOutlineExports = Join-Path $AppRoot 'src/public/assets/modules/glass-outline'
    New-Item -ItemType Directory -Path $glassOutlineExports -Force | Out-Null
    Get-ChildItem -LiteralPath $glassOutlineSources -Filter '*.png' | ForEach-Object {
        [BrandIconProcessor]::ExportCenteredSquare($_.FullName, (Join-Path $glassOutlineExports $_.Name), 128, 104)
    }
}

if (!$ModulesOnly) { & (Join-Path $PSScriptRoot 'update-brand-assets.ps1') -AppRoot $AppRoot }
Write-Output 'Exports de marque terminés.'
