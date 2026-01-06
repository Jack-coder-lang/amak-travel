import { useEffect, useState } from 'react';
import './LoadingScreen.css';

function LoadingScreen() {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="plane-animation">
          <svg viewBox="0 0 100 100" className="plane-icon">
            <path
              d="M50 20 L50 50 L80 65 L50 50 L20 65 L50 50 Z"
              fill="currentColor"
            />
            <circle cx="50" cy="50" r="3" fill="currentColor" />
          </svg>
        </div>
        <h2>Chargement{dots}</h2>
        <div className="loading-bar">
          <div className="loading-bar-fill"></div>
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;
