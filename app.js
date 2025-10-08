const express = require("express");
const app = express();
const bodyParser = require("body-parser")
const path = require("path")
const ejs = require("ejs")


const user = require("./userrouter")
const admin = require("./adminroute")

app.use(express.static(path.join(__dirname,"public")))

app.use (bodyParser.urlencoded({extended:false}))

app.use(user)
app.use(admin)


app.set("views engine","ejs")
app.set("views","EJS")

app.listen(2000,()=>{
  console.log("Express is Running At http://localhost:2000/login");
  
})