require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { createProxyMiddleware } = require("http-proxy-middleware");
const {
  initRabbit,
  sendToUserService,
  consumeFromUserService,
} = require("./src/rabbit");

const app = express();
app.use(cors());

app.use(
  "/api/users",
  createProxyMiddleware({
    target: process.env.USER_SERVICE_API_URL,
    changeOrigin: true,
  })
);

app.use(
  "/api/books",
  createProxyMiddleware({
    target: process.env.BUSINESS_SERVICE_API_URL,
    changeOrigin: true,
  })
);

app.post("/api/notify-user", express.json(), (req, res) => {
  try {
    sendToUserService({
      type: "GATEWAY_EVENT",
      payload: req.body,
    });
  } catch (e) {
    console.log("Rabbit unavailable, event skipped");
  }

  res.json({ status: "sent" });
});

app.listen(process.env.API_PORT, () => {
  console.log("API Gateway running on port", process.env.API_PORT);
});

initRabbit()
  .then(() => {
    consumeFromUserService();
    console.log("RabbitMQ connected");
  })
  .catch(() => {
    console.log("RabbitMQ not ready, gateway running without it");
  });
