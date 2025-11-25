//DAO = Data Access 

const dbConfig = require("../config/dbconfig");

const executeQuery = async(query)=>{
    const connection = await dbConfig.getConnection();
    await connection.query(query);
}

const dataQuery = async(query)=>{
    const connection = await dbConfig.getConnection();

    const [results] = await connection.query(query);
    return results;
}

module.exports = {executeQuery, dataQuery}
