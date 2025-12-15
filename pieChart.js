const data = [
    { label: 'A', value: 44 },
    { label: 'B', value: 8 },
    { label: 'C', value: 9 },
    { label: 'D', value: 15 },
    { label: 'E', value: 24 },
];

const canvas = document.getElementById('canvas-pie');
const ctx = canvas.getContext('2d');

const CENTER = { x: 250, y: 250 };
const RADIUS = 100;
const FULL_CIRCLE = Math.PI * 2;

function drawSlice(ctx, center, radius, startAngle, endAngle, color) {
  ctx.beginPath();
  ctx.moveTo(center.x, center.y);
  ctx.arc(center.x, center.y, radius, startAngle, endAngle);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawPieChart(ctx, data) {
  let currentAngle = 0;

  data.forEach((slice, index) => {
    const sliceAngle = (slice.value / 100) * FULL_CIRCLE;

    drawSlice(
      ctx,
      CENTER,
      RADIUS,
      currentAngle,
      currentAngle + sliceAngle,
      getColor(index)
    );

    currentAngle += sliceAngle;
  });
}

function getColor(index) {
  const colors = ['#e63946', '#457b9d', '#2a9d8f', '#f4a261', '#e9c46a'];
  return colors[index % colors.length];
}

drawPieChart(ctx, data);
