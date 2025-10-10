@echo off
echo 🔧 Correction des dépendances Cast Cantoria...

echo 📦 Installation des dépendances BACKEND...
cd backend
call npm install express cors dotenv bcryptjs jsonwebtoken joi multer cloudinary @prisma/client
call npm install --save-dev nodemon prisma
cd ..

echo 📦 Installation des dépendances FRONTEND...
cd frontend
call npm install
cd ..

echo 🗃️ Configuration de la base de données...
cd backend
call npx prisma generate
call npm run db:seed
cd ..

echo ✅ Toutes les dépendances sont installées !
echo 🚀 Vous pouvez maintenant lancer: npm run dev
pause