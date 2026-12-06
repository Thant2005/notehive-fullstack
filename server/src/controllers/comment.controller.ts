import type { Request, Response } from "express";
import type {
  createCommentBodyInput,
  createCommentParamsInput,
} from "../validators/comment.validator.ts";

import { prisma } from "../config/database.ts";
import { success } from "zod";
import { fa } from "zod/locales";

export const addComment = async (
  req: Request<createCommentParamsInput, any, createCommentBodyInput, any>,
  res: Response,
) => {
  const { noteId } = req.params;
  const { text, parentId } = req.body;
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
      message: "User not found.",
    });
  }
  const isExistNote = await prisma.note.findUnique({
    where: { id: noteId },
  });
  if (!isExistNote) {
    return res.status(404).json({
      success: false,
      message: "Note not found.",
    });
  }
  if (parentId) {
    const parentComment = await prisma.comment.findFirst({
      where: { id: parentId },
    });
    if (!parentComment) {
      return res.status(404).json({
        success: false,
        message: "Parent comment not found in this note.",
      });
    }
  }
  const saveComment = await prisma.comment.create({
    data: {
      text,
      noteId,
      userId: req.user.id,
      ...(parentId ? { parentId } : {}),
    },
  });
  res.status(201).json({
    success: true,
    message: "Successfully create a comment",
    data: saveComment,
  });
};
