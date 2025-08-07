import { NavLink, useNavigate } from 'react-router-dom'
import './MainNavigation.css'

const MainNavigation = () => {
  const navigate = useNavigate()
  const navItems = [
    { path: '/', label: 'Accueil' },
    { path: '/sophrologie', label: 'La sophrologie authentique' },
    { path: '/formation', label: 'Devenir sophrologue professionnel' },
    { path: '/seances', label: 'Suivre une séance individuelle' },
    { path: '/liens', label: 'Liens' },
    { path: '/contact', label: 'Nous contacter' }
  ]

  const handleLogoClick = () => {
    navigate('/')
  }

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
          <img 
            src="/ecosay-logo-transparent.png" 
            alt="Esocay Hainaut Logo" 
            className="logo-image"
          />
          <div className="logo-text">
            <h1>Sophrologie Caycédienne du Hainaut</h1>
            <p className="subtitle">Esocay® Hainaut</p>
          </div>
        </div>
        <nav className="main-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default MainNavigation