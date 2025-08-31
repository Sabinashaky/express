const express = require('express')
const router = express.Router()

router.get('/', function(req, res){
    res.send('welcometo the home page')
});

router.get('/aboutwith', function(req, res){
    res.send('hello about with')
    

    
});

module.exports = router;
