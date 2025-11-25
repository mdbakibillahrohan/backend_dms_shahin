
const { secret } = require("../config/constants");

const dao = require("../utils/dao");
const jwt = require("jsonwebtoken");

const loginController = async (req, res) => {
    try {
        const { email, password } = req.body;
        const query = `select * from users where email = '${email}'`;

        const userData = await dao.dataQuery(query);

        if (userData) {
            if (password == userData[0]?.password) {

                const payload = {...userData[0]};
                payload.password = "";
                const token = jwt.sign(payload, secret, {
                    expiresIn: "1h"
                })

                return res.json({
                    message: "Successfully loggedin",
                    token
                })
            }
        }
        return res.json({
            message: "Wrong credentials"
        })

    } catch (error) {
        res.json({
            message: error?.message
        });
    }
}

module.exports = { loginController }