import { Router } from "express";
import authorize from "../middlewares/auth.middleware.ts";

import { validate } from "../middlewares/validate.middleware.ts";
import {
  getNotesSchema,
  getTopNotesSchema,
  newNoteSchema,
} from "../validators/note.validator.ts";
import {
  getNotesDesc,
  getTopNotes,
  newNote,
} from "../controllers/note.controller.ts";

const noteRouter = Router();

noteRouter.post("/", authorize, validate(newNoteSchema), newNote);
noteRouter.get("/top", authorize, validate(getTopNotesSchema), getTopNotes);
noteRouter.get("/", authorize, validate(getNotesSchema), getNotesDesc);
export default noteRouter;

// where: {
//   uploadedBy: {
//     university: user.university,
//     year: user.year,
//     faculty: user.faculty,
//   },
//   subject: {
//     year: user.year,
//     faculty: user.faculty,
//   },
//   semester: semester,
//   subjectId: subjectId,
// },
