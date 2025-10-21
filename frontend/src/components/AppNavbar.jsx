import { Link } from 'react-router-dom';
import '../CSS/Navbar.css';
import logo from '../assets/logo.png';
import InstagramButton from './InstagramButton';
export default function AppNavbar() {
  return (
    <header className="navbar">
      <div className="navbar-row">
        {/* עמודה 1: לוגו */}
        <div className="navbar-column logo-column">
          <Link to="/">
            <img src={logo} alt="AKILA DELIVERY" />
          </Link>
        </div>

        {/* עמודה 2: ניווט ראשי */}
        <div className="navbar-column main-links-column">
          <Link to="/">דף בית</Link>
          <Link to="/about">אודות</Link>
          <Link to="/services">השירותים שלנו</Link>
          <Link to="/feq">שאלות ותשובות</Link>
        </div>

        {/* עמודה 3: שירותים ספציפיים */}
        <div className="navbar-column services-column">
          <Link to="/services">משלוחים מדלת לדלת</Link>
          <Link to="/services">שליחויות משפטיות</Link>
          <Link to="/services">שירותי משלוחים בארץ</Link>
        </div>

        {/* עמודה 4: צור קשר */}
        <div className="navbar-column contact-column">
          <span>Office@akiladelivery.net | 050-2334565</span>
          <span>AKILA SUPPORT</span>
          <InstagramButton></InstagramButton>
        </div>
      </div>
    </header>
  );
}
