import * as z from "zod";

export interface ActionResponse<T = unknown> {
  success: boolean;
  message: string;
  errors?: {
    [K in keyof T]?: string[];
  };
  inputs?: T;
}
export const formSchema = z.object({
  name: z
    .string({ message: "This field is required" })
    .min(1, "This field is required"),
  email: z
    .string({ message: "This field is required" })
    .min(1, "This field is required"),
  company: z.string({ message: "This field is required" }).optional(),
  employees: z.string().min(1, "Please select an item").optional(),
  painPoints: z
    .string({ message: "This field is required" })
    .min(1, "This field is required"),
  aiKnowledge: z.enum(["yes", "somewhat", "no"], {
    message: "Please select an option",
  }),
  timeline: z.enum(["asap", "month", "quarter", "exploring"], {
    message: "Please select an option",
  }),
  message: z
    .string({ message: "This field is required" })
    .min(1, "This field is required"),
  agree: z.literal(true, { message: "This field is required" }),
  // Anti-bot fields, enforced in the server action: the honeypot must stay
  // empty and the form must take a few seconds to fill out.
  website: z.string().optional(),
  startedAt: z.number().optional(),
});
