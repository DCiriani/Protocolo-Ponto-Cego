"use client";

import { useEffect } from "react";
import { trackFunnelEvent, type FunnelEvent } from "@/lib/funnel";

export default function FunnelTracker({
  event,
}: {
  event: "landing_view" | "avaliacao_view";
}) {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const source =
      params.get("origem") || params.get("utm_source") || "direto";

    trackFunnelEvent(event, {
      source,
      coupon: params.get("cupom")?.toUpperCase() === "PONTO20",
    });

    function onClick(clickEvent: MouseEvent) {
      const target = clickEvent.target as HTMLElement | null;
      const link = target?.closest<HTMLAnchorElement>("[data-funnel-event]");
      if (!link) return;

      trackFunnelEvent(link.dataset.funnelEvent as FunnelEvent, {
        source,
        location: link.dataset.funnelLocation,
        plan: link.dataset.funnelPlan,
        coupon: params.get("cupom")?.toUpperCase() === "PONTO20",
      });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [event]);

  return null;
}
