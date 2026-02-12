const express = require("express");

const mysql = require("mysql2");

const app = express();
const port = 8000

app.use(express.urlencoded({extended: true}));
app.use(express.static("public"));

// conection mysql
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "hotel_db",
});


// insert resrvation

app.post("/reservation", (req, res) =>{
    const hotel = req.body.hotel;
    const prix = req.body.prix;
    const client = req.body.client;
    const date_arr = req.body["date-arr"];
    const date_depart = req.body["date-depart"];
    const chamber = req.body.chamber;

    const sql = "INSERT INTO reservations (hotel, prix, client, date_arr, date_depart, chamber) VALUES (?, ?, ?, ?, ?, ?)";

    db.query(sql, [hotel, prix, client, date_arr, date_depart, chamber], (err) =>{
        if (err){
            console.log(err);
            (err)
            res.send("error")
        }else{
            res.send("insert ok !")
        }
    });
});

app.listen(port, () =>{
    console.log(`app is running at : http://localhost:${port}`);
    
})
  