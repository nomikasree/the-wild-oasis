import { useEffect, useRef } from "react";

export function useOutSideClick(handler, listenCapturing = true) {
  const ref = useRef();

  useEffect(() => {
    function handleClick(e) {
      // Close only if clicked outside modal
      if (ref.current && !ref.current.contains(e.target)) {
        handler();
      }
    }

    document.addEventListener("mousedown", handleClick, listenCapturing);
    return () =>
      document.removeEventListener("mousedown", handleClick, listenCapturing);
  }, [handler, listenCapturing]);
  return ref;
}
