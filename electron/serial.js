const { SerialPort } = require('serialport');
const { ReadlineParser } = require('@serialport/parser-readline');

let port = null;
let parser = null;
console.log('SerialPort:', SerialPort);
console.log('List fn:', SerialPort.list);

async function listPorts() {
  const r = await SerialPort.list();
  console.log(r, 'r');

  return r;
}

function connectPort(path, baudRate = 9600) {
  return new Promise((resolve, reject) => {
    port = new SerialPort({ path, baudRate, autoOpen: false });

    port.open((err) => {
      if (err) return reject(err.message);

      parser = port.pipe(new ReadlineParser({ delimiter: '\r\n' }));
      resolve(true);
    });
  });
}

function sendPing() {
  return new Promise((resolve, reject) => {
    if (!port || !port.isOpen) {
      return reject('Port not open');
    }

    parser.once('data', (data) => {
      resolve(data.toString());
    });

    port.write('PING\r\n', (err) => {
      if (err) reject(err.message);
    });
  });
}

function closePort() {
  if (port && port.isOpen) {
    port.close();
  }
}

module.exports = {
  listPorts,
  connectPort,
  sendPing,
  closePort,
};
