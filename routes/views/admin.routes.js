const router = require('express').Router();
// это нужно удалить будет 
// const renderComponent = require('./middlewares/renderComponent');
// исправить импорт 
const AdminLogIn = require('../../components/AdminLogIn');

// импорт модули User
// const { User } = require('../../db/models');
// обязательно в индексе прописать router.use('/admin', adminRoutes)

router.get('/', (req, res) => {
    res.renderComponent(AdminLogIn,{ title: 'Admin Page'});
});

module.exports = router;