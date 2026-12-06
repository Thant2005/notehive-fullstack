import z from "zod";

export const signUpSchema = z.object({
  query: z.unknown().optional(),
  params: z.unknown().optional(),
  body: z.object({
    name: z.string({ error: "Name is required" }),
    email: z.email({ error: "Invalid email format" }),
    password: z
      .string("Password is required")
      .min(6, { error: "Password must be at least 6 characters" })
      .max(20, { error: "Password must not exceed 20 characters" }),
    university: z.string({ error: "University is required" }),
    year: z.coerce.number({ error: "Year must be number" }),
    semester: z.enum(["Semester1", "Semester2"], {
      error: "Semester must either Semester1 or Semester2",
    }),
    faculty: z.string({ error: "Fauclty is required" }),
  }),
});
export const signInSchema = z.object({
  query: z.unknown().optional(),
  params: z.unknown().optional(),
  body: z.object({
    email: z.email({ error: "Invalid email format" }),
    password: z
      .string("Password is required")
      .min(6, { error: "Password must be at least 6 characters" })
      .max(20, { error: "Password must not exceed 20 characters" }),
  }),
});

export type signUpInput = z.infer<typeof signUpSchema>["body"];
export type signInInput = z.infer<typeof signInSchema>["body"];
