// import React from 'react'
// import logoFooter from '../assets/logoFooter.png'
import {Link, NavLink } from 'react-router-dom'
import logo from '../assets/logo.png'

function Footer() {
  return (
    <div className='footer'>
      <div className='footer__logo'>
        <Link to='/'>
          {/* Sans source le navigateur va chercher le logo dans le dossier public */}
          <img className='footer__logo' src={logo} alt='logo' />
        </Link>
      </div>

      <div className='footer__nav'>
        <ul className='ul__nav'>
          <li className='nav__item'>
            <NavLink
              to='/MentionsLegales'
              className={(nav) => (nav.isActive ? 'nav-active' : '')}>
              <p>Mentions Légales</p>
            </NavLink>
          </li>
        </ul>
      </div>

      <div className='footer__text'>© 2024 Develop 81. All rights reserved</div>
    </div>
  )
}

export default Footer
