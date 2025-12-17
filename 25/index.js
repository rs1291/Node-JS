var mysql = require("mysql");

var connection = mysql.createConnection({

    host: "localhost",

    user: "root",

    password: "1234",

    database: "StudentDB"

});

connection.connect((err) => {

    if (err) throw err

    console.log("connected");

    var sql = "DROP TABLE Student";

    connection.query(sql, function (err, result) {

        if (err) throw err;

        console.log("Table Dropped");

    });

});