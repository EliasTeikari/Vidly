const express = require("express");
const app = express();
app.use(express.json());

let genres = [
  { id: 1, genre: "Horror" },
  { id: 2, genre: "Action" },
  { id: 3, genre: "Comedy" },
];

app.get("/", (req, res) => {
  res.send("Hello user!");
});

app.get("/api/genres", (req, res) => {
  // endpoint: get all genres
  res.send(genres);
});

app.post("/api/genres", (req, res) => {
  const genre = {
    id: genres.length + 1,
    genre: req.body.genre,
  };

  genres.push(genre);
  res.status(201).send(genre);
});

app.put("/api/genres", (req, res) => {
  const genre = genres.find((genre) => genre.id === req.params.id);

  genres.genre = req.body.genre;
  res.send(genre);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT);
