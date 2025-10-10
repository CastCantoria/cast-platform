# fix_exports.ps1 - Correction des exports JSX
Write-Host "🔧 Correction des exports..." -ForegroundColor Cyan

$files = @(
    "src\components\Header.jsx",
    "src\components\Footer.jsx", 
    "src\components\layout\Layout.jsx",
    "src\components\auth\Login.jsx",
    "src\components\media\MediaGallery.jsx",
    "src\components\media\MediaLightbox.jsx",
    "src\components\media\MediaUpload.jsx",
    "src\components\search\SearchBar.jsx",
    "src\components\ui\Button.jsx",
    "src\components\ui\Modal.jsx",
    "src\pages\AboutCast.jsx",
    "src\pages\Blog.jsx",
    "src\pages\Concerts.jsx",
    "src\pages\Contact.jsx",
    "src\pages\Gallery.jsx",
    "src\pages\Home.jsx",
    "src\pages\Join.jsx",
    "src\pages\MediaPartners.jsx",
    "src\pages\NotFound.jsx",
    "src\pages\Repertoire.jsx",
    "src\pages\Spirituality.jsx",
    "src\pages\admin\AdminDashboard.jsx",
    "src\router\MainRouter.jsx"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        $content = Get-Content $file -Raw
        $content = $content -replace 'export default', 'export'
        $content | Set-Content $file
        Write-Host "✅ $file corrigé" -ForegroundColor Green
    } else {
        Write-Host "❌ $file non trouvé" -ForegroundColor Red
    }
}

Write-Host "🎵 Tous les exports ont été corrigés !" -ForegroundColor Yellow