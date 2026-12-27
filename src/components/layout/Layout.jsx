import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';
import CompareBar from '../compare/CompareBar';
import { useCompare } from '../../context/CompareContext';

export default function Layout() {
  const { count } = useCompare();

  return (
    <div
      className="app-shell"
      style={count > 0 ? { paddingBottom: '6.5rem' } : undefined}
    >
      <ScrollToTop />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="site-main">
        <Outlet />
      </main>
      <Footer />
      <CompareBar />
    </div>
  );
}
