// All art is drawn with code: blocky 2.5D characters and block textures.
const Art = (() => {
  const canvas = document.getElementById("stage");
  const ctx = canvas.getContext("2d");
  let scene = "gate", talking = "";

  const rect = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
  const hash = (a, b) => Math.abs((a * 73856093) ^ (b * 19349663)) % 97;

  // A textured area made of small square pixels.
  function tex(x, y, w, h, colors, s = 4) {
    for (let j = 0; j < h; j += s)
      for (let i = 0; i < w; i += s)
        rect(x + i, y + j, Math.min(s, w - i), Math.min(s, h - j), colors[hash(x + i, y + j) % colors.length]);
  }

  // A block with a front, a lighter top and a darker right side.
  function cube(x, y, w, h, d, front, side, top) {
    for (let i = 1; i <= d; i++) { rect(x + i, y - i, w, 1, top); rect(x + w + i - 1, y - i, 1, h, side); }
    rect(x, y, w, h, front);
  }

  function shadow(x, y, lean) {
    for (let i = 0; i < 44; i++) rect(x - 15 + lean * i / 44, y + i, 32 - (i >> 2), 1, "rgba(20,8,30,.35)");
  }

  const LOOK = {
    boy:     { skin: "#e8ac7c", dark: "#c2875c", hair: "#2a1a14", girl: false },
    Anshika: { skin: "#f2c09a", dark: "#cf9a74", hair: "#4a241c", girl: true }
  };

  function person(x, footY, look, t, isTalking) {
    const bob = isTalking ? Math.abs(Math.sin(t / 130)) * 4 : Math.round(Math.sin(t / 700 + x)) ;
    ctx.save();
    ctx.translate(Math.round(x), Math.round(footY - bob));
    ctx.scale(2, 2);
    const navy = "#2b3a78", navyS = "#1d2856", white = "#f4f1ea", whiteS = "#c9c4bd";
    // legs and shoes
    [-7, 1].forEach(lx => {
      cube(lx, -12, 6, 12, 2, look.girl ? look.skin : navy, look.girl ? look.dark : navyS, navy);
      if (look.girl) rect(lx, -6, 6, 4, white);
      cube(lx, -2, 6, 2, 2, "#141018", "#08060a", "#2c2533");
    });
    cube(-8, -26, 16, 14, 4, white, whiteS, "#ffffff");            // shirt
    if (look.girl) cube(-9, -15, 18, 6, 4, navy, navyS, "#3d4f99"); // skirt
    else rect(-8, -14, 16, 2, "#221a1a");                            // belt
    rect(-1, -26, 3, 10, "#b8325c");                                 // tie
    rect(3, -22, 3, 3, "#f2c14e");                                   // badge
    [-12, 8].forEach(ax => {                                         // arms
      cube(ax, -26, 4, 7, 2, white, whiteS, "#ffffff");
      cube(ax, -19, 4, 7, 1, look.skin, look.dark, look.skin);
    });
    cube(-9, -44, 18, 18, 6, look.skin, look.dark, look.hair);      // head
    cube(-10, -46, 20, 5, 6, look.hair, "#140c0a", "#6b3b2c");      // hair
    rect(-9, -41, 5, 4, look.hair); rect(5, -41, 4, 3, look.hair);
    if (look.girl) { cube(-12, -42, 4, 21, 3, look.hair, "#2a1410", look.hair); rect(8, -42, 3, 19, look.hair); rect(-11, -43, 6, 3, "#ff6f9c"); }
    const blink = (t + x * 9) % 3600 < 130;
    [-6, 3].forEach(ex => {
      rect(ex, -36, 3, blink ? 1 : 4, "#1c1420");
      if (!blink) rect(ex, -36, 1, 1, "#fff");
    });
    rect(-7, -31, 3, 2, "#e98a86"); rect(5, -31, 3, 2, "#e98a86");
    rect(-2, -30, 5, isTalking && Math.sin(t / 90) > 0 ? 3 : 1, "#7a2f3c");
    ctx.restore();
  }

  function tree(x, y) {
    cube(x, y - 34, 10, 34, 4, "#6e4a2c", "#4d321d", "#8a6038");
    const leaves = (lx, ly, w, h) => {
      cube(lx, ly, w, h, 8, "#3f8f45", "#2c6b35", "#62b357");
      tex(lx, ly, w, h, ["#3f8f45", "#47a04c", "#377d3d"], 5);
    };
    leaves(x - 16, y - 62, 42, 28); leaves(x - 8, y - 80, 26, 18);
  }

  function gate(t) {
    ["#3b2a72", "#59368a", "#8a4590", "#c15c80", "#ee8a62", "#ffc06e"].forEach((c, i) => {
      rect(0, i * 34, 270, 34, c);
      if (i) for (let x = 0; x < 270; x += 10) rect(x + (i % 2) * 5, i * 34 - 5, 5, 5, c);
    });
    cube(206, 118, 30, 30, 8, "#fff0a8", "#ffd36a", "#fffbe0");
    [[20, 110, .006], [190, 100, .004]].forEach(([x, y, v]) => {
      const cx = (x + t * v) % 330 - 50;
      cube(cx, y, 44, 10, 5, "#f7e9f2", "#d5bfd6", "#fff");
      cube(cx + 10, y - 9, 20, 9, 5, "#f7e9f2", "#d5bfd6", "#fff");
    });
    cube(46, 130, 168, 104, 12, "#a8493f", "#7a332f", "#c9695a");     // school
    for (let y = 130; y < 234; y += 8)
      for (let x = 46; x < 214; x += 16) { rect(x, y, 16, 1, "#7d352f"); rect(x + ((y / 8) % 2) * 8, y, 1, 8, "#7d352f"); }
    cube(40, 122, 180, 10, 12, "#e7d3b0", "#bda984", "#fff0cf");
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
      if (r === 2 && (c === 2 || c === 3)) continue;
      const x = 56 + c * 26, y = 142 + r * 29;
      rect(x - 2, y - 2, 18, 20, "#f0dfc0"); rect(x, y, 14, 16, "#ffd873"); rect(x + 6, y, 2, 16, "#b98a4a");
    }
    rect(108, 198, 46, 36, "#4a2a22"); rect(130, 198, 2, 36, "#c28b52");
    tex(0, 234, 270, 20, ["#5cab46", "#69bb50", "#4f9a3d"], 5);        // grass blocks
    tex(0, 254, 270, 226, ["#9a8c94", "#8c7e88", "#a89aa0", "#94868e"], 9);
    for (let y = 254; y < 480; y += 27) rect(0, y, 270, 2, "#77687a");
    tree(8, 250); tree(244, 250);
  }

  function desk(x, y) {
    cube(x + 4, y + 10, 5, 22, 3, "#7a4a28", "#553219", "#7a4a28");
    cube(x + 45, y + 10, 5, 22, 3, "#7a4a28", "#553219", "#7a4a28");
    cube(x, y, 54, 10, 12, "#b9783f", "#8a5529", "#dc9c5c");
    cube(x + 10, y - 12, 16, 4, 6, "#4f7fd0", "#34589a", "#7aa6ee");
  }

  function classroom(t) {
    tex(0, 0, 270, 232, ["#e9c98f", "#e3c187", "#efd29a"], 6);
    for (let y = 22; y < 232; y += 22) rect(0, y, 270, 1, "#c9a56c");
    cube(14, 76, 164, 82, 5, "#7a4a28", "#553219", "#a06a3c");          // blackboard
    tex(20, 82, 152, 70, ["#24574a", "#265c4e", "#215044"], 4);
    rect(34, 96, 66, 3, "#e8f2ea"); rect(34, 108, 104, 2, "#a9c9ba"); rect(34, 118, 84, 2, "#a9c9ba");
    cube(196, 72, 58, 96, 6, "#f4efe4", "#c7bfae", "#fff");             // window
    rect(202, 78, 46, 84, "#8fd0f5"); rect(202, 134, 46, 28, "#69bb50");
    rect(224, 78, 3, 84, "#f4efe4"); rect(202, 118, 46, 3, "#f4efe4");
    cube(118, 42, 22, 22, 4, "#fff", "#bbb", "#eee");                   // clock
    rect(128, 47, 2, 8, "#222"); rect(128, 53, 7, 2, "#222");
    for (let row = 0, y = 232; y < 480; y += 14 + row * 3, row++) {      // floor with depth
      const h = 14 + row * 3, w = 30 + row * 8;
      for (let i = -1; i * w < 290; i++) {
        const x = i * w + (row % 2) * (w >> 1);
        rect(x, y, w, h, ["#a96f42", "#b77c4b", "#9e663c"][hash(i + 9, row) % 3]);
        rect(x, y, 1, h, "#7d4e2d");
      }
      rect(0, y, 270, 1, "#7d4e2d");
    }
    for (let i = 0; i < 90; i++) rect(196 - i, 168 + i * 2, 50, 2, "rgba(255,238,170,.10)");
    desk(4, 244); desk(200, 244);
  }

  // A small block font so the logo is real pixel art.
  const FONT = {
    L: "1000010000100001000011111", O: "0111010001100011000101110", V: "1000110001100010101000100",
    E: "1111110000111101000011111", F: "1111110000111101000010000", S: "0111110000011100000111110",
    U: "1000110001100011000101110"
  };
  function word(text, y, s) {
    let x = Math.round((270 - (text.length * 6 - 1) * s) / 2);
    for (const ch of text) {
      if (FONT[ch]) [...FONT[ch]].forEach((bit, i) => {
        if (bit === "1") cube(x + (i % 5) * s, y + Math.floor(i / 5) * s, s, s, 3, "#fff3e0", "#8e2c5c", "#ff9fc2");
      });
      x += 6 * s;
    }
  }

  function draw(t) {
    ctx.imageSmoothingEnabled = false;
    scene === "class" ? classroom(t) : gate(t);
    const feet = scene === "class" ? 278 : 290, lean = Math.sin(t / 1700) * 5;
    shadow(86, feet, 22 + lean); shadow(184, feet, -22 - lean);
    person(86, feet, LOOK.boy, t, talking === "boy");
    person(184, feet, LOOK.Anshika, t, talking === "Anshika");
    if (scene === "gate") { word("LOVE OF", 24, 5); word("SOULS", 60, 7); }
  }

  const loop = t => { draw(t); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  return { set(s, who) { scene = s; talking = who || ""; } };
})();
