import type { Request, Response } from "express";
import type {
  getTopNotesInput,
  newNoteInput,
} from "../validators/note.validator.ts";
import { prisma } from "../config/database.ts";
export const newNote = async (
  req: Request<any, any, newNoteInput>,
  res: Response,
) => {
  const payload = req.body;
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }
  const isExistUser = await prisma.user.findUnique({
    where: { id: req.user.id },
  });
  if (!isExistUser) {
    return res.status(404).json({
      success: false,
      messsage: "User not found",
    });
  }
  const isExistSubject = await prisma.subject.findUnique({
    where: { id: payload.subjectId },
  });
  if (!isExistSubject) {
    return res.status(404).json({
      success: false,
      message: "Subject not found",
    });
  }
  const saveNote = await prisma.note.create({
    data: {
      userId: req.user?.id,
      ...payload,
    },
  });
  res.status(201).json({
    success: true,
    message: "Successfully created a note.",
    data: {
      note: saveNote,
    },
  });
};
export const getTopNotes = async (
  req: Request<any, any, any, getTopNotesInput>,
  res: Response,
) => {
  const { subjectId, semester } = req.query;
  const user = req.user!;
  const topNotes = await prisma.note.findMany({
    where: {
      uploadedBy: {
        university: user.university,
        year: user.year,
        faculty: user.faculty,
      },
      subject: {
        year: user.year,
        faculty: user.faculty,
      },
      semester: semester,
      subjectId: subjectId,
    },
    orderBy: { score: "desc" },
    take: 5,
  });
  res.status(200).json({
    success: true,
    message: "Top notes retrieved successfully",
    data: topNotes,
  });
};
