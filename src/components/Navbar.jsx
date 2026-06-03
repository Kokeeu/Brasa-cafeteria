import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <header className='navbar'>
      <NavLink to='/' className='navbar__brand'>BRASA</NavLink>
      <nav className='navbar__nav'>
        <NavLink to='/menu' className='navbar__link'>Menu</NavLink>
        <NavLink to='/nosotros' className='navbar__link'>Nosotros</NavLink>
        <NavLink to='/contacto' className='navbar__link'>Contacto</NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
