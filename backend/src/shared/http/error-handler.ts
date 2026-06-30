import type { NextFunction, Request, Response } from 'express'

import { AppError } from '../errors/app-error.js'

export const errorHandler = (
  error: Error,
  _request: Request,
  response: Response,
  next: NextFunction,
): void => {
  void next

  if (error instanceof AppError) {
    response.status(error.statusCode).json({ message: error.message })
    return
  }

  process.stderr.write(`${error.stack ?? error.message}\n`)
  response.status(500).json({ message: 'Error interno del servidor.' })
}
