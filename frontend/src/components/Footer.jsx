// frontend/src/components/Footer.jsx
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="sacred-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <strong>C.A.S.T. Cantoria</strong>
          <p>Chœur Artistique & Spirituel de Tanà</p>
        </div>
        
        <div className="footer-info">
          <p>Fondé en 2003 à Antananarivo</p>
          <div className="footer-contact">
            <p>📧 castcantoria@gmail.com</p>
            <p>📞 +261 34 11 361 57</p>
            <p>📱 +261 32 91 828 83</p>
          </div>
        </div>
        
        <div className="footer-copyright">
          <p>&copy; 2003 - {currentYear} C.A.S.T. Cantoria - Tous droits réservés</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;