import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLoading } from '../context/LoadingContext';

function NavigationLoader() {
  const location = useLocation();
  const { showLoading, hideLoading } = useLoading();

  useEffect(() => {
    // Afficher le loading au début de la navigation
    showLoading();

    // Masquer le loading après un court délai pour laisser la page se charger
    const timer = setTimeout(() => {
      hideLoading();
    }, 500);

    return () => {
      clearTimeout(timer);
      hideLoading();
    };
  }, [location.pathname, location.search, location.hash, showLoading, hideLoading]);

  return null;
}

export default NavigationLoader;
