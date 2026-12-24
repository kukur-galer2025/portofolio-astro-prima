# Build situs lalu upload ke server CloudPanel. Jalankan: .\deploy.ps1
# Password user server akan diminta dua kali (upload, lalu pasang).
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$server = "prima@primadzaky.amania.id"   # bisa diganti prima@<IP-server>
$folder = "htdocs/primadzaky.amania.id"

function Assert-Ok($step) {
  if ($LASTEXITCODE -ne 0) { throw "Gagal di langkah: $step" }
}

Write-Host "1/3 Build..."
npm run build
Assert-Ok "build"

Write-Host "2/3 Upload..."
tar -czf dist.tgz -C dist .
Assert-Ok "kompres"
scp dist.tgz "${server}:~/"
Assert-Ok "upload"

Write-Host "3/3 Pasang di server..."
# File diekstrak dulu ke folder sementara; isi situs lama baru dihapus kalau ekstrak berhasil.
ssh $server "rm -rf ~/dist.new && mkdir ~/dist.new && tar -xzf ~/dist.tgz -C ~/dist.new && cd ~/$folder && rm -rf ./* && cp -r ~/dist.new/. . && rm -rf ~/dist.new ~/dist.tgz"
Assert-Ok "pasang"

Remove-Item dist.tgz
Write-Host "Selesai. Buka https://primadzaky.amania.id"
