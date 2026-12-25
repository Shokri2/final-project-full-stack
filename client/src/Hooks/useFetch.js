import { useCallback, useEffect, useState } from "react";
import { getErrorMessage } from "../utils/errors";

export const useFetch = (fetcher, deps = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  // A changed dependency means a new request: go back to the loading state right away
  const requestKey = [...deps, reloadKey];
  const [lastKey, setLastKey] = useState(requestKey);

  if (requestKey.some((value, index) => !Object.is(value, lastKey[index]))) {
    setLastKey(requestKey);
    setLoading(true);
    setError(null);
  }

  const refetch = useCallback(() => setReloadKey((key) => key + 1), []);

  useEffect(() => {
    let ignore = false;

    fetcher()
      .then((response) => {
        if (!ignore) {
          setData(response.data);
        }
      })
      .catch((requestError) => {
        if (!ignore) {
          setError(getErrorMessage(requestError));
        }
      })
      .finally(() => {
        if (!ignore) {
          setLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
    // The caller lists what the fetcher depends on
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, requestKey);

  return { data, setData, loading, error, refetch };
};
