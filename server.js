const express=require("express");
const userRouter = require("./routes/user");
const app=express();



app.set("view engine","ejs");
app.use("/user",require("./routes/user"));
app.use("/user",require("./routes/product"));


//lunching server
app.listen(5000,(err)=>err? 
console.log(err):console.log("server is running"));