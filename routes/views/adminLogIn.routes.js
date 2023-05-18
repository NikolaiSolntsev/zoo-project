const router = require('express').Router();
// исправить импорт 
const AdminLogIn = require('../../components/AdminLogIn');

router.get('/', (req, res) => {
    res.send(res.renderComponent(AdminLogIn,{ title: 'Admin Page'}));
});

module.exports = router;