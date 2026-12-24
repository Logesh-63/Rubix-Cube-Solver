const { getInitialState } = require('./cube/CubeState');
const { SolveTracker } = require('./cube/Solver');

const tracker = new SolveTracker(getInitialState());
// Scramble with 3 moves
tracker.apply("R U F");

console.log(JSON.stringify(tracker.state, null, 2));
