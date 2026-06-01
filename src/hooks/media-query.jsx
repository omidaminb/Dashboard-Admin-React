// hooks/useMediaQuery.js
import { useState, useEffect } from "react";

const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    // مقدار اولیه با matchMedia
    const media = window.matchMedia(query);
    setMatches(media.matches); // فراموش کردی matches رو ست کنی!

    const listener = (event) => setMatches(event.matches);
    media.addEventListener("change", listener);

    return () => media.removeEventListener("change", listener);
  }, [query]);

  return matches;
};

export default useMediaQuery;
