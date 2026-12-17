import { z } from "zod";

export const PROJECT_NEED_OPTIONS = ["Website", "Automation", "App", "Something else"] as const;

export type ProjectNeed = (typeof PROJECT_NEED_OPTIONS)[number];

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email must be 120 characters or fewer."),
  need: z.enum(PROJECT_NEED_OPTIONS, {
    message: "Please select what you need.",
  }),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details (at least 10 characters).")
    .max(2000, "Message must be 2000 characters or fewer."),
  website: z.string().max(200).optional().default(""),
});

export type ContactFormInput = z.infer<typeof contactSchema>;
