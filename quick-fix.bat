@echo off
echo 🔧 Correction rapide des fichiers...

echo Correction de Join.jsx...
echo const Join = () => { > "frontend\src\pages\Join.jsx"
echo   return ( >> "frontend\src\pages\Join.jsx"
echo     ^<div className="join"^> >> "frontend\src\pages\Join.jsx"
echo       ^<div className="container"^> >> "frontend\src\pages\Join.jsx"
echo         ^<h1^>Rejoindre^</h1^> >> "frontend\src\pages\Join.jsx"
echo         ^<p^>Comment nous rejoindre...^</p^> >> "frontend\src\pages\Join.jsx"
echo       ^</div^> >> "frontend\src\pages\Join.jsx"
echo     ^</div^> >> "frontend\src\pages\Join.jsx"
echo   ); >> "frontend\src\pages\Join.jsx"
echo }; >> "frontend\src\pages\Join.jsx"
echo. >> "frontend\src\pages\Join.jsx"
echo export default Join; >> "frontend\src\pages\Join.jsx"

echo ✅ Join.jsx corrigé
echo 🚀 Redémarrez: cd frontend && npm run dev
pause