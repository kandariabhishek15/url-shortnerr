import mongoose from "mongoose";


const urlschmea = new mongoose.Schema({
    shortCode:String,
    longUrl:String
})

export const Url = mongoose.model("shortUrl", urlschmea)