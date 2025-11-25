const routes = require('./routes');

const cors = require("cors");

const express = require("express");
const app = express();

app.use(cors({
    origin: "*"
}))

app.use(express.json())
app.get("/", (req, res)=>{
    res.send("Server is running")
})

app.use(routes)

app.listen(3000, ()=>{
    console.log("Server is running at http://localhost:3000");
})