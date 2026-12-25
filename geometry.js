const areRangeOverlapping = function (start1, end1, start2, end2) {
  return start1 <= end2 && end1 >= start2;
};

const checkCollisionRecs = function (rec1, rec2) {
  const collidedX = areRangeOverlapping(
    rec1.x,
    rec1.x + rec1.width,
    rec2.x,
    rec2.x + rec2.width,
  );
  const collidedY = areRangeOverlapping(
    rec1.y,
    rec1.y + rec1.height,
    rec2.y,
    rec2.y + rec2.height,
  );

  return collidedX && collidedY;
};

module.exports = { checkCollisionRecs };
