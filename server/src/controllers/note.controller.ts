import type { Request, Response } from "express";
import type {
  getNotesDescInput,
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
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }
  const topNotes = await prisma.note.findMany({
    where: {
      uploadedBy: {
        university: req.user.university,
        year: req.user.year,
        faculty: req.user.faculty,
      },
      subject: {
        year: req.user.year,
        faculty: req.user.faculty,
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
export const getNotesDesc = async (
  req: Request<any, any, any, getNotesDescInput>,
  res: Response,
) => {
  const { semester, subjectId } = req.query;
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }
  const notes = await prisma.note.findMany({
    where: {
      uploadedBy: {
        university: req.user.university,
        year: req.user.year,
        faculty: req.user.faculty,
      },
      subject: {
        year: req.user.year,
        faculty: req.user.faculty,
      },
      semester: semester,
      subjectId: subjectId,
    },
    orderBy: { createdAt: "desc" },
  });
  return res.status(200).json({
    success: true,
    message: "Notes retrieved successfully!",
    data: notes,
  });
};
