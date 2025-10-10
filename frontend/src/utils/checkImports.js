// frontend/src/utils/checkImports.js
const filesToCheck = [
  '../components/auth/Login.jsx',
  '../components/auth/Register.jsx', 
  '../pages/Home.jsx',
  '../pages/AboutCast.jsx',
  '../pages/Dashboard.jsx'
];

filesToCheck.forEach(file => {
  try {
    require(file);
    console.log(`✅ ${file} - OK`);
  } catch (error) {
    console.log(`❌ ${file} - MANQUANT: ${error.message}`);
  }
});