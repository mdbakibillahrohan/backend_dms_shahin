const mysql = require("mysql2/promise.js");


const getConnection = async () => {
    const connection = await mysql.createConnection({
        host: "localhost",
        user: "root",
        database: "lms",
        password: ""
    })
    return connection;
}


module.exports = {getConnection};