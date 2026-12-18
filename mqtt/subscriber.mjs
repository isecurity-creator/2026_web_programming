import mqtt from 'mqtt';

const client = mqtt.connect('mqtt://127.0.0.1:1883');

client.on('connect', () => {
    console.log('Connected to MQTT Broker');

    client.subscribe('bingo/number', (err) => {
        if (!err) {
            console.log('Subscribed to bingo/number');
        }
    });
});

client.on('message', (topic, message) => {
    console.log(`Topic: ${topic}`);
    console.log(`Received: ${message.toString()}`);
});

client.on('error', console.error);