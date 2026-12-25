import { useEffect, useState } from "react";

// True once a request has been running longer than `delay` ms.
export const useSlowRequest = (loading, delay = 3000) => {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    if (!loading) return undefined;

    const timer = setTimeout(() => setSlow(true), delay);

    return () => {
      clearTimeout(timer);
      setSlow(false);
    };
  }, [loading, delay]);

  return slow;
};
