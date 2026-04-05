const express=require("express");
const users = require("../userList");
const userRouter=express.Router();

userRouter.get("/basma",(req,res)=>{
    res.send("hello basma");
})


userRouter.get("/all",(req,res)=>{
    res.send({userList:users});
})
userRouter.get("/store",(req,res)=>{
    let date=new Date();
    let hours=date.getHours();
    if(hours>8 && hours<18){
        res.render("welcome");
    }
    else
        res.render("close");
})







module.exports=userRouter;

