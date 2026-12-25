const r = require("raylib");

const createDino = function (groundY) {
  const dinoX = 80;
  const dinoWidth = 32;
  const standingHeight = 48;
  const crouchingHeight = 32;
  const jumpSpeed = 600;
  const gravity = 1800;
  let dinoBottomY = groundY;
  let velocityY = 0;
  let isOnGround = true;
  let isCrouching = false;

  const setCrouch = function (isDownHeld) {
    isCrouching = isDownHeld && isOnGround;
  };

  const jump = function () {
    if (!isOnGround || isCrouching) {
      return;
    }
    velocityY = jumpSpeed;
    isOnGround = false;
  };

  const update = function (frameTime) {
    if (isOnGround) {
      return;
    }
    velocityY -= gravity * frameTime;
    dinoBottomY -= velocityY * frameTime;

    if (dinoBottomY < groundY) {
      return;
    }
    dinoBottomY = groundY;
    velocityY = 0;
    isOnGround = true;
  };

  const getRect = function () {
    const height = isCrouching ? crouchingHeight : standingHeight;
    return { x: dinoX, y: dinoBottomY - height, width: dinoWidth, height };
  };

  const draw = function () {
    const rect = getRect();
    r.DrawRectangle(
      rect.x,
      Math.round(rect.y),
      rect.width,
      rect.height,
      r.DARKGREEN,
    );
  };

  return { setCrouch, jump, update, getRect, draw };
};

module.exports = { createDino };
