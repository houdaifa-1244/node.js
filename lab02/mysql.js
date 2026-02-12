const express = require("express")
const app = express()
const port = 8000
const mysql = require('mysql')

app.use(express.json())

// set connection mysql
const connection = mysql.createConnection({
    host : 'localhost',
    user : 'root',
    password : '',
    database : 'mydb_node'
})

// check database connection
connection.connect(err =>{
    if(err){
        console.log(`Database connection error :`, err);
        
    }else{
        console.log(`Database connection is done successfully ! `);
    }
})

app.get('/:studentId',(req, res) =>{
    const {studentId} = req.params;
    const sql = "INSERT INTO student (name, note) VALUES ('yassin', '15')"
    connection.query(sql, (err, result) =>{
        if(err){
            console.log(`Sql query error : `, err);

        }else{
            res.json(result);
            
        }
        
    })
})



const sql = "INSERT INTO student (name, note) VALUES ('yassin', '15')"
connection.query(sql, (err) =>{
    if(err){
        console.log(`sql query error`, err);
    }else{
        console.log('new date inserted successfully ! ');
        
    }
})



app.listen(port, () =>{
    console.log(`app is running at : http://localhost:${port}`)
})