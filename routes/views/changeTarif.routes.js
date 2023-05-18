const router = require('express').Router();
const ChangeTarif = require('./ChangeTarif');
const Page404 = require('./Page404');

//* <a href="/admin/ChangePage/changeTarif"><p>Изменить тарифы</p></a> */}
// a href="/admin/ChangePage/changeAnimals"><p>Изменить животных</p></a> */

if (req.session.userId) {
    router.get('/changeTarif', (req,res) =>{
        res.renderComponent(ChangeTarif);
    } )
    
} else {
    router.get('/page404', (req,res) =>{
        res.renderComponent(Page404);
    } )
  
}
