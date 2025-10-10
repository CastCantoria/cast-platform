import { useAuth } from '../contexts/AuthContext';
import MemberDashboard from './member/MemberDashboard';
import AdminDashboard from './admin/AdminDashboard';
import './Dashboard.css';

const Dashboard = () => {
  const { user, isAdmin } = useAuth();

  console.log('🔍 Dashboard - User:', user);
  console.log('🔍 Dashboard - Is Admin:', isAdmin);

  if (!user) {
    return (
      <div className="dashboard-container">
        <div className="loading">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {isAdmin ? <AdminDashboard /> : <MemberDashboard />}
    </div>
  );
};

export default Dashboard;