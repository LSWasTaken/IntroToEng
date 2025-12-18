import React, { useEffect, useState } from 'react';
import ustLogo from '../assets/ust-logo.png';

const SplashScreen = ({ onFinish }) => {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFade(true);
      setTimeout(onFinish, 500);
    }, 2000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className={`splash-container ${fade ? 'fade-out' : ''}`}>
      <div className="splash-logo">
        <img src={ustLogo} alt="UST Logo" className="logo-img-splash" />
      </div>
      <h1 className="splash-title">UST Announce+</h1>
      <p className="splash-subtitle">Centralized. Verified. Real-time.</p>

      <style jsx>{`
        .splash-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100vh;
          background: var(--ust-black);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 100;
          color: var(--ust-gold);
          transition: opacity 0.5s ease-out;
        }

        .splash-container.fade-out {
          opacity: 0;
          pointer-events: none;
        }

        .logo-img-splash {
          width: 100px;
          height: 100px;
          margin-bottom: 20px;
          animation: pulse 2s infinite;
        }

        .splash-title {
          font-size: 28px;
          font-weight: bold;
          margin-bottom: 8px;
          letter-spacing: 1px;
        }

        .splash-subtitle {
          color: white;
          font-size: 14px;
          opacity: 0.8;
        }

        @keyframes pulse {
          0% { transform: scale(0.95); opacity: 0.9; }
          50% { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(0.95); opacity: 0.9; }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
