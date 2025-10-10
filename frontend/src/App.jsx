import { AuthProvider } from './contexts/AuthContext';
import MainRouter from './router/MainRouter';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <MainRouter />
    </AuthProvider>
  );
}

export default App;