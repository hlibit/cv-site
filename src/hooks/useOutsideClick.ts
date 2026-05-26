import { useEffect, useRef } from "react";

export const useOutsideClick = <T extends HTMLElement>(
  handler: () => void,
  isCapturing = true,
) => {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        ref.current &&
        e.target instanceof Node &&
        !ref.current.contains(e.target)
      ) {
        handler();
      }
    };

    document.addEventListener("click", handleClick, isCapturing);

    return () => {
      document.removeEventListener("click", handleClick, isCapturing);
    };
  }, [handler, isCapturing]);

  return ref;
};