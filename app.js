require('@babel/register');

require('dotenv').config();

const express = require('express');
// const session = require('express-session');
const path = require('path');

const sessionConfig = require('./config/session');

// const renderComponent = require('./middlewares/renderComponent');
// const getUser = require('./middlewares/getUser');

const mainRoutes = require('./routes/views/main.routes');

const app = express();

const PORT = process.env.PORT ?? 3000;

// настраиваем сервер с помощью плагинов (миддлварок)
// app.use(session(sessionConfig));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
// app.use(getUser);
// app.use(renderComponent);

// подключаем роуты пользователя
app.use('/', mainRoutes);
app.use('/tarif');
app.use('/animals');
app.use('/aboutAnimal');

//admin routes
app.use('/logIn');
app.use('/admin')
app.use('/tarif/admin');
app.use('/api/tarif');
app.use('/animals/change/admin');
app.use('api/animals/');

app.listen(PORT, () => {
  console.log(`Сервер пашет на ${PORT}!`);
});
