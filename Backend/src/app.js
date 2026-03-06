const express =require('express'); 
const aiRoutes=require('./routes/ai.routes');
const cors=require('cors')
const app=express();

app.use(cors()); 

app.use(express.json());//if we use req.body


// app.get("/",(req,res)=>
// {
//    res.send("hello world");
// });

app.use('/ai',aiRoutes);

module.exports=app;