const express = require('express');
const app = express();
const port = 8000;

const pageroute = require('./routes/pageroute')
const userroute = require('./routes/userroute')
app.use('/', pageroute)
app.use('/user',userroute)


app.listen(port,function(req,res){
    console.log('server running')
});