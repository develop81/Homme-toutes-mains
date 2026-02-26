import {NavLink, Link} from 'react-router-dom'
import {ThemeSwitcher} from '../components/Themeswitcher'
import logo from '../assets/logo.png'

function Header() {
  return (
    <div className='header'>
      <div className='header__logo'>
        <Link to='/'>
          {/* Sans source le navigateur va chercher le logo dans le dossier public */}
          {/* <img className='logo' src={logoHeader} alt='logo header' /> */}
          <img className='logo' src={logo} alt='logo header' />
        </Link>
      </div>

      <nav className='header__nav'>
        <ul className='header__list'>
          <li className='header__item'>
            <NavLink
              to='/'
              // Si la classe est active on met la classe active sinon on ne met rien
              className={(nav) => (nav.isActive ? 'nav-active' : '')}>
            Accueil
            </NavLink>
          </li>

          <li className='header__item'>
            <NavLink
              to='/Contact'
              className={(nav) => (nav.isActive ? 'nav-active' : '')}>
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>
      <div className='header__action'>
        <ThemeSwitcher />
      </div>
    </div>
  )
}

export default Header
