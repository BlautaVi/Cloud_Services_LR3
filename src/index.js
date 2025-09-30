const express = require('express');
const healthcheckRouter = require('./routes/healthcheck');

const app = express();
const PORT = process.env.PORT || 8000;

app.use('/', healthcheckRouter);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});