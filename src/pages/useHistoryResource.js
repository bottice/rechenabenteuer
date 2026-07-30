import { useEffect, useState } from "react";
import { waitForHistoryWrites } from "../data/historySync";

export function useHistoryResource(url) {
  const [state, setState] = useState({ status: "loading", data: null });
  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading", data: null });
    waitForHistoryWrites()
      .then(() => fetch(url, { signal: controller.signal }))
      .then((response) => {
        if (response.status === 404) {
          setState({ status: "not-found", data: null });
          return null;
        }
        if (!response.ok) throw new Error("history");
        return response.json();
      })
      .then((data) => {
        if (data) setState({ status: "ready", data });
      })
      .catch((error) => {
        if (error.name !== "AbortError") setState({ status: "error", data: null });
      });
    return () => controller.abort();
  }, [url]);
  return state;
}
