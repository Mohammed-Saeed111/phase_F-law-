export default class ApiError extends Error {
  constructor(s, m, d = null) { super(m); this.statusCode = s; this.details = d; this.isOperational = true; Error.captureStackTrace(this, this.constructor); }
  static badRequest(m='Bad request', d){ return new ApiError(400, m, d); }
  static unauthorized(m='Unauthorized'){ return new ApiError(401, m); }
  static forbidden(m='Forbidden'){ return new ApiError(403, m); }
  static notFound(m='Not found'){ return new ApiError(404, m); }
  static conflict(m='Conflict'){ return new ApiError(409, m); }
}
