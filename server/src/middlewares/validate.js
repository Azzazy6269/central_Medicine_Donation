const HttpError = require('../../utils/httpError');

function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse({
      body: req.body,
      query: req.query,
      params: req.params,
    });

    if (!result.success) {
      const formattedErrors = result.error.issues.map((issue) => ({
        field: issue.path[issue.path.length - 1],
        message: issue.message,
      }));
      return next(new HttpError(400, 'Validation Error', formattedErrors));
    }

    req.body = result.data.body;
    next();
  };
}

module.exports = validate;