import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app=express();
const port=3000;
let API_URL="https://v2.jokeapi.dev/joke/";

app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended:true}));

app.get("/", (req,res)=>{
    res.render("index.ejs");
});

app.get("/submit", async (req,res)=>{
    try{
    const randomJoke= await axios.get(API_URL+"Programming?safe-mode&type=twopart");
    const setup = randomJoke.data.setup;
    const punch= randomJoke.data.delivery;
    console.log(setup + " "+ punch);
    res.render("index.ejs", {setup: setup ,punch: punch});
    }
    catch(error){
     console.error("Failed to make request:", error.message);
    res.render("index.ejs", {
      error: error.message,
    });
    }
});

app.listen(port, ()=>{
    console.log("server running on port 3000!");
});