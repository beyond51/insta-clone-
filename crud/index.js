const express = require("express");
const cors = require("cors");
let app = express();
app.use(express.json());
let Usermodel = require("./auch/db");
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.post("/register", async (req, res) => {
  try {
    let { name, email, password, mobile } = req.body;

    if (!name || !email || !password || !mobile) {
      return res.json({
        message: "ALL  field are required",
      });
    }
    let users = await Usermodel.create({
      name,
      email,
      password,
      mobile,
    });
    return res.json({
      message: "hogaya",
      users,
    });
  } catch (error) {
    console.log(error);
    res.json({
      message: "internal server error",
    });
  }
});
app.get("/users", async (req, res) => {
  let users = Usermodel.find();
  return res.json({
    message: "ok",
    users,
  });
});

app.listen(3000);
