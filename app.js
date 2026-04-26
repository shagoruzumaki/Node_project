const path = require('path');

const express = require('express');
const bodyparser = require('body-parser');

const app = express();

const adminroutes = require('./routes/admin');
const shoproutes = require('./routes/shop');

app.use(bodyparser.urlencoded({extended: false}));
app.use(express.static(path.join(__dirname,'public')));

app.use(adminroutes);
app.use(shoproutes);

app.use('/',(req,res,next)=>{
    res.status(400 ).sendFile(path.join(__dirname,'views','error.html'));
});
app.listen(3000);