const router = require('express').Router();
const MainPageAdmin = require('../../components/MainPageAdmin')
const Page404 = require('../../components/Page404');
// неправильно написан в адрес get
// req.session должна быть 


if (req.session.userId){
    router.get('/сhangePage', (req, res) => {
        res.renderComponent(mainPageAdmin);
    });
} else {
    router.get('/page404', (req, res) => {
        res.renderComponent(page404);
    });
}

module.exports = router;