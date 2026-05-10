const express = require("express");
let app = express();
let UserModel = require("./schema/db");
let path = require("path");
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.render("index");
});

app.get("/read", async (req, res) => {
  let alluser = await UserModel.find();
  res.render("read", { users: alluser });
});
app.post("/create", async (req, res) => {
  let { name, email, password } = req.body;

  if ((!name, !email, !password)) {
    res.json({
      message: "all field are reqiured",
    });
  }
  let createUser = await UserModel.create({
    name,
    email,
    password,
  });
  res.redirect("/read");
});

app.get("/delete/:id", async (req, res) => {
  let deleteOne = await UserModel.findOneAndDelete({ _id: req.params.id });
  res.redirect("/read");
});

app.get("/edit/:id", async (req, res) => {
  let user = await UserModel.findOne({ _id: req.params.id });
  console.log(user);
  res.render("edit", { user });
});
app.post("/update", async (req, res) => {
  let { name, email, password, _id } = req.body;
  let userupdate = await UserModel.findOneAndUpdate(
    { id: _id },
    { name, email, password },
    { new: true },
  );
  res.redirect("/read");
});


app.listen(3000);
