require("dotenv").config();
const express = require("express");
const app = express();
const port = 3000;
const mongoose = require("mongoose");

app.get("/", (req, res) => {
  res.sendFile("./views/home.html", { root: __dirname });
});



mongoose.connect(process.env.Mongo_URI)
  .then(() => {
    app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});
  })
  .catch((err) => {console.log(err)});
