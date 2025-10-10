@echo off
echo 🔧 Correction des exports JSX...

:: Liste des fichiers à corriger
set files[0]=src\components\Header.jsx
set files[1]=src\components\Footer.jsx
set files[2]=src\components\layout\Layout.jsx
set files[3]=src\components\auth\Login.jsx
set files[4]=src\components\media\MediaGallery.jsx
set files[5]=src\components\media\MediaLightbox.jsx
set files[6]=src\components\media\MediaUpload.jsx
set files[7]=src\components\search\SearchBar.jsx
set files[8]=src\components\ui\Button.jsx
set files[9]=src\components\ui\Modal.jsx
set files[10]=src\pages\AboutCast.jsx
set files[11]=src\pages\Blog.jsx
set files[12]=src\pages\Concerts.jsx
set files[13]=src\pages\Contact.jsx
set files[14]=src\pages\Gallery.jsx
set files[15]=src\pages\Home.jsx
set files[16]=src\pages\Join.jsx
set files[17]=src\pages\MediaPartners.jsx
set files[18]=src\pages\NotFound.jsx
set files[19]=src\pages\Repertoire.jsx
set files[20]=src\pages\Spirituality.jsx
set files[21]=src\pages\admin\AdminDashboard.jsx
set files[22]=src\router\MainRouter.jsx

:: Créer un script PowerShell temporaire
echo $files = @( > fix_temp.ps1
echo "src\components\Header.jsx", >> fix_temp.ps1
echo "src\components\Footer.jsx", >> fix_temp.ps1
echo "src\components\layout\Layout.jsx", >> fix_temp.ps1
echo "src\components\auth\Login.jsx", >> fix_temp.ps1
echo "src\components\media\MediaGallery.jsx", >> fix_temp.ps1
echo "src\components\media\MediaLightbox.jsx", >> fix_temp.ps1
echo "src\components\media\MediaUpload.jsx", >> fix_temp.ps1
echo "src\components\search\SearchBar.jsx", >> fix_temp.ps1
echo "src\components\ui\Button.jsx", >> fix_temp.ps1
echo "src\components\ui\Modal.jsx", >> fix_temp.ps1
echo "src\pages\AboutCast.jsx", >> fix_temp.ps1
echo "src\pages\Blog.jsx", >> fix_temp.ps1
echo "src\pages\Concerts.jsx", >> fix_temp.ps1
echo "src\pages\Contact.jsx", >> fix_temp.ps1
echo "src\pages\Gallery.jsx", >> fix_temp.ps1
echo "src\pages\Home.jsx", >> fix_temp.ps1
echo "src\pages\Join.jsx", >> fix_temp.ps1
echo "src\pages\MediaPartners.jsx", >> fix_temp.ps1
echo "src\pages\NotFound.jsx", >> fix_temp.ps1
echo "src\pages\Repertoire.jsx", >> fix_temp.ps1
echo "src\pages\Spirituality.jsx", >> fix_temp.ps1
echo "src\pages\admin\AdminDashboard.jsx", >> fix_temp.ps1
echo "src\router\MainRouter.jsx" >> fix_temp.ps1
echo ) >> fix_temp.ps1
echo foreach ($file in $files) { >> fix_temp.ps1
echo "  if (Test-Path $file) {" >> fix_temp.ps1
echo "    (Get-Content $file) -replace 'export default', 'export' | Set-Content $file" >> fix_temp.ps1
echo "    Write-Host '✅ $file corrigé'" >> fix_temp.ps1
echo "  }" >> fix_temp.ps1
echo "}" >> fix_temp.ps1
echo "Write-Host '🎵 Tous les exports ont été corrigés !'" >> fix_temp.ps1

:: Exécuter le script PowerShell
powershell -ExecutionPolicy Bypass -File fix_temp.ps1

:: Nettoyer
del fix_temp.ps1

pause