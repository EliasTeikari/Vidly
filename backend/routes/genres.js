const express = require("express");
const router = express.Router();

function validateGenre(genreObj) {
  const schema = Joi.object({
    genre: Joi.string().min(3).required(),
  });

  return schema.validate(genreObj);
}

app.get("/", (req, res) => {
  const { error } = validateGenre(req.body);
  if (error) {
    return res.status(400).send(error.details[0].message);
  }

  // endpoint: get all genres
  res.status(200).send(genres);
});

app.post("/", (req, res) => {
  const { error } = validateGenre(req.body);
  if (error) {
    return res.status(400).send(error.details[0].message);
  }

  const genre = {
    id: genres.length + 1,
    genre: req.body.genre,
  };

  genres.push(genre);
  res.status(201).send(genre);
});

app.put("/:id", (req, res) => {
  const genre = genres.find((genre) => genre.id === parseInt(req.params.id));
  if (!genre) return res.status(404).send("Genre not found.");

  genre.genre = req.body.genre;
  res.send(genre);
});

app.delete("/:id", (req, res) => {
  const genre = genres.find((genre) => genre.id === parseInt(req.params.id));
  if (!genre) {
    return res.status(404).send("Genre not found.");
  }

  const index = genres.indexOf(genre);
  genres.splice(index, 1);

  res.send(genre);
});

module.exports = genres;
