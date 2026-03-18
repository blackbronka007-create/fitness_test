$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add('http://localhost:4173/')
$listener.Start()
Write-Host 'Serving on http://localhost:4173/'

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $path = $context.Request.Url.AbsolutePath

    if ($path -eq '/') {
      $relativePath = 'index.html'
    } elseif ($path.EndsWith('/')) {
      $relativePath = ($path.TrimStart('/') + 'index.html') -replace '/', '\\'
    } else {
      $relativePath = $path.TrimStart('/') -replace '/', '\\'
    }

    $filePath = Join-Path $root $relativePath

    if (Test-Path $filePath -PathType Leaf) {
      $bytes = [System.IO.File]::ReadAllBytes($filePath)
      switch ([System.IO.Path]::GetExtension($filePath).ToLowerInvariant()) {
        '.html' { $context.Response.ContentType = 'text/html; charset=utf-8' }
        '.css'  { $context.Response.ContentType = 'text/css; charset=utf-8' }
        '.js'   { $context.Response.ContentType = 'application/javascript; charset=utf-8' }
        '.png'  { $context.Response.ContentType = 'image/png' }
        '.jpg'  { $context.Response.ContentType = 'image/jpeg' }
        '.jpeg' { $context.Response.ContentType = 'image/jpeg' }
        '.webp' { $context.Response.ContentType = 'image/webp' }
        '.svg'  { $context.Response.ContentType = 'image/svg+xml; charset=utf-8' }
        '.pdf'  { $context.Response.ContentType = 'application/pdf' }
        default { $context.Response.ContentType = 'application/octet-stream' }
      }
      $context.Response.ContentLength64 = $bytes.Length
      $context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $context.Response.StatusCode = 404
      $message = [System.Text.Encoding]::UTF8.GetBytes('Not found')
      $context.Response.ContentType = 'text/plain; charset=utf-8'
      $context.Response.ContentLength64 = $message.Length
      $context.Response.OutputStream.Write($message, 0, $message.Length)
    }

    $context.Response.OutputStream.Close()
  }
}
finally {
  $listener.Stop()
  $listener.Close()
}
