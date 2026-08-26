$ErrorActionPreference = "Stop"
New-Item -ItemType Directory -Force -Path "public\cv" | Out-Null

$lines = @(
  'MAANGEH SAM EMMANUEL',
  'Software Developer - Web App Developer - UI/UX Builder - Entrepreneur',
  '',
  'Final-Year B.Sc. Computer Science Student - University of Buea',
  'Buea, Cameroon',
  '',
  'This is a placeholder CV.',
  'Replace public/cv/cv.pdf with your full CV to update the download.'
)

$content = "BT /F1 16 Tf 72 760 Td ($($lines[0])) Tj ET`n"
$content += "BT /F2 10 Tf 72 738 Td ($($lines[1])) Tj ET`n"
$y = 700
foreach ($l in $lines[2..($lines.Count-1)]) {
  $esc = $l.Replace('(','\(').Replace(')','\)')
  $content += "BT /F2 11 Tf 72 $y Td ($esc) Tj ET`n"
  $y -= 20
}
$stream = $content.Replace("`n", "`r`n")

$objects = @(
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  "<< /Length $($stream.Length) >>`nstream`n$stream`nendstream"
)

$out = New-Object System.Text.StringBuilder
[void]$out.Append("%PDF-1.4`n")
$offsets = @()
for ($i = 0; $i -lt $objects.Count; $i++) {
  $offsets += $out.Length
  [void]$out.Append("$($i+1) 0 obj`n$($objects[$i])`nendobj`n")
}
$xrefStart = $out.Length
[void]$out.Append("xref`n0 $($objects.Count+1)`n0000000000 65535 f `n")
foreach ($off in $offsets) { [void]$out.Append(('{0:D10}' -f $off) + " 00000 n `n") }
[void]$out.Append("trailer`n<< /Size $($objects.Count+1) /Root 1 0 R >>`nstartxref`n$xrefStart`n%%EOF")

[System.IO.File]::WriteAllText("$PWD\public\cv\cv.pdf", $out.ToString(), [System.Text.Encoding]::GetEncoding(1252))
"PDF written: $((Get-Item public\cv\cv.pdf).Length) bytes"
