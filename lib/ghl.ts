/** GoHighLevel inbound webhook helper (DESIGN.md §2 / §6.9). */

export type QuoteLead = {
  name: string;
  phone: string;
  address: string;
  service: string;
};

export type SubmitResult =
  | { ok: true }
  | { ok: false; error: string };

/**
 * POST a quote lead to the configured GHL inbound webhook.
 * Returns a result object rather than throwing so the form can show
 * an inline error + phone-number fallback on failure.
 */
export async function submitQuote(lead: QuoteLead): Promise<SubmitResult> {
  const url = process.env.NEXT_PUBLIC_GHL_WEBHOOK_URL;

  if (!url) {
    // Misconfiguration — surface clearly in dev, fail soft in prod UI.
    if (process.env.NODE_ENV !== "production") {
      console.warn("NEXT_PUBLIC_GHL_WEBHOOK_URL is not set.");
    }
    return { ok: false, error: "Webhook not configured." };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...lead,
        source: "website",
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!res.ok) {
      return { ok: false, error: `Request failed (${res.status}).` };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "Network error." };
  }
}
