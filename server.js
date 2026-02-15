import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("running on port");
});
app.listen(3000);
