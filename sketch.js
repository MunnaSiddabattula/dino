const r = require("raylib");
const { createDino } = require("./dino");
const { createGround } = require("./ground");
const { createObstacles } = require("./obstacle");

const createGame = function (worldWidth, worldHeight) {
  const ground = createGround(worldWidth, worldHeight);
  const dino = createDino(ground.getGroundY());
  const obstacles = createObstacles(worldWidth, ground.getGroundY());

  let isGameOver = false;

  const handleJumpControls = function () {
    return (
      r.IsKeyPressed(r.KEY_SPACE) ||
      r.IsKeyPressed(r.KEY_UP) ||
      r.IsKeyPressed(r.KEY_W)
    );
  };

  const update = function () {
    if (isGameOver) {
      return;
    }
    if (obstacles.hasCollision(dino.getRect())) {
      isGameOver = true;
    }
    if (handleJumpControls()) {
      dino.jump();
    }
    const frameTime = r.GetFrameTime();

    dino.setCrouch(r.IsKeyDown(r.KEY_DOWN));
    dino.update(frameTime);
    obstacles.update(frameTime);
  };

  const drawGameOver = function () {
    if (isGameOver) {
      r.DrawText("GAME OVER", 314, 80, 32, r.WHITE);
    }
  };

  const draw = function () {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);

    ground.draw();
    obstacles.draw();
    dino.draw();
    drawGameOver();

    r.EndDrawing();
  };

  return { update, draw };
};

const setup = function () {
  const worldWidth = 800;
  const worldHeight = 200;
  const FPS = 60;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(worldWidth, worldHeight, "The Long Run");
  r.SetTargetFPS(FPS);

  return createGame(worldWidth, worldHeight);
};

const isWindowOpen = function () {
  return !r.WindowShouldClose();
};

const teardown = function () {
  r.CloseWindow();
};

module.exports = { isWindowOpen, setup, teardown };
