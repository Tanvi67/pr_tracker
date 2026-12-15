const rawEndpoint = (import.meta.env.VITE_SERVER_ENDPOINT || "").replace(/\/+$/, "");

const isBrowser = typeof window !== "undefined";
const isLocalBrowser =
  isBrowser && ["localhost", "127.0.0.1"].includes(window.location.hostname);
const isLocalEnvTarget = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(rawEndpoint);

/**
 * Resolve the API base URL. Falls back to the current origin when running on a
 * non-local host if VITE_SERVER_ENDPOINT was omitted or defaulted to localhost.
 */
export const serverEndpoint =
  !rawEndpoint || (!isLocalBrowser && isLocalEnvTarget)
    ? isBrowser
      ? window.location.origin
      : ""
    : rawEndpoint;
