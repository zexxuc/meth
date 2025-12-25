const canvas = document.getElementById("graph");
const ctx = canvas.getContext("2d");

function calculate() {
    const P = parseFloat(document.getElementById("startMoney").value);
    const r = parseFloat(document.getElementById("percent").value) / 100;
    const t = parseInt(document.getElementById("months").value);

    const S = P * Math.pow(1 + r, t);

    document.getElementById("result").innerText =
        `Итоговая сумма: ${S.toFixed(2)} ₽`;

    drawGraph(P, r, t);
}

function drawGraph(P, r, t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const centerX = 40;
    const centerY = canvas.height / 2;
    const graphWidth = canvas.width - 60;
    const graphHeight = canvas.height / 2 - 20;

    // === ОСИ ===
    ctx.strokeStyle = "black";
    ctx.beginPath();
    // Y
    ctx.moveTo(centerX, 10);
    ctx.lineTo(centerX, canvas.height - 10);
    // X
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(canvas.width - 10, centerY);
    ctx.stroke();

    // === ПОИСК МАКСИМАЛЬНОГО ОТКЛОНЕНИЯ ===
    let maxAbs = 0;
    let values = [];

    for (let m = 0; m <= t; m++) {
        let value = P * Math.pow(1 + r, m) - P; // изменение (может быть -)
        values.push(value);
        maxAbs = Math.max(maxAbs, Math.abs(value));
    }

    if (maxAbs === 0) maxAbs = 1;

    // === ГРАФИК ===
    ctx.beginPath();
    ctx.strokeStyle = "blue";

    values.forEach((value, i) => {
        let x = centerX + (i / t) * graphWidth;
        let y = centerY - (value / maxAbs) * graphHeight;

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();

    // === ПОДПИСИ ===
    ctx.fillStyle = "black";
    ctx.fillText("0", centerX - 15, centerY + 5);
    ctx.fillText("+", centerX - 15, centerY - graphHeight);
    ctx.fillText("-", centerX - 15, centerY + graphHeight);
}
