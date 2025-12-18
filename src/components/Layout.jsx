import React from 'react';
import { Home, Bell, Archive, Radio, Settings, LogOut, Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import '../styles/variables.css';
import ustLogo from '../assets/ust-logo.png'; // Import the logo

const Layout = ({ children, currentTab, onTabChange }) => {
  const { userRole, theme, toggleTheme, setUserRole } = useApp();

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'notifications', icon: Bell, label: 'Updates' },
    { id: 'archive', icon: Archive, label: 'Archive' },
    ...(userRole === 'admin' ? [{ id: 'broadcast', icon: Radio, label: 'Admin' }] : []),
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="app-container">
      {/* Sidebar for Desktop */}
      <aside className="desktop-sidebar">
        <div className="sidebar-header">
          <img src={ustLogo} alt="UST Logo" className="logo-img" />
          <div className="logo-text">
            <h1>UST Announce+</h1>
            <span className="role-badge">{userRole === 'admin' ? 'Admin / Org Leader' : 'Student'}</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                className={`sidebar-item ${isActive ? 'active' : ''}`}
                onClick={() => onTabChange(item.id)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button className="sidebar-item" onClick={toggleTheme}>
            {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
            <span>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
          </button>
          <button className="sidebar-item" onClick={() => setUserRole(null)}>
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="mobile-header">
        <div className="header-logo">
          <img src={ustLogo} alt="UST Logo" className="logo-img" />
          <h1>UST Announce+</h1>
        </div>
      </header>

      <main className="app-content">
        <div className="content-wrapper">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="mobile-bottom-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => onTabChange(item.id)}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className="nav-label">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <style jsx>{`
        .app-container {
          display: flex;
          flex-direction: column;
          height: 100vh;
          background: var(--color-background);
          overflow: hidden;
          transition: background 0.3s;
          width: 100%;
        }

        /* DEFAULT / MOBILE STYLES */
        .mobile-header {
          height: var(--header-height);
          background: #1A1A1A;
          color: #F1B82D;
          display: flex;
          align-items: center;
          padding: 0 var(--spacing-md);
          box-shadow: var(--shadow-nav);
          z-index: 10;
          flex-shrink: 0;
        }

        .header-logo {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
        }

        .logo-img {
          width: 32px;
          height: 32px;
          object-fit: contain;
        }
        
        .mobile-header h1 {
          color: #F1B82D;
          font-size: var(--font-size-lg);
          margin: 0;
        }

        .app-content {
          flex: 1;
          overflow-y: auto;
          position: relative;
        }
        
        .content-wrapper {
          padding-bottom: var(--bottom-nav-height);
        }

        .mobile-bottom-nav {
          height: var(--bottom-nav-height);
          background: var(--color-surface);
          border-top: 1px solid var(--color-border);
          display: flex;
          justify-content: space-around;
          align-items: center;
          position: absolute;
          bottom: 0;
          width: 100%;
          z-index: 10;
          box-shadow: var(--shadow-nav);
        }

        .nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: var(--color-text-muted);
          padding: var(--spacing-xs);
          transition: color 0.2s;
        }

        .nav-item.active {
          color: var(--ust-gold);
        }

        .nav-label {
          font-size: 10px;
          margin-top: 2px;
          font-weight: var(--font-weight-medium);
        }

        .desktop-sidebar {
          display: none;
        }

        /* DESKTOP STYLES */
        @media (min-width: 1024px) {
          .app-container {
            flex-direction: row;
          }

          .mobile-header, .mobile-bottom-nav {
            display: none;
          }

          .desktop-sidebar {
            display: flex;
            flex-direction: column;
            width: 280px;
            background: var(--color-surface);
            border-right: 1px solid var(--color-border);
            padding: var(--spacing-lg);
            height: 100vh;
            flex-shrink: 0;
          }

          .sidebar-header {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 40px;
          }
          
          .sidebar-header .logo-img {
            width: 48px;
            height: 48px;
          }

          .logo-text h1 {
            font-size: 18px;
            color: var(--color-text-main);
          }

          .role-badge {
            font-size: 11px;
            background: var(--ust-gold);
            color: black;
            padding: 2px 6px;
            border-radius: 4px;
            font-weight: bold;
          }

          .sidebar-nav {
            display: flex;
            flex-direction: column;
            gap: 8px;
            flex: 1;
          }

          .sidebar-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 16px;
            border-radius: 8px;
            color: var(--color-text-muted);
            font-size: 15px;
            font-weight: 500;
            transition: all 0.2s;
            text-align: left;
            width: 100%;
          }

          .sidebar-item:hover {
            background: var(--color-background);
            color: var(--color-text-main);
          }

          .sidebar-item.active {
            background: #FFF8E1; /* Light gold tint */
            color: #D4A017; /* Gold */
          }

          [data-theme='dark'] .sidebar-item.active {
             background: #2C2C2C;
             color: #F1B82D;
          }

          .sidebar-footer {
             border-top: 1px solid var(--color-border);
             padding-top: var(--spacing-md);
             display: flex;
             flex-direction: column;
             gap: 8px;
          }

          .content-wrapper {
             max-width: 1000px; /* Limit content width */
             margin: 0 auto;
             padding: var(--spacing-xl);
             padding-bottom: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default Layout;
