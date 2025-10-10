@echo off
echo 🔧 REPARATION STRUCTURE CAST CANTORIA...
echo.

echo 📁 Verification de la structure...
if exist "backend\backend" (
    echo ❌ Structure incorrecte detectee: backend/backend/
    echo 🔄 Correction en cours...
    move "backend\backend\*" "backend\"
    rmdir "backend\backend"
    echo ✅ Structure corrigee
)

echo 📦 Verification des dependances...
cd backend
npm install

echo 🗃️  Generation Prisma...
npx prisma generate
npx prisma db push

echo 🚀 Demarrage du serveur...
npm run dev