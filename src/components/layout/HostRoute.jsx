import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function HostRoute() {
  const { isAuthenticated, isHost } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}`, reason: 'host' }}
      />
    );
  }

  if (!isHost) {
    return <Navigate to="/become-a-host" replace />;
  }

  return <Outlet />;
}