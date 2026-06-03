import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className='footer'>
      <div className='footer__inner'>
        <div className='footer__brand'>BRASA</div>
        <nav className='footer__links'>
          <Link to='/menu' className='footer__link'>Menu</Link>
          <Link to='/nosotros' className='footer__link'>Nosotros</Link>
          <Link to='/contacto' className='footer__link'>Contacto</Link>
        </nav>
        <div className='footer__copy'>2026 BRASA. Todos los derechos reservados.</div>
      </div>
    </footer>
  );
}

export default Footer;
