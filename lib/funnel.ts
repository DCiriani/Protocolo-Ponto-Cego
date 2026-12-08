const anonymousIdKey = "ponto-cego-quiz-anonymous-id-v1";

export type FunnelEvent =
  | "landing_view"
  | "avaliacao_view"
  | "cta_planos_click"
  | "plan_click"
  | "quiz_start"
  | "quiz_complete"
  | "checkout_start"
  | "checkout_redirect";

type FunnelMetadata = {
  source?: string;
  plan?: string;
  location?: string;
  path?: string;
  coupon?: boolean;
};

export function getFunnelAnonymousId() {
  const saved = window.localStorage.getItem(anonymousIdKey);
  if (saved) return saved;

  const id = crypto.randomUUID();
  window.localStorage.setItem(anonymousIdKey, id);
  return id;
}

export function trackFunnelEvent(
  event: FunnelEvent,
  metadata: FunnelMetadata = {},
) {
  try {
    const payload = JSON.stringify({
      event,
      anonymousId: getFunnelAnonymousId(),
      path: window.location.pathname,
      ...metadata,
    });

    if (navigator.sendBeacon) {
      const sent = navigator.sendBeacon(
        "/api/funnel",
        new Blob([payload], { type: "application/json" }),
      );
      if (sent) return;
    }

    void fetch("/api/funnel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // Medição nunca pode atrapalhar a navegação ou a compra.
  }
}
