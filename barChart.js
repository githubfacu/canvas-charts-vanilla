document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("canvas-bars");
  const ctx = canvas.getContext("2d");

  /* ========= Utils ========= */

  function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  function drawAxes(margin) {
    ctx.beginPath();
    ctx.moveTo(margin, margin);
    ctx.lineTo(margin, canvas.height - margin);
    ctx.lineTo(canvas.width - margin, canvas.height - margin);
    ctx.strokeStyle = "#000";
    ctx.stroke();
  }

  /* ========= Bars ========= */

  function drawBars(data, options = {}) {
    const {
      margin = 40,
      barWidth = 40,
      gap = 20,
      color = "steelblue",
      labelColor = "#000",
    } = options;

    const chartHeight = canvas.height - margin * 2;
    const maxValue = Math.max(...data.map(d => d.value));

    data.forEach((item, index) => {
      const barHeight = (item.value / maxValue) * chartHeight;

      const x = margin + index * (barWidth + gap);
      const y = canvas.height - margin - barHeight;

      // Barra
      ctx.fillStyle = color;
      ctx.fillRect(x, y, barWidth, barHeight);

      // Valor arriba
      ctx.fillStyle = labelColor;
      ctx.font = "12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(item.value, x + barWidth / 2, y - 5);

      // Label abajo
      ctx.fillText(
        item.label,
        x + barWidth / 2,
        canvas.height - margin + 15
      );
    });
  }

  /* ========= Render ========= */

  function renderBarChart(data) {
    clearCanvas();
    drawAxes(40);
    drawBars(data);
  }

  /* ========= DATA ========= */

  const data = [
    { label: "A", value: 28 },
    { label: "B", value: 50 },
    { label: "C", value: 180 },
    { label: "D", value: 240 },
    { label: "E", value: 16 },
  ];

  renderBarChart(data);
});
