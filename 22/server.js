require("dotenv").config();
let express = require("express");
const connectDb = require("./config/Db");
const productroute = require("./routes/products.routes");
const authRoute = require("./routes/user.routes");
const cookieparser = require("cookie-parser");
const upload = require("./config/Multer");
const sendtoImagekit = require("./services/storage.service");
const uploadimageconstroller = require("./contollers/Image.constroller");

let app = express();

connectDb();
let port = process.env.PORT || 4000;
app.use(express.json());
app.use(cookieparser());
app.use("/auth", authRoute);
app.use("/product", productroute);

app.post("/postimage", upload.single("image"), uploadimageconstroller);

app.listen(port, () => {
  console.log("server is running on port", port);
});
