 import express from 'express';
 import dotenv from 'dotenv';
import connectDB from './config/connectDB.js';
 dotenv.config();


 const app=express();

 const PORT=process.env.PORT || 9000;

app.get('/',(req,res)=>{
    return res.json({message:"Server is Started"});

})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
    connectDB()
})



// notes you cannot use quotes in .env file and also there should not be any space between the variable name and value.