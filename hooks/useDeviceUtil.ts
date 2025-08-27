import { useEffect, useState } from "react";

export const useIsMobileScreen = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    const handleMediaQueryChange = (e) => setIsMobile(e.matches);

    mediaQuery.addListener(handleMediaQueryChange);
    setIsMobile(mediaQuery.matches); // Set initial state

    return () => mediaQuery.removeListener(handleMediaQueryChange);
  }, []);

  return isMobile;
};
