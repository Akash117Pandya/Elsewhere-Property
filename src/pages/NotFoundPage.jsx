import { Compass, Home } from 'lucide-react';
import usePageTitle from '../hooks/usePageTitle';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  usePageTitle('Page not found');

  return (
    <div className="page not-found">
      <div className="container not-found__inner">
        <span className="not-found__code" aria-hidden="true">
          4<span>0</span>4
        </span>
        <p className="eyebrow">
          <span className="eyebrow__dot" aria-hidden="true" />
          Off the map
        </p>
        <h1 className="not-found__title">
          This path leads <span className="serif-accent">nowhere.</span>
        </h1>
        <p className="not-found__text">
          The page you were looking for has moved, or perhaps it never existed. Let’s get you back
          to somewhere beautiful.
        </p>
        <div className="not-found__actions">
          <Button to="/">
            <Home size={16} aria-hidden="true" /> Back to home
          </Button>
          <Button to="/explore" variant="secondary">
            <Compass size={16} aria-hidden="true" /> Explore stays
          </Button>
        </div>
      </div>
    </div>
  );
}
