require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const userRouter = require('./routes/UserRouter');
const TodoRouter = require('./routes/TodoRouter');

app.use('/api/users', userRouter);
app.use('/api/todos', TodoRouter);

const port = process.env.PORT || 3035;
app.listen(port, () => {
  console.log(`Server berjalan di PORT ${port}`);
});
