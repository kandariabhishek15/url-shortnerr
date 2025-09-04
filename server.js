import express from "express";
import mongoose from "mongoose";
import { shortUrl, getOriginalUrl } from "./controller/url.js";

mongoose.connect("mongodb+srv://kandariabhishek3_db_user:kchYnYR4cGFruSCV@cluster0.hvabkzr.mongodb.net/",{
    dbName:"URL_Shortner"
}).then(()=>console.log("mongoodb is connected...")).catch((err)=>console.log(err))

const app = express();

app.use(express.urlencoded({extended:true}))

app.get('/',(req,res)=>{
    res.render("index.ejs", {shortUrl:null})
})

app.post('/short',shortUrl)

app.get("/:shortCode", getOriginalUrl)
const port = 1000;
app.listen(port,()=>console.log(`port is runing on port ${port}`))