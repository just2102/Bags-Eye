import { useCallback, useEffect, useRef } from "react";

export const useHoverDelay = (delayMs = 300) => {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const schedule = useCallback(
    (fn: () => void) => {
      clear();
      timerRef.current = setTimeout(fn, delayMs);
    },
    [clear, delayMs],
  );

  useEffect(() => clear, [clear]);

  return { clear, schedule };
};
