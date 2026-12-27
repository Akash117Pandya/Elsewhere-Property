import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import './styles/index.css';
import './styles/tailwind.css';
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';
import { AuthProvider } from './context/AuthContext';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { WishlistProvider } from './context/WishlistContext';
import { BookingProvider } from './context/BookingContext';
import { CompareProvider } from './context/CompareContext';
import { PropertyCatalogProvider } from './context/PropertyCatalogContext';
import { ToastProvider } from './context/ToastContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <ToastProvider>
        <AuthProvider>
          <WishlistProvider>
            <BookingProvider>
              <CompareProvider>
            <PropertyCatalogProvider>
            <AdminAuthProvider>
                <ErrorBoundary>
                  <App />
                </ErrorBoundary>
            </AdminAuthProvider>
            </PropertyCatalogProvider>
              </CompareProvider>
            </BookingProvider>
          </WishlistProvider>
        </AuthProvider>
      </ToastProvider>
    </HashRouter>
  </StrictMode>
);
