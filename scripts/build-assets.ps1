$ErrorActionPreference = "Stop"

$ProjectRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$EdgeCandidates = @(
  "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
  "C:\Program Files\Microsoft\Edge\Application\msedge.exe",
  "C:\Program Files\Google\Chrome\Application\chrome.exe"
)

$Browser = $EdgeCandidates | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
if (-not $Browser) {
  throw "Microsoft Edge or Google Chrome was not found. Cannot generate screenshots or PDF."
}

$ScreenshotDir = Join-Path $ProjectRoot "assets\screenshots"
$DocsDir = Join-Path $ProjectRoot "docs"
$Index = Join-Path $ProjectRoot "index.html"
$ReportHtml = Join-Path $DocsDir "Project-Report.html"
$ReportPdf = Join-Path $DocsDir "SAPSS-P2P-Project-Report.pdf"

New-Item -ItemType Directory -Force -Path $ScreenshotDir | Out-Null

$IndexUri = [System.Uri]::new($Index).AbsoluteUri
$ReportUri = [System.Uri]::new($ReportHtml).AbsoluteUri
$BrowserProfile = Join-Path ([System.IO.Path]::GetTempPath()) ("sapss-p2p-profile-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Force -Path $BrowserProfile | Out-Null
$CommonBrowserArgs = @(
  "--headless=new",
  "--disable-gpu",
  "--disable-extensions",
  "--disable-background-networking",
  "--disable-sync",
  "--no-first-run",
  "--no-default-browser-check",
  "--user-data-dir=$BrowserProfile"
)

$captures = @(
  @{ Name = "overview.png"; Url = $IndexUri },
  @{ Name = "cycle.png"; Url = "$IndexUri#cycle" },
  @{ Name = "documents.png"; Url = "$IndexUri#documents" }
)

foreach ($capture in $captures) {
  $output = Join-Path $ScreenshotDir $capture.Name
  & $Browser `
    @CommonBrowserArgs `
    --hide-scrollbars `
    --window-size=1365,900 `
    "--screenshot=$output" `
    $capture.Url | Out-Null
}

if (Test-Path -LiteralPath $ReportPdf) {
  Remove-Item -LiteralPath $ReportPdf -Force
}

& $Browser `
  @CommonBrowserArgs `
  --no-pdf-header-footer `
  --print-to-pdf-no-header `
  "--print-to-pdf=$ReportPdf" `
  $ReportUri | Out-Null

Get-Item -LiteralPath $ReportPdf
