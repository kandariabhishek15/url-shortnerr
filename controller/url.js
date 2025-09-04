import { Url } from "../Models/Url.js"
import shortid from "shortid"

export const shortUrl = async (req, res) => {

    const longUrl = req.body.longUrl;
    const shortCode = shortid.generate();

    const shortUrl = `http://url-shortnerr.onrender.com/${shortCode}`

    const newUrl = new Url({ shortCode, longUrl })

    await newUrl.save();

    console.log("shorturl saved = ", newUrl)

    res.render('index.ejs', { shortUrl })

}

export const getOriginalUrl = async (req, res) => {
    const shortCode = req.params.shortCode

    const originalUrl = await Url.findOne({ shortCode })

    if(originalUrl){
        res.redirect(originalUrl.longUrl)
    }else{
        res.json({message:"invalid" })

    }

}