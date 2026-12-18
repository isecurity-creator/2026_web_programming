import { Aedes } from 'aedes';
import { createServer } from 'node:net';

const port = 1883;

const aedes = await Aedes.createBroker();
const server = createServer(aedes.handle);

server.listen(port, '127.0.0.1', () => {
    console.log(`MQTT Broker started on port ${port}`);
});

server.on('error', (err) => {
    console.error(err);
});