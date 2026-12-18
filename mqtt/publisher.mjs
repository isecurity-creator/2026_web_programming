import mqtt from 'mqtt';

const client = mqtt.connect('mqtt://127.0.0.1:1883');

client.on('connect', () => {
    const number = process.argv[2] ?? '42';

    client.publish('bingo/number', number, (err) => {
        if (err) {
            console.error(err);
        } else {
            console.log(`Published: ${number}`);
        }

        client.end();
    });
});

client.on('error', console.error);