import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  email: z.email("Please enter a valid email address.").max(254),
  message: z.string().trim().min(1, "Please enter a message.").max(5000),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
