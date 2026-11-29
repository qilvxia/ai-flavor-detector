# docx 正文提取回退脚本：输出 word/document.xml 原始 XML 到 stdout（UTF-8）
param([string]$Path)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead($Path)
try {
  $entry = $zip.GetEntry('word/document.xml')
  if (-not $entry) { exit 2 }
  $reader = New-Object System.IO.StreamReader($entry.Open(), [System.Text.Encoding]::UTF8)
  $xml = $reader.ReadToEnd()
  $reader.Close()
  [Console]::OutputEncoding = [System.Text.Encoding]::UTF8
  [Console]::Out.Write($xml)
} finally { $zip.Dispose() }
