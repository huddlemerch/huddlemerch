const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Passes a sign-up on to the email tool in SIGNUP_URL. Nothing is stored here. */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const email =
    body && typeof body === "object" && "email" in body && typeof body.email === "string"
      ? body.email.trim()
      : "";

  if (email.length > 254 || !EMAIL.test(email)) {
    return Response.json({ error: "Enter an email address like you@example.com." }, { status: 400 });
  }

  const url = process.env.SIGNUP_URL;
  if (!url) {
    return Response.json({ error: "Sign-ups aren’t open yet. Please check back soon." }, { status: 503 });
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`Sign-up service answered ${response.status}`);
  } catch (error) {
    console.error("Sign-up failed:", error instanceof Error ? error.message : "unknown error");
    return Response.json({ error: "That didn’t go through. Please try again." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
