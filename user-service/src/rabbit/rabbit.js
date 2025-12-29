
const amqp = require('amqplib');

let channel;

async function initRabbit() {
  const conn = await amqp.connect(`amqp://guest:guest@${process.env.RABBITMQ_HOST || 'app-queue-message'}`);
  channel = await conn.createChannel();
  await channel.assertQueue('user_events');
}

function sendToBusinessService(message) {
  channel.sendToQueue('user_events', Buffer.from(JSON.stringify(message)));
}

module.exports = { initRabbit, sendToBusinessService };
