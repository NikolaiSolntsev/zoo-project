require('@babel/register');
const fileUpload = require('express-fileupload');

const fileuploadMiddeleware = require('./middlewares/storage')
const express = require('express');
const session = require('express-session');
const path = require('path');
require('dotenv').config();

const sessionConfig = require('./config/session');

const renderComponent = require('./middlewares/renderComponent');
const getUser = require('./middlewares/getUser');

const mainRoutes = require('./routes/views/main.routes');
const animalRouter = require('./routes/views/animals.routes');
const animalApiRouter = require('./routes/api/animalsApi.routes');
const tarifsRouter = require('./routes/views/tarifs.routes');
const changeTarifs = require('./routes/views/admin.changeTarif.routes');
const apiChangeTarifs = require('./routes/api/admin.changeTarif.routes');
const aboutAnimal = require('./routes/views/animalPage.routes');
const apiAboutAnimal = require('./routes/api/animalPage.routes');
const apiFotos = require('./routes/api/animalPhotos');

//! admin routes
const adminLogIn = require('./routes/views/adminLogIn.routes');
const apiAdminLogIn = require('./routes/api/adminLogIn.routes');
const adminMain = require('./routes/views/admin.Main.routes');

const app = express();

const PORT = process.env.PORT ?? 3000;

// настраиваем сервер с помощью плагинов (миддлварок)
app.use(session(sessionConfig));

app.use(fileUpload());


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use(getUser);
app.use(renderComponent);


const Page404 = require('./routes/views/page404.routes');

//! подключаем роуты


app.use(fileUpload());
// скорее всего мидлварку не в то место положила (С)
// app.use(fileuploadMiddeleware());
const Page404 = require('./routes/views/page404.routes');


app.use('/', mainRoutes);
app.use('/tarifs', tarifsRouter);
app.use('/animals', animalRouter);
app.use('/api/animals', animalApiRouter);
app.use('/page404', Page404);



const adminLogIn = require('./routes/views/adminLogIn.routes');
const apiAdminLogIn = require('./routes/api/adminLogIn.routes');
const adminMain = require('./routes/views/admin.Main.routes');

app.use('/login', adminLogIn);
app.use('/api/logIn', apiAdminLogIn);
app.use('/admin', adminMain);
app.use('/tarif/change', changeTarifs);
app.use('/api/admin/tarifs/', apiChangeTarifs);
app.use('/aboutAnimal', aboutAnimal);

app.use('/api/aboutAnimal', apiAboutAnimal);
app.use('/api/animalFotos', apiFotos)


app.listen(PORT, () => {
  console.log(`Сервер пашет на ${PORT}!`);
});
