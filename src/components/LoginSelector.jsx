import React from 'react';
import { User, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ustLogo from '../assets/ust-logo.png';

const LoginSelector = () => {
  const { setUserRole } = useApp();

  return (
    <div className="login-wrapper">
      <div className="login-container">
        <div className="login-header">
          <img src={ustLogo} alt="UST Logo" className="logo-img-login" />
          <h1 className="login-title">UST Announce+</h1>
        </div>

        <div className="login-content">
          <h2>Welcome Back</h2>
          <p>Choose your access level to continue.</p>

          <div className="role-cards">
            <button className="role-card" onClick={() => setUserRole('student')}>
              <div className="icon-wrapper student">
                <User size={32} />
              </div>
              <div className="role-info">
                <h3>Student</h3>
                <span>View announcements & alerts</span>
              </div>
            </button>

            <button className="role-card" onClick={() => setUserRole('admin')}>
              <div className="icon-wrapper admin">
                <Shield size={32} />
              </div>
              <div className="role-info">
                <h3>Org Leader / Admin</h3>
                <span>Post updates & manage alerts</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .login-wrapper {
          height: 100vh;
          background: var(--color-background);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .login-container {
           width: 100%;
           max-width: 400px;
           display: flex;
           flex-direction: column;
           align-items: center;
        }

        .login-header {
           display: flex;
           flex-direction: column;
           align-items: center;
           margin-bottom: 40px;
        }

        .logo-img-login {
           width: 80px;
           height: 80px;
           margin-bottom: 16px;
        }
        
        .login-title {
           font-size: 24px;
           color: var(--color-text-main);
        }

        .login-content {
          width: 100%;
          text-align: center;
        }

        .login-content h2 {
          font-size: 20px;
          color: var(--color-text-main);
          margin-bottom: 8px;
        }

        .login-content p {
          color: var(--color-text-muted);
          margin-bottom: 32px;
          font-size: 14px;
        }

        .role-cards {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .role-card {
          display: flex;
          align-items: center;
          gap: 16px;
          background: var(--color-surface);
          padding: 20px;
          border-radius: 16px;
          border: 1px solid var(--color-border);
          text-align: left;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: var(--shadow-card);
        }

        .role-card:active {
          transform: scale(0.98);
        }

        .icon-wrapper {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .icon-wrapper.student {
          background: #FFF8E1;
          color: #D4A017;
        }
        
        [data-theme='dark'] .icon-wrapper.student {
           background: #2C2C2C;
        }

        .icon-wrapper.admin {
          background: #E8F5E9;
          color: var(--color-official);
        }

        [data-theme='dark'] .icon-wrapper.admin {
           background: #1B2E1E;
        }

        .role-info h3 {
          font-size: 16px;
          margin-bottom: 4px;
          color: var(--color-text-main);
        }

        .role-info span {
          font-size: 12px;
          color: var(--color-text-muted);
        }
      `}</style>
    </div>
  );
};

export default LoginSelector;
