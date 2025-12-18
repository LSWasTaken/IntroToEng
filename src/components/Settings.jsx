import React from 'react';
import { LogOut, WifiOff, Clock, Moon, Sun, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import '../styles/HomeDashboard.css';

const Settings = () => {
  const {
    subscriptions,
    toggleSubscription,
    quietHours,
    setQuietHours,
    isOffline,
    setIsOffline,
    setUserRole,
    theme,
    toggleTheme
  } = useApp();

  const handleLogout = () => {
    setUserRole(null);
  };

  return (
    <div className="dashboard-container">
      <h2 className="section-title">Preferences</h2>

      <div className="settings-section">
        <h3 className="settings-header">Appearance</h3>
        <p className="settings-sub">Customize your viewing experience.</p>

        <div className="filter-item" onClick={toggleTheme}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
            Dark Mode
          </span>
          <div className={`switch ${theme === 'dark' ? 'active' : ''}`}>
            <div className="switch-thumb" />
          </div>
        </div>
      </div>

      <div className="settings-section">
        <h3 className="settings-header">Department Filters</h3>
        <p className="settings-sub">Subscribe to updates from specific colleges.</p>

        <div className="filter-list">
          {Object.entries(subscriptions).map(([key, value]) => (
            <div key={key} className="filter-item" onClick={() => toggleSubscription(key)}>
              <span className="filter-label">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
              <div className={`switch ${value ? 'active' : ''}`}>
                <div className="switch-thumb" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="settings-section">
        <h3 className="settings-header">Quiet Hours</h3>
        <p className="settings-sub">Mute non-critical alerts during these times.</p>

        <div className="filter-item" onClick={() => setQuietHours({ ...quietHours, enabled: !quietHours.enabled })}>
          <span>Enable Quiet Hours</span>
          <div className={`switch ${quietHours.enabled ? 'active' : ''}`}>
            <div className="switch-thumb" />
          </div>
        </div>

        {quietHours.enabled && (
          <div className="time-inputs" style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: '10px', color: 'var(--color-text-muted)' }}>Start</label>
              <input
                type="time"
                value={quietHours.start}
                onChange={(e) => setQuietHours({ ...quietHours, start: e.target.value })}
                style={{ width: '100%', padding: '8px', border: '1px solid var(--color-border)', borderRadius: '4px', background: 'var(--color-background)', color: 'var(--color-text-main)' }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: '10px', color: 'var(--color-text-muted)' }}>End</label>
              <input
                type="time"
                value={quietHours.end}
                onChange={(e) => setQuietHours({ ...quietHours, end: e.target.value })}
                style={{ width: '100%', padding: '8px', border: '1px solid var(--color-border)', borderRadius: '4px', background: 'var(--color-background)', color: 'var(--color-text-main)' }}
              />
            </div>
          </div>
        )}
      </div>

      <div className="settings-section">
        <h3 className="settings-header">Developer / Demo Tools</h3>

        <div className="filter-item" onClick={() => setIsOffline(!isOffline)}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <WifiOff size={18} /> Simulate Offline Mode
          </span>
          <div className={`switch ${isOffline ? 'active' : ''}`} style={{ backgroundColor: isOffline ? '#D32F2F' : 'var(--color-border)' }}>
            <div className="switch-thumb" />
          </div>
        </div>

        <button
          onClick={() => setUserRole(prev => prev === 'admin' ? 'student' : 'admin')}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '10px', marginTop: '10px', width: '100%',
            background: 'var(--color-background)', border: '1px solid var(--color-border)', borderRadius: '8px',
            color: 'var(--color-text-main)', cursor: 'pointer'
          }}
        >
          <RotateCcw size={16} /> Switch Role (Current: {useApp().userRole})
        </button>
      </div>

      <div className="settings-section" style={{ marginTop: '20px', borderTop: '1px solid var(--color-border)', paddingTop: '20px' }}>
        <button className="menu-btn" onClick={handleLogout}>
          <LogOut size={20} /> Sign Out
        </button>
      </div>

      <style jsx>{`
        .settings-section {
          background: var(--color-surface);
          border-radius: var(--radius-md);
          padding: var(--spacing-md);
          margin-bottom: var(--spacing-md);
          box-shadow: var(--shadow-card);
        }
        
        .settings-header {
          font-size: var(--font-size-md);
          margin-bottom: 4px;
          color: var(--color-text-main);
        }
        
        .settings-sub {
          font-size: var(--font-size-xs);
          color: var(--color-text-muted);
          margin-bottom: var(--spacing-md);
        }

        .filter-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 8px 0;
          border-bottom: 1px solid var(--color-border);
          cursor: pointer;
          color: var(--color-text-main);
        }

        .filter-item:last-child {
          border-bottom: none;
        }

        .switch {
          width: 40px;
          height: 24px;
          background: var(--color-border);
          border-radius: var(--radius-full);
          position: relative;
          transition: background 0.2s;
        }

        .switch.active {
          background: var(--ust-gold);
        }

        .switch-thumb {
          width: 20px;
          height: 20px;
          background: white;
          border-radius: 50%;
          position: absolute;
          top: 2px;
          left: 2px;
          transition: transform 0.2s;
        }

        .switch.active .switch-thumb {
          transform: translateX(16px);
        }

        .menu-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          color: var(--color-urgent);
          font-weight: 500;
          width: 100%;
          text-align: left;
        }
      `}</style>
    </div>
  );
};

export default Settings;
