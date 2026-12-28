import { useEffect } from "react";

let posthogPromise: Promise<typeof import("posthog-js").default> | undefined;

function getPostHog() {
  const key = import.meta.env["VITE_POSTHOG_KEY"];
  if (!key || typeof window === "undefined") return undefined;
  posthogPromise ??= import("posthog-js").then(({ default: posthog }) => {
    const host = import.meta.env["VITE_POSTHOG_HOST"] || "https://us.i.posthog.com";
    if (!posthog.__loaded) {
      posthog.init(key, {
        api_host: host,
        person_profiles: "identified_only",
        capture_pageview: false,
      });
    }
    return posthog;
  });
  return posthogPromise;
}

export function usePostHog() {
  useEffect(() => {
    void getPostHog();
  }, []);
}

export const trackEvent = async (eventName: string, properties?: Record<string, unknown>) => {
  const posthog = await getPostHog();
  if (posthog?.__loaded) posthog.capture(eventName, properties);
};
