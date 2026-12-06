import z from "zod";

export const createCommentSchema = z.object({
  query: z.unknown().optional(),
  params: z.object({
    noteId: z.string("Note Id is required").trim().min(1),
  }),
  body: z.object({
    text: z.coerce.string({ error: "Content is required" }).trim().min(1),
    parentId: z.string().trim().min(1).optional().nullable(),
  }),
});
export type createCommentParamsInput = z.infer<
  typeof createCommentSchema
>["params"];
export type createCommentBodyInput = z.infer<
  typeof createCommentSchema
>["body"];
