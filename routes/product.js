const express=require("express");
const productRouter=express.Router();

productRouter.get("/watch",(req,res)=>{
    res.send("hello iam watch");
})









module.exports=productRouter;

