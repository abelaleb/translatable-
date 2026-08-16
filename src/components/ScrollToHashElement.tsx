import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

export const ScrollToHashElement = () => {
  const { pathname, hash } = useLocation();
  const prevPathnameRef = useRef(pathname);

  useEffect(() => {
    const pathnameChanged = prevPathnameRef.current !== pathname;
    
    if (pathnameChanged) {
      prevPathnameRef.current = pathname;
       if (hash) {
        setTimeout(() => {
          const element = document.getElementById(hash.replace("#", ""));
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 100);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } else if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash.replace("#", ""));
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
  }, [pathname, hash]);

  return null;
};
