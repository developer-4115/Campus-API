const express = require('express');
const app = express();

app.use(express.json());

// Routes
const userRoutes = require('./routes/userRoutes');
const noticeRoutes = require('./routes/noticeRoutes');
const eventRoutes = require('./routes/eventRoutes');

const errorHandler = require('./middleware/errorHandler');

app.use('/users', userRoutes);
app.use('/notices', noticeRoutes);
app.use('/events', eventRoutes);

app.use(errorHandler);

module.exports = app;
