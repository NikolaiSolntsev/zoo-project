const router = require('express').Router();
const mainPageAdmin
// неправильно написан в адрес get
// req.session должна быть 


if (req.session.userId){
    router.get('/change', (req, res) => {
        res.renderComponent(mainPageAdmin);
    });
} else {
    router.get('/page404', (req, res) => {
        res.renderComponent(page404);
    });
}

module.exports = router;