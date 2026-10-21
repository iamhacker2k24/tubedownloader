const express = require("express")
require('dotenv').config();
const fs = require('fs');
const cors = require("cors");
const getInfo = require("./DonloadLogic/Download_algo");
const app = express();
app.use(express.json())
app.use(cors())






app.get("/", (req, res) => {
    res.send("server working perfectly ")
})
app.listen(3000, () => {
    console.log("Server started");

})