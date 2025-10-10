import { Outlet } from 'react-router-dom';

const AdminLayout = () => {
  return (
    <div className="admin-layout">
      <header style={{
        background: '#2c5530',
        color: 'white',
        padding: '1rem 2rem',
        marginBottom: '2rem'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: 0, fontSize: '1.5rem' }}>
            ⚙️ Administration Cast Cantoria
          </h1>
          <nav>
            <a href="/admin" style={{ color: 'white', marginRight: '1rem', textDecoration: 'none' }}>
              Tableau de bord
            </a>
            <a href="/" style={{ color: 'white', textDecoration: 'none' }}>
              Retour au site
            </a>
          </nav>
        </div>
      </header>
      <main style={{ padding: '0 2rem' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;