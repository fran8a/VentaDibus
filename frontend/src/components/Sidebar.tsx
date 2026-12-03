import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, GalleryHorizontal, ClipboardList, Tag, User } from 'lucide-react';
import './Sidebar.css';

const menuItems = [
  { path: '/', label: 'Inicio', icon: Home },
  { path: '/dibujos', label: 'Dibujos', icon: GalleryHorizontal },
  { path: '/como-adquirir', label: 'Cómo Adquirir', icon: ClipboardList },
  { path: '/precios', label: 'Precios', icon: Tag },
  { path: '/quien-soy', label: 'Quién Soy', icon: User },
];

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Check window size and set initial state
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close sidebar when route changes on mobile
  useEffect(() => {
    if (window.innerWidth <= 768) {
      const frameId = window.requestAnimationFrame(() => {
        setIsOpen(false);
      });

      return () => window.cancelAnimationFrame(frameId);
    }
  }, [location]);

  return (
    <>
      <button 
        className={`hamburger-btn ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen((open) => !open)}
        aria-label="Alternar menú"
        aria-expanded={isOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />}

      <div className={`sidebar ${isOpen ? 'open' : 'closed'}`}>

        <div className="sidebar-header">
          {isOpen && (
            <NavLink to="/" className="logo-home-link" title="Ir al inicio">
              <div className="logo-container">
                <span className="logo-icon">🐾</span>
                <h2 className="logo-text">Sab Dibus</h2>
              </div>
            </NavLink>
          )}
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              title={!isOpen ? item.label : ''}
            >
              <span className="nav-icon"><item.icon size={18} strokeWidth={1.5} /></span>
              {isOpen && <span className="nav-label">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {isOpen && (
          <div className="sidebar-footer">
            <div className="social-links-minimal">
              <a href="https://www.instagram.com/sabdibus_/" target="_blank" rel="noopener noreferrer" className="social-link-minimal" title="Instagram">
                <img src="/instagram.png" alt="Instagram" className="social-icon-minimal" />
              </a>
              <a href="https://www.tiktok.com/@sabrinaochoa6" target="_blank" rel="noopener noreferrer" className="social-link-minimal" title="TikTok">
                <img src="/tikTok.png" alt="TikTok" className="social-icon-minimal" />
              </a>
              <a href="https://www.linkedin.com/in/sabrina-ochoa-303b6b302/" target="_blank" rel="noopener noreferrer" className="social-link-minimal" title="LinkedIn">
                <img src="/linkedin.png" alt="LinkedIn" className="social-icon-minimal" />
              </a>
            </div>

            <p className="footer-text">Hecho con ❤️</p>
          </div>
        )}
      </div>
    </>
  );
};

export default Sidebar;
