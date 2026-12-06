import type { NextFunction, Request, Response } from "express";
import z, { ZodError } from "zod";

type ParsedRequest = {
  query?: unknown;
  params?: unknown;
  body?: unknown;
};

export const validate =
  <T extends z.ZodType<ParsedRequest>>(schema: T) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parseData = await schema.parseAsync({
        query: req.query,
        params: req.params,
        body: req.body,
      });

      if (parseData.query) Object.assign(req.query, parseData.query);
      if (parseData.params) Object.assign(req.params, parseData.params);
      if (parseData.body) req.body = parseData.body;

      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({
          success: false,
          message: "Validation Failed",
          errors: error.issues.map((issue) => ({
            field: issue.path.join("."),
            message: issue.message,
          })),
        });
      }
      next(error);
    }
  };
