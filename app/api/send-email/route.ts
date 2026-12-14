import { NextResponse } from "next/server";
import { Resend } from "resend";

// Avoid initializing Resend at module load time: Next.js also imports this route during build.
function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char] ?? char);
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_FROM_EMAIL;
    if (!apiKey || !from) {
      return NextResponse.json(
        { error: "Email delivery is not configured" },
        { status: 503 },
      );
    }

    const body = await req.json() as Record<string, unknown>;
    const read = (field: string) => typeof body[field] === "string" ? (body[field] as string).trim() : "";
    const email = read("email");
    const movie = read("movie");
    const date = read("date");
    const time = read("time");
    const seats = read("seats");
    const total = read("total");

    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Valid email is required" }, { status: 400 });
    }
    if (!movie || !date || !time || !seats || !total) {
      return NextResponse.json({ error: "Incomplete ticket details" }, { status: 400 });
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: email,
      subject: "Your demo cinema ticket 🎬",
      html: `<div style="font-family:Arial,sans-serif;padding:20px">
        <h2>Demonstration e-ticket (no real purchase)</h2>
        <p><b>Фильм:</b> ${escapeHtml(movie)}</p>
        <p><b>Дата:</b> ${escapeHtml(date)}</p>
        <p><b>Время:</b> ${escapeHtml(time)}</p>
        <p><b>Места:</b> ${escapeHtml(seats)}</p>
        <p><b>Сумма:</b> ${escapeHtml(total)} €</p>
        <p>Демонстрация: бронирование не сохранено и платеж не проводился.</p>
      </div>`,
    });
    if (error) {
      console.error("Email provider error:", error);
      return NextResponse.json({ error: "Email provider rejected the request" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
