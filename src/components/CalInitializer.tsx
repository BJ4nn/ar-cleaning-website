"use client";

import { useEffect } from "react";

export default function CalInitializer() {
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    if (typeof navigator !== "undefined" && navigator.userAgent === "ReactSnap") {
      return;
    }

    let isMounted = true;

    (async () => {
      try {
        const { getCalApi } = await import("@calcom/embed-react");
        if (!isMounted) {
          return;
        }
        const cal = await getCalApi({ namespace: "tepovanie" });
        if (isMounted) {
          cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
        }
      } catch (error) {
        if (process.env.NODE_ENV !== "production") {
          console.warn("Cal embed init failed", error);
        }
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);

  return null;
}
