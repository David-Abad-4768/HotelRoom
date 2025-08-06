const reply = (res, statusCode, data) => {
  res.status(statusCode).json({
    error: false,
    data,
  });
};

export { reply };
