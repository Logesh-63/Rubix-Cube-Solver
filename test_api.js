const http = require('http');
const { getInitialState } = require('./cube/CubeState');
const { SolveTracker } = require('./cube/Solver');

// Scramble a cube
const tracker = new SolveTracker(getInitialState());
tracker.apply("R U2 F' L B2 D' R2 F' U B D2 L' F R B'");
const scrambledState = tracker.state;

const postData = JSON.stringify({
  cubeState: null
});

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/solve',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

const req = http.request(options, (res) => {
  console.log(`STATUS: ${res.statusCode}`);
  res.setEncoding('utf8');
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    const response = JSON.parse(data);
    console.log('Success:', response.success);
    if (response.success) {
      console.log('Solution length:', response.solution.length);
      console.log('Solution:', response.solution.join(' '));
    } else {
      console.log('Error Message:', response.message);
    }
  });
});

req.on('error', (e) => {
  console.error(`problem with request: ${e.message}`);
});

req.write(postData);
req.end();
