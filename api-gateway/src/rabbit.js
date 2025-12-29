
const amqp = require('amqplib');
let channel;

async function initRabbit() {
  const connection = await amqp.connect({
    hostname: process.env.RABBITMQ_HOST,
    username: process.env.RABBITMQ_USERNAME,
    password: process.env.RABBITMQ_PASSWORD,
    vhost: process.env.RABBITMQ_VHOST
  });

  channel = await connection.createChannel();
  await channel.assertQueue('gateway_events');
  await channel.assertQueue('user_events');

  console.log('RabbitMQ connected (api-gateway)');
}

function sendToUserService(message) {
  channel.sendToQueue('user_events', Buffer.from(JSON.stringify(message)));
}

function consumeFromUserService() {
  channel.consume('gateway_events', msg => {
    console.log('Message from user-service:', msg.content.toString());
    channel.ack(msg);
  });
}

module.exports = { initRabbit, sendToUserService, consumeFromUserService };
