@echo off
echo ========================================
echo   VÉRIFICATION COMPLÈTE CAST CANTORIA
echo ========================================
echo.

echo 🔍 1. Vérification de la structure des dossiers...
if not exist backend ( echo ❌ Dossier backend manquant && goto error )
if not exist frontend ( echo ❌ Dossier frontend manquant && goto error )
if not exist database ( echo ❌ Dossier database manquant && goto error )
echo ✅ Structure des dossiers OK

echo.
echo 📦 2. Vérification des dépendances BACKEND...
cd backend
if not exist node_modules (
    echo ❌ node_modules manquant - Installation...
    call npm install
) else (
    echo ✅ node_modules présent
)

echo 🔧 Vérification des packages critiques...
call npm list express >nul 2>&1 && echo ✅ Express OK || echo ❌ Express manquant
call npm list @prisma/client >nul 2>&1 && echo ✅ Prisma Client OK || echo ❌ Prisma Client manquant
call npm list bcryptjs >nul 2>&1 && echo ✅ bcryptjs OK || echo ❌ bcryptjs manquant
cd ..

echo.
echo 🎨 3. Vérification des dépendances FRONTEND...
cd frontend
if not exist node_modules (
    echo ❌ node_modules manquant - Installation...
    call npm install
) else (
    echo ✅ node_modules présent
)
cd ..

echo.
echo 🗃️ 4. Vérification de la base de données...
cd backend
if exist ..\database\schema.prisma (
    echo ✅ Schema Prisma présent
    echo 🔄 Génération du client Prisma...
    call npx prisma generate
) else (
    echo ❌ Schema Prisma manquant
)
cd ..

echo.
echo 🔎 5. Vérification des fichiers critiques BACKEND...
cd backend\src
if exist server.js ( echo ✅ server.js OK ) else ( echo ❌ server.js manquant )
if exist config/database.js ( echo ✅ database.js OK ) else ( echo ❌ database.js manquant )
if exist middleware/auth.js ( echo ✅ auth.js OK ) else ( echo ❌ auth.js manquant )
if exist routes/auth.js ( echo ✅ auth.js OK ) else ( echo ❌ auth.js manquant )
cd ..\..

echo.
echo 🔎 6. Vérification des fichiers critiques FRONTEND...
cd frontend\src
if exist App.jsx ( echo ✅ App.jsx OK ) else ( echo ❌ App.jsx manquant )
if exist hooks/useAuth.js ( echo ✅ useAuth.js OK ) else ( echo ❌ useAuth.js manquant )
if exist router/MainRouter.jsx ( echo ✅ MainRouter.jsx OK ) else ( echo ❌ MainRouter.jsx manquant )
if exist components/layout/Layout.jsx ( echo ✅ Layout.jsx OK ) else ( echo ❌ Layout.jsx manquant )
cd ..\..

echo.
echo 🧪 7. Test de syntaxe des fichiers...
cd frontend\src\hooks
node -c useAuth.js >nul 2>&1 && echo ✅ useAuth.js syntaxe OK || echo ❌ useAuth.js syntaxe ERROR
cd ..\..\..\backend\src\routes
node -c auth.js >nul 2>&1 && echo ✅ auth.js syntaxe OK || echo ❌ auth.js syntaxe ERROR
node -c events.js >nul 2>&1 && echo ✅ events.js syntaxe OK || echo ❌ events.js syntaxe ERROR
cd ..\..\..

echo.
echo 🚀 8. Démarrage des services...
echo 📊 Backend: http://localhost:3000/api/health
echo 🌐 Frontend: http://localhost:3000/
echo.

echo ⚠️  Lancement des tests...
timeout /t 2 >nul

cd backend
start cmd /k "npm run dev"
timeout /t 5 >nul

cd ..\frontend
start cmd /k "npm run dev"

cd ..
echo.
echo ✅ Vérification terminée !
echo Les services devraient être en cours de démarrage...
goto end

:error
echo.
echo ❌ Des problèmes ont été détectés. Voir ci-dessus.
pause
exit /b 1

:end
pause