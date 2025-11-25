
const express = require("express");
const fs = require("fs");
const { getUser, createUser } = require("./controller/user.controller");
const { loginController } = require("./controller/auth.controller");
const { authMiddleware } = require("./middlewares/auth.middleware");


const routes = express.Router();

routes.get("/api/users", authMiddleware,  getUser);

routes.post("/api/user", authMiddleware,  createUser);

routes.post("/api/login", loginController)

module.exports = routes;
