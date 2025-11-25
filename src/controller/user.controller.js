const { secret } = require("../config/constants");
const dao = require("../utils/dao");
const jwt = require("jsonwebtoken");

const getUser = async (req, res) => {
    try {
        

        const users = await dao.dataQuery('SELECT * FROM `users`');
        res.json(users)
    } catch (error) {
        res.json({ message: error.message });
    }
}

const createUser =  async(req, res) => {
    try{
        const {username,password,full_name,email} = req.body;
        const query = `INSERT INTO users (username, password, email, full_name) VALUES('${username}','${password}','${email}','${full_name}')`;
        await dao.executeQuery(query);
        res.json({
            message: "Successfully created user"
        })
    }catch(error){
        res.json({ message: error.message });
    }
}

module.exports = {getUser, createUser}


