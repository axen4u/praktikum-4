const express = require('express');
let mysql = require('mysql2');
const app= express();
const port =3000;
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.get('/',(req,res) => {
    res.send('hello world!');
});

app.listen(port, () => {
    console.log(`server is running on port ${PORT}`);
});

const db = mysql.createConnection({
    host:'localhost',
    user: 'root',
    password:'Admr130305',
    database:'biodata',
    port:'3307'
})

db.connect((err) => {
    if (err) {
        console.error('Error connection to MySQL:' + err.stack);
        return;
    }
    console.log('connection succuessfully!');
});

app.get('/api/mahasiswa', (req,res) => {
    db.query('select * FROM mahasiswa' (err,results) => {
        if(err) {
            console.error('Error executing query:'+ err.stack);
            req.statusCode(500).send('error fetching users');
            return;
        }
        res.json(results);
    })
})

