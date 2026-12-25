// Pixel art drawn with code: evening school gate with long shadows.
// Step 2 replaces this with the 2.5D classroom.
const Art = (() => {
  const ctx = document.getElementById("stage").getContext("2d");
  const box = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };

  function person(x, y, shirt, skirt) {
    box(x - 4, y - 24, 9, 8, "#e8b088");          // head
    box(x - 4, y - 26, 9, 4, "#2b1b1b");          // hair
    if (skirt) box(x - 5, y - 24, 2, 11, "#2b1b1b");
    box(x - 4, y - 16, 9, 9, shirt);
    box(x, y - 16, 1, 6, "#7a2f5c");              // tie
    if (skirt) box(x - 5, y - 7, 11, 4, "#27305c");
    box(x - 3, y - (skirt ? 3 : 7), 3, skirt ? 3 : 7, "#27305c");
    box(x + 1, y - (skirt ? 3 : 7), 3, skirt ? 3 : 7, "#27305c");
  }

  function shadow(x, y, lean) {
    for (let i = 0; i < 40; i++) box(x - 4 + lean * i / 40, y + i, 9 - Math.floor(i / 10), 1, "rgba(20,10,30,.45)");
  }

  function draw(t) {
    const sky = ["#2a1c4d", "#4a2a63", "#7a3b6d", "#b85a6c", "#e88a63", "#f7b86b"];
    sky.forEach((c, i) => box(0, i * 30, 180, 31, c));
    box(122, 92, 26, 26, "#ffe3a1");
    box(12, 110, 80, 72, "#3b2a55");              // school
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) box(18 + c * 12, 118 + r * 18, 6, 9, "#ffcf7a");
    box(0, 180, 180, 140, "#8a5a63");
    for (let y = 196; y < 320; y += 16) box(0, y, 180, 1, "#7a4d5a");
    const lean = Math.sin(t / 1800) * 6;
    shadow(72, 196, 10 + lean);                   // the shadows reach for each other
    shadow(108, 196, -10 - lean);
    person(72, 196, "#f4f1ea", false);
    person(108, 196 + (Math.sin(t / 600) > .8 ? -1 : 0), "#f4f1ea", true);
  }

  const loop = t => { draw(t); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  return {};
})();
