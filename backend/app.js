const express = require("express");
const app = express();
const Joi = require("joi");
const courses = require("./routes/genres");

app.use(express.json());
app.use("/api/genres", genres);

let genres = [
  { id: 1, genre: "Horror" },
  { id: 2, genre: "Action" },
  { id: 3, genre: "Comedy" },
];

function validateGenre(genreObj) {
  const schema = Joi.object({
    genre: Joi.string().min(3).required(),
  });

  return schema.validate(genreObj);
}

app.get("/", (req, res) => {
  res.status(200).send("Hello user!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT);
