require("dotenv").config();
const express = require("express");

const { books } = require("./src/models/Book");
const seedBooks = require("./src/seed/books");

const { initRabbit, consumeFromUserService } = require("./src/rabbit/rabbit");

const app = express();
app.use(express.json());

if (books.length === 0) {
  seedBooks.forEach((b, i) => {
    books.push({
      id: Date.now().toString() + i,
      title: b.title,
      author: b.author,
      genre: b.genre,
      language: b.language,
      country: b.country,
      userId: null,
      deleted: false,
    });
  });

  console.log("📚 Default books seeded");
}

app.get("/api/books", (req, res) => {
  const { title, author, genre, language, country } = req.query;

  let result = books.filter((b) => !b.deleted);

  if (title)
    result = result.filter((b) =>
      b.title.toLowerCase().includes(title.toLowerCase())
    );

  if (author)
    result = result.filter((b) =>
      b.author?.toLowerCase().includes(author.toLowerCase())
    );

  if (genre)
    result = result.filter((b) =>
      b.genre?.toLowerCase().includes(genre.toLowerCase())
    );

  if (language)
    result = result.filter((b) =>
      b.language?.toLowerCase().includes(language.toLowerCase())
    );

  if (country)
    result = result.filter((b) =>
      b.country?.toLowerCase().includes(country.toLowerCase())
    );

  res.json(result);
});

app.get("/api/books/user/:userId", (req, res) => {
  const result = books.filter(
    (b) => b.userId === req.params.userId && !b.deleted
  );

  res.json(result);
});

app.post("/api/books", (req, res) => {
  const book = {
    id: Date.now().toString(),
    title: req.body.title,
    author: req.body.author,
    genre: req.body.genre,
    language: req.body.language,
    country: req.body.country,
    userId: req.body.userId,
    deleted: false,
  };

  books.push(book);
  res.json(book);
});

initRabbit()
  .then(() => {
    consumeFromUserService((msg) => {
      if (msg.type === "USER_DELETED") {
        books.forEach((book) => {
          if (book.userId === msg.userId) {
            book.deleted = true;
          }
        });

        console.log(`🗑️ Books of user ${msg.userId} marked as deleted`);
      }
    });

    console.log("🐇 RabbitMQ connected (business-service)");
  })
  .catch(() => {
    console.log("⚠️ RabbitMQ not ready, business-service running without it");
  });

app.listen(8801, () => {
  console.log("🚀 Business service running on port 8801");
});
