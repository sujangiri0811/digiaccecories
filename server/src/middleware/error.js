export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  console.error(err);

  const status = err.status || err.statusCode || 500;
  const message =
    status >= 500 ? "Something went wrong" : err.message || "Request failed";

  res.status(status).json({ message });
}
