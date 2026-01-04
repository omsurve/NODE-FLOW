const express = require('express');
const app = express();

app.use(express.json());

const userRoutes = require('./routes/user.routes')

app.use('/',(req,res)=>{
    res.send("server is worling")
})

app.use('user',userRoutes);

module.exports = app; 