const router = require('express').Router();
const ChangeTarif = require('../../components/ChangeTarif');
// const Page404 = require('./Page404');

router.get('/', (req, res) => {
    try {
        if (req.session.userId) {
            res.renderComponent(ChangeTarif);
        } else {
            res.redirect('/page404');
        }
    } catch (error) {
        res.json({message: error.message})
    }
 
});


module.exports = router;