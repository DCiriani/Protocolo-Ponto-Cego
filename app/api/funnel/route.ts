import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

const ALLOWED_EVENTS = new Set([
  "landing_view",
  "avaliacao_view",
  "cta_planos_click",
  "plan_click",
  "quiz_start",
  "quiz_complete",
  "checkout_start",
  "checkout_redirect",
]);

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type FunnelPayload = {
  event?: string;
  anonymousId?: string;
  source?: string;
  plan?: string;
  location?: string;
  path?: string;
  coupon?: boolean;
};

function clean(value?: string) {
  const cleaned = value?.trim().slice(0, 80);
  return cleaned || null;
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as FunnelPayload;
    const event = payload.event?.trim();
    const anonymousId = payload.anonymousId?.trim();

    if (!event || !ALLOWED_EVENTS.has(event)) {
      return NextResponse.json(
        { ok: false, message: "Evento inválido." },
        { status: 400 },
      );
    }

    if (!anonymousId || !UUID_PATTERN.test(anonymousId)) {
      return NextResponse.json(
        { ok: false, message: "Identificador anônimo inválido." },
        { status: 400 },
      );
    }

    const { error } = await supabaseAdmin.from("funnel_events").insert({
      event,
      anonymous_id: anonymousId,
      source: clean(payload.source),
      plan: clean(payload.plan),
      location: clean(payload.location),
      path: clean(payload.path),
      coupon: payload.coupon === true,
    });

    if (error) {
      console.error("funnel insert error:", error);
      return NextResponse.json(
        { ok: false, message: "Não foi possível registrar o evento." },
        { status: 500 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("funnel API error:", error);
    return NextResponse.json(
      { ok: false, message: "Erro interno ao registrar evento." },
      { status: 500 },
    );
  }
}
