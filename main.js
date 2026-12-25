const sketch = require("./sketch");

function run(game) {
  while (sketch.isWindowOpen()) {
    game.update();
    game.draw();
  }
}

function main() {
  const game = sketch.setup();
  run(game);
  sketch.teardown();
}

main();
