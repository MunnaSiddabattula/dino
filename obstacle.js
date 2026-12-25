const r = require("raylib");
const { checkCollisionRecs } = require("./geometry");

const createObstacles = function (worldWidth, groundY) {
  const unit = 16;
  const minGapUnits = 16;
  const maxGapUnits = 18;

  let blocks = [];
  let nextX = worldWidth;

  const randomGap = () => unit * randomInt(minGapUnits, maxGapUnits);

  const randomInt = function (min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  };

  const toRect = function (x, y, width, height) {
    return { x, y, width, height };
  };

  const createCactus = function () {
    const width = unit * randomInt(1, 3);
    const height = unit * randomInt(2, 3);
    return [nextX, groundY - height, width, height, false];
  };

  const createBird = function () {
    const birdWidth = 32;
    const birdHeight = 16;
    const birdBottomOffset = 40;
    const y = groundY - birdBottomOffset - birdHeight;

    return [nextX, y, birdWidth, birdHeight, true];
  };

  const spawn = function () {
    const isBird = Math.random() < 0.3;
    const block = isBird ? createBird() : createCactus();
    blocks.push(block);
    const width = block[2];
    nextX += width + randomGap();
  };

  const moveBlocks = function (distance) {
    nextX -= distance;
    return blocks.map(([x, y, width, height, isBird]) => {
      return [x - distance, y, width, height, isBird];
    });
  };

  const removePassed = function () {
    return blocks.filter(([x, , width]) => x + width > 0);
  };

  const update = function (frameTime) {
    const speed = 300;
    blocks = moveBlocks(speed * frameTime);
    blocks = removePassed();
    if (nextX < worldWidth) {
      spawn();
    }
  };

  const hasCollision = function (dinoRect) {
    return blocks.some((block) => {
      return checkCollisionRecs(dinoRect, toRect(...block));
    });
  };

  const draw = function () {
    blocks.forEach(([x, y, width, height, isBird]) => {
      const color = isBird ? { r: 200, g: 41, b: 50, a: 255 } : r.RED;
      r.DrawRectangle(Math.round(x), y, width, height, color);
    });
  };

  return { update, hasCollision, draw };
};

module.exports = { createObstacles };
