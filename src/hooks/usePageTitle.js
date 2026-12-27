import { useEffect } from 'react';

/** Set the browser tab title for the current page. */
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Elsewhere` : 'Elsewhere | Discover Extraordinary Places to Stay';
  }, [title]);
}
