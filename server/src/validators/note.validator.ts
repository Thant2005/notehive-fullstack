import z from "zod";

export const newNoteSchema = z.object({
  query: z.unknown().optional(),
  params: z.unknown().optional(),
  body: z
    .object({
      subjectId: z.string({ error: "subjectId is required" }),
      title: z.string({ error: "title is required" }),
      fileType: z.enum(["pdf", "image", "doc", "ppt"]),
      fileSize: z
        .number()
        .positive("File size must be positive")
        .max(10_000_000, "File size must not exceed 10MB"),
      fileUrl: z.string().optional().nullable(),
      images: z.array(z.string()).optional().default([]),
      tags: z.array(z.string()).optional().default([]),
      semester: z.enum(["Semester1", "Semester2"]),
    })
    .refine(
      (data) => {
        if (data.fileType === "image") {
          return data.images && data.images.length > 0;
        }
        return data.fileUrl !== null && data.fileUrl !== undefined;
      },
      {
        error:
          "PDF/DOC/PPT requires fileUrl - Image requires at least one image URL",
      },
    ),
});
export const getTopNotesSchema = z.object({
  query: z.object({
    subjectId: z.coerce.string(),
    semester: z.enum(["Semester1", "Semester2"]),
  }),
  params: z.unknown().optional(),
  body: z.unknown().optional(),
});
export const getNotesSchema = z.object({
  query: z.object({
    subjectId: z.coerce.string(),
    semester: z.enum(["Semester1", "Semester2"]),
  }),
  params: z.unknown().optional(),
  body: z.unknown().optional(),
});
export type getTopNotesInput = z.infer<typeof getTopNotesSchema>["query"];
export type getNotesDescInput = z.infer<typeof getNotesSchema>["query"];
export type newNoteInput = z.infer<typeof newNoteSchema>["body"];
