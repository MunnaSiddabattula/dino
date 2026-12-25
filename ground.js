const r = require("raylib");

function createGround(worldWidth, worldHeight) {
  const groundHeight = 16;
  const x = 0;
  const y = worldHeight - groundHeight;
  const width = worldWidth;
  const height = groundHeight;

  const draw = function () {
    r.DrawRectangle(x, y, width, height, r.DARKGRAY);
  };
  const getGroundY = function () {
    return y;
  };
  return { draw, getGroundY };
}

module.exports = { createGround };
