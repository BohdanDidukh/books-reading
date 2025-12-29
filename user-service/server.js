require("dotenv").config();
const express = require("express");
const { users } = require("./src/models/User");
const { initRabbit, sendToBusinessService } = require("./src/rabbit/rabbit");

const app = express();
app.use(express.json());

app.post("/api/users/register", (req, res) => {
  const user = {
    id: Date.now().toString(),
    email: req.body.email,
    name: req.body.name,
    password: req.body.password,
  };
  users.push(user);
  res.json(user);
});

app.post("/api/users/login", (req, res) => {
  const user = users.find(
    (u) => u.email === req.body.email && u.password === req.body.password
  );
  if (!user) return res.status(401).json({ error: "Invalid credentialsিৱ" });
  res.json(user);
});

app.put("/api/users/:id", (req, res) => {
  const user = users.find((u) => u.id === req.params.id);
  if (!user) return res.sendStatus(404);
  user.name = req.body.name ?? user.name;
  res.json(user);
});

app.delete("/api/users/:id", async (req, res) => {
  const index = users.findIndex((u) => u.id === req.params.id);
  if (index === -1) return res.sendStatus(404);
  const [deletedUser] = users.splice(index, 1);
  sendToBusinessService({
    type: "USER_DELETED",
    userId: deletedUser.id,
  });
  res.json({ status: "User deleted" });
});

initRabbit()
  .then(() => console.log("RabbitMQ connected"))
  .catch(() => console.log("RabbitMQ not ready"));

app.listen(8800, () => console.log("User service running on port 8800"));
