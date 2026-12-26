import { NextResponse } from "next/server";

type Body = Partial<Record<"name" | "company" | "phone" | "email" | "city" | "challenge" | "message" | "consent" | "website", string>>;

// Validates and acknowledges an enquiry. Before launch, connect it to the firm's inbox and a lead store
// (the brief asks for both). Not used on GitHub Pages, where the form opens the visitor's mail app instead.
export async function POST(request: Request) {
  let b: Body;
  try {
    b = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
  if (b.website) return NextResponse.json({ ok: true }); // spam trap
  const valid =
    !!b.name?.trim() &&
    (b.phone ?? "").replace(/\D/g, "").length >= 10 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((b.email ?? "").trim()) &&
    !!b.challenge &&
    b.consent === "yes";
  if (!valid) return NextResponse.json({ ok: false, error: "Please complete the required fields." }, { status: 422 });
  return NextResponse.json({ ok: true });
}
