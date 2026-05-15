const express = require('express');

const cors = require('cors');
const mysql = require('mysql2');

const app = express();

app.use(cors());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'card'
})

db.connect();

app.get('/', (req, res) => {
    const sql = "SELECT * FROM student";
    db.query(sql, (err, data) => {
        if (err) {
            console.log("The error is:", err);
            return res.json(err);
        }
        return res.json(data);
    })
})


app.listen(8081, () => {
    console.log("listening");
})

