const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv:")
  .then(() => console.log("DB Connected"));

app.use("/api/topics", require("./routes/topicRoutes"));

app.listen(5000, () => console.log("Server running"));