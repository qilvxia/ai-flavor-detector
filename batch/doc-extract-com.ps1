# 提取 .doc 文本：优先 MS Word COM，回退 WPS COM
param([string]$Path, [string]$OutFile)
$ErrorActionPreference = 'Stop'
$app = $null
try { $app = New-Object -ComObject Word.Application } catch {
  try { $app = New-Object -ComObject KWPS.Application } catch {
    Write-Error '未找到 Word 或 WPS 的 COM 组件'; exit 2
  }
}
$app.Visible = $false
try {
  $doc = $app.Documents.Open($Path, $false, $true)  # ReadOnly
  $text = $doc.Content.Text
  $doc.Close($false)
  [System.IO.File]::WriteAllText($OutFile, $text, [System.Text.Encoding]::UTF8)
  Write-Output ("OK " + $text.Length + " chars")
} finally {
  $app.Quit()
}
