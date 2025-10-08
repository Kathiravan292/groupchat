const express = require("express");
const route = express.Router();
const path = require("path")

route.use("/login",(req,res,next)=>{
res.render(path.join(__dirname,"EJS","home.ejs"),{display:"Login Form"})
})

module.exports=route