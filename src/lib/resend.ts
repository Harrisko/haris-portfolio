import { Resend } from "resend";

type ContactEmail = {
  name: string;
  email: string;
  message: string;
};

export async function sendContactEmail({ name, email, message }: ContactEmail) {
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_TO_EMAIL;
  const sender = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !recipient || !sender) {
    throw new Error("Contact email delivery is not configured.");
  }

  const resend = new Resend(apiKey);
  const safeName = name.replace(/[\r\n]+/g, " ").trim();

  return resend.emails.send({
    from: sender,
    to: recipient,
    replyTo: email,
    subject: `Portfolio contact from ${safeName}`,
    text: [
      `Name: ${safeName}`,
      `Email: ${email}`,
      "",
      "Message:",
      message,
      "",
      `Submitted: ${new Date().toISOString()}`,
    ].join("\n"),
  });
}
