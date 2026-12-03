require("dotenv").config();
const express = require("express");
const app = express();
const port = 3000;
const mongoose = require("mongoose");
app.use(express.urlencoded({ extended: true }));
const Mydata = require("./models/mydataSchema");
app.set("view engine", "ejs");

app.get("/", (req, res) => {

// result ==>array of objects

  Mydata.find()
    .then((result) => {
      res.render("home", { mytitle: "Home Page", arr: result });
      
    })
    .catch((err) => {console.log(err);});

  
});

app.get("/index.html", (req, res) => {
  res.send("<h1> The Data has been successfully sent.</h1>");
});

mongoose
  .connect(process.env.Mongo_URI)
  .then(() => {
    app.listen(port, () => {
      console.log(`http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });

app.post("/", (req, res) => {
  console.log(req.body);

  const mydata = new Mydata(req.body);

  mydata
    .save()
    .then(() => {
      res.redirect("/index.html");
    })
    .catch((err) => {
      console.log(err);
    });
});
