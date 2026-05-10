const express = require("express");
let app = express();
app.use(express.json());
const Usermodel = require("./moogose");
// app.get("/create", async (req, res) => {
//   let userdata = await Usermodel.create({
//     name: "keshav",
//     email: "keshav3302@gmail.com",
//     password: "112345678",
//   });
//   res.send(userdata);
// });
// app.get("/read", async (req, res) => {
//   let userdata = await Usermodel.find({ name: "keshav" });
//   res.send(userdata);
// });

// app.get("/edit", async (req, res) => {
//   let userdata = await Usermodel.findOneAndUpdate(
//     { name: "keshav" },
//     { email: "rohit@gmail.com" },
//     { new: true },
//   );
//   res.send(userdata);
// });
// app.get("/delete", async (req, res) => {
//   let userdata = Usermodel.findOneAndDelete({ name: "keshav" });
//   res.send(userdata);
// });
app.get("/", (req, res) => {
  res.send("aucghh");
});
app.get("/read", async (req, res) => {
  let data = await Usermodel.find();
  res.send({
    message: "ok",
    users: data,
  });
});
app.post("/create", async (req, res) => {
  let { name, email, password } = req.body;
  // console.log(name);
  if (!name || !email || !password) {
    res.json({
      message: "error",
    });
  }
  let users = await Usermodel.create({
    name,
    email,
    password,
  });
  console.log(users);
  res.json({
    message: "done",
    users,
  });
});

app.put("/update/:id", async (req, res) => {
  let { id } = req.params;
  if (!id) {
    res.json({
      message: "bhag",
    });
  }
  let { name, email, password } = req.body;
  let userdata = await Usermodel.findByIdAndUpdate(
    { _id: id },
    { name, email, password },
    { new: true },
  );
  console.log(userdata);
  res.json({
    message: "done",
    userdata,
  });
});

app.delete("/delete/:id", async (req, res) => {
  let { id } = req.params;

  let user = await Usermodel.findByIdAndDelete({ _id: id });
  res.json({
    message: "deleted",
    user,
  });
});
app.listen(3001);
