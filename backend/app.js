const express = require("express");
const app = express();

let genres = [
  { id: 1, genre: "Horror" },
  { id: 2, genre: "Action" },
  { id: 3, genre: "Comedy" },
];

app.get("/", (req, res) => {
  res.send("Hello user!");
});

app.get("/api/genres/", (req, res) => {});

const PORT = process.env.PORT || 3000;
app.listen(PORT);
