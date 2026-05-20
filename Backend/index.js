import mongoose from "mongoose";
import express from "express";
import cors from 'cors';
import airportdata from "./Model/airport.js";


mongoose.connect("mongodb://localhost:27017/airport")
.then(()=>{console.log("mongoDB connection successfully");
})
.catch((error)=>{console.log("mongoDB connection error");
})
const server=express()
server.use(express.json())
server.use(cors({origin:"*"}))
server.listen(5000,()=>{console.log("port 5000")   //server run
})

server.post("/addpassenger",async(req,res)=>{
    console.log(req.body);
    const{name,place,date,time,flight,seat}=req.body
    try {
        const exist=await airportdata.findOne({name}) 
   if(exist){
    return res.status(400).json({message:"passanger allready exist"})
   }
   else{
    const newpassanger=new airportdata({name,place,date,time,flight,seat})
    await newpassanger.save()
    console.log(newpassanger);
    
    res.status(200).json({message:"data successfully added"})
   }
    } catch (error) {
        console.log(error);
        res.status(500).json({message:"server error"})
    }
})


server.get('/getallpassanger',async(req,res)=>{
    try {
        const resultdata=await airportdata.find()
            res.status(200).json({data:resultdata})
    
    } catch (error) {
        console.log(error);
        res.status(500).json({message:'server error'})
    } 
    
})

server.get('/getmypassenger/:id',async(req,res)=>{
    try {
        const id=req.params.id
        console.log(id);
        const user= await airportdata.findById(id)
        console.log(user);
        res.status(200).json({user})
        
         
    } catch (error) {
        console.log(error);
        res.status(500).json({message:'error getting details'})
         
    }
})


server.put("/editepassager/:id",async(req,res)=>{
const{name,place,date,time,flight,seat}=req.body 
const id=req.params.id
try {
   const edit= await airportdata.findByIdAndUpdate(id,{
    name,place,date,time,flight,seat
   })
    res.status(200).json({message:'data updated'})
   
}
 catch (error) {
    console.log(error);
    res.status(500).json({message:"server error"})
}
 
}
)

server.delete("/deletepassanger/:id",async(req,res)=>{
const id=req.params.id
try {
   const deletedata= await airportdata.findByIdAndDelete(id)
    res.status(200).json({message:'data deleted'})
   
}
 catch (error) {
    console.log(error);
    res.status(500).json({message:"server error"})
}
 
}
)