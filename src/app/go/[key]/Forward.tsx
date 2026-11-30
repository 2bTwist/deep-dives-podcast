"use client";

import { useEffect } from "react";

const SCRIPT = "/_vercel/insights/script.js";
const MAX_WAIT_MS = 1200;
const SEND_GRACE_MS = 150;

const scriptLoaded = () =>
  performance.getEntriesByType("resource").some((e) => e.name.includes(SCRIPT));

/**
 * Forward once the analytics script has loaded and had a moment to send this
 * page view (it sends with fetch keepalive, so leaving afterwards does not
 * cancel the request). Never waits more than MAX_WAIT_MS, so a blocked or
 * missing script (ad blockers, local dev) costs a short delay, not a stuck page.
 */
export function Forward({ href }: { href: string }) {
  useEffect(() => {
    const go = () => window.location.replace(href);
    const started = performance.now();
    let timer = 0;
    const check = () => {
      if (scriptLoaded()) timer = window.setTimeout(go, SEND_GRACE_MS);
      else if (performance.now() - started >= MAX_WAIT_MS) go();
      else timer = window.setTimeout(check, 50);
    };
    check();
    return () => window.clearTimeout(timer);
  }, [href]);

  return null;
}
