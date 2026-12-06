import { Router } from "express";
import { addComment } from "../controllers/comment.controller.ts";
import authorize from "../middlewares/auth.middleware.ts";
import { validate } from "../middlewares/validate.middleware.ts";
import { createCommentSchema } from "../validators/comment.validator.ts";

const commentRouter = Router({ mergeParams: true });
commentRouter.post("/", authorize, validate(createCommentSchema), addComment);
export default commentRouter;
