const express = require("express");
const app = express();
const port = 8000;

app.get("/", (req, res) =>{
    res.send("Home Page");
})

app.get("/contact", (req, res) =>{
    res.send("Contact Page");
})
 
app.get("/about", (req, res) =>{
    res.send("About Page");
})


// READ DATA 
app.get()

// CREAT DATA 
app.post()

// UPDATE DATA 
app.put()

// DELETE DATA 
app.delete()

app.listen(port, ()=>{
    console.log(`app is running at : http://localhost:${port}`);
})