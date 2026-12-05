import { headers } from "next/headers";
import { contactFormSchema } from "@/lib/validations";
import { sendContactEmail } from "@/lib/resend";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const submissionsByIp = new Map<string, number[]>();

function isRateLimited(ip: string, now: number) {
  const recentSubmissions = (submissionsByIp.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );

  if (recentSubmissions.length >= RATE_LIMIT_MAX_REQUESTS) {
    submissionsByIp.set(ip, recentSubmissions);
    return true;
  }

  recentSubmissions.push(now);
  submissionsByIp.set(ip, recentSubmissions);
  return false;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 12_000) {
    return Response.json({ message: "The message is too long." }, { status: 413 });
  }

  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip, Date.now())) {
    return Response.json(
      { message: "Too many messages. Please try again in a few minutes." },
      { status: 429, headers: { "Retry-After": "600" } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Invalid form submission." }, { status: 400 });
  }

  const result = contactFormSchema.safeParse(body);
  if (!result.success) {
    return Response.json(
      { message: "Please check the form fields and try again." },
      { status: 400 },
    );
  }

  try {
    const { error } = await sendContactEmail(result.data);
    if (error) {
      return Response.json(
        { message: "We couldn’t send your message. Please try again later." },
        { status: 502 },
      );
    }

    return Response.json({ message: "Message sent successfully." });
  } catch {
    return Response.json(
      { message: "We couldn’t send your message. Please try again later." },
      { status: 503 },
    );
  }
}
