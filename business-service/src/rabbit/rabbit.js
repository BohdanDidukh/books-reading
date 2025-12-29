const amqp = require('amqplib');
let channel;

async function initRabbit() {
  const conn = await amqp.connect(`amqp://guest:guest@${process.env.RABBITMQ_HOST || 'app-queue-message'}`);
  channel = await conn.createChannel();
  await channel.assertQueue('user_events');
}

function consumeFromUserService(handler) {
  channel.consume('user_events', (msg) => {
    const data = JSON.parse(msg.content.toString());
    handler(data);
    channel.ack(msg);
  });
}

module.exports = { initRabbit, consumeFromUserService };
