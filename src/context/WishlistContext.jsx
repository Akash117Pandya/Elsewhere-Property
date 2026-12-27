import { createContext, useCallback, useContext, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useLocalStorage('stayscape:wishlist', []);

  const isSaved = useCallback((id) => wishlist.includes(id), [wishlist]);

  // Returns true when the stay was added, false when it was removed.
  const toggleWishlist = useCallback(
    (id) => {
      let added = false;
      setWishlist((prev) => {
        if (prev.includes(id)) {
          added = false;
          return prev.filter((item) => item !== id);
        }
        added = true;
        return [...prev, id];
      });
      return added;
    },
    [setWishlist]
  );

  const removeFromWishlist = useCallback(
    (id) => setWishlist((prev) => prev.filter((item) => item !== id)),
    [setWishlist]
  );

  const value = useMemo(
    () => ({ wishlist, count: wishlist.length, isSaved, toggleWishlist, removeFromWishlist }),
    [wishlist, isSaved, toggleWishlist, removeFromWishlist]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used inside WishlistProvider');
  return context;
}
