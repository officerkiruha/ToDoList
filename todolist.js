const express = require('express');
const app = express();
const port = 3000;
 app.use(express.json());
  app.get('/',(req,res)=>{
    res.sendFile(__dirname+'/Todolist.html');
 });










app.listen(port,()=>{console.log(`http://localhost:${port}`)});