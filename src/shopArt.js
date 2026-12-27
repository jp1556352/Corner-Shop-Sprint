// Draw directly on a low-resolution grid so sprites stay sharp at any zoom.
window.ShopArt = (() => {
  const ink = "#222739",
    white = "#fff9df",
    red = "#f14939",
    gold = "#ffbc32";
  function brush(canvas) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    function rect(x, y, w, h, color) {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    }
    function box(x, y, w, h, color) {
      rect(x, y, w, h, ink);
      rect(x + 1, y + 1, w - 2, h - 2, color);
    }
    function oval(x, y, w, h, color) {
      for (let i = 0; i < h; i++) {
        const inset = Math.round((w * (1 - Math.sqrt(1 - (((i + 0.5) * 2) / h - 1) ** 2))) / 2);
        rect(x + inset, y + i, w - 2 * inset, 1, color);
      }
    }
    return { rect, box, oval };
  }

  function product(canvas, id) {
    const { rect, box, oval } = brush(canvas);
    oval(4, 29, 40, 5, "#28375428");
    if (id === "drinks") {
      // Lemon soda bottle and a cherry cola can.
      box(11, 2, 10, 5, "#367fd5");
      box(12, 6, 8, 5, "#b3eff9");
      box(10, 10, 12, 3, "#8addef");
      box(8, 12, 16, 20, "#4cb3ed");
      rect(11, 11, 10, 4, "#8addef");
      rect(10, 13, 2, 16, "#dbfcff");
      rect(20, 13, 3, 17, "#3373c1");
      rect(9, 17, 14, 9, "#1d64b2");
      rect(9, 17, 2, 9, "#599cdf");
      oval(12, 18, 8, 7, "#fff685");
      rect(13, 21, 5, 1, gold);
      box(25, 10, 13, 22, "#bfd4de");
      box(23, 12, 17, 18, red);
      rect(25, 13, 2, 16, "#ff9074");
      rect(36, 13, 3, 16, "#b42432");
      rect(27, 11, 6, 1, white);
      for (let i = 0; i < 6; i++) rect(24 + i * 2, 23 - i, 3, 3, white);
      rect(33, 15, 2, 2, white);
    } else if (id === "snacks") {
      box(8, 4, 23, 27, "#ed6521");
      rect(10, 6, 3, 23, "#ffb129");
      rect(27, 5, 3, 25, "#be3922");
      for (const top of [3, 27]) {
        box(6, top, 27, 5, "#ffbc34");
        for (let i = 8; i < 32; i += 3) rect(i, top + 1, 1, 3, "#df611b");
      }
      oval(11, 10, 17, 15, "#fff3b1");
      rect(12, 14, 15, 6, "#d72e20");
      for (let i = 14; i < 26; i += 3) rect(i, 15, 2, 3, white);
      for (const [x, y] of [
        [29, 23],
        [34, 26],
        [24, 27],
      ]) {
        oval(x, y, 11, 6, ink);
        oval(x + 1, y + 1, 9, 4, gold);
        rect(x + 3, y + 1, 5, 1, "#ffef8b");
        rect(x + 2, y + 4, 6, 1, "#e98721");
      }
    } else {
      box(28, 2, 9, 5, "#9364bf");
      box(27, 6, 11, 4, "#e2d2fd");
      box(24, 9, 17, 23, "#a97be7");
      rect(26, 10, 3, 19, "#e5c5ff");
      rect(37, 10, 3, 20, "#8352b7");
      rect(25, 15, 15, 11, white);
      oval(29, 17, 7, 7, "#57c9bb");
      box(6, 13, 20, 18, "#faf8ff");
      rect(7, 26, 18, 4, "#b8c6e5");
      rect(21, 16, 4, 13, "#d4dff8");
      oval(6, 10, 20, 8, ink);
      oval(7, 11, 18, 6, "#fff");
      oval(12, 12, 8, 4, ink);
      rect(14, 14, 4, 1, "#c69473");
      for (let y = 18; y < 30; y += 3) rect(17, y, 1, 2, "#96a1c5");
      box(18, 25, 17, 7, "#f694af");
      rect(20, 26, 13, 2, "#ffd2d7");
    }
    for (const [x, y] of [
      [3, 10],
      [41, 5],
      [43, 20],
    ]) {
      rect(x, y - 2, 1, 5, ink);
      rect(x - 2, y, 5, 1, ink);
    }
  }

  function shop(p, x, y) {
    const { rect, box } = p;
    box(x + 2, y + 4, 28, 24, "#ffcd81");
    box(x + 4, y + 13, 13, 12, "#60bdd0");
    box(x + 18, y + 13, 9, 15, "#3993ab");
    rect(x + 5, y + 15, 11, 2, "#b5eced");
    rect(x + 10, y + 14, 1, 10, ink);
    rect(x + 19, y + 15, 7, 2, "#94daea");
    rect(x + 20, y + 21, 1, 2, white);
    rect(x + 3, y + 24, 14, 2, "#ca7247");
    box(x + 3, y, 26, 6, red);
    rect(x + 4, y + 1, 24, 1, "#ff9981");
    for (let i = 0; i < 7; i++) {
      const left = x + 2 + i * 4;
      rect(left - 1, y + 5, 6, 8, ink);
      rect(left, y + 6, 4, 5, i % 2 ? white : red);
      rect(left, y + 11, 4, 2, i % 2 ? "#f0cb91" : "#aa3631");
    }
    rect(x, y + 28, 32, 2, ink);
  }

  function logo(canvas) {
    shop(brush(canvas), 0, 1);
  }
  function coins(canvas) {
    const { box, rect } = brush(canvas);
    for (const [x, y] of [
      [1, 16],
      [2, 12],
      [1, 8],
      [2, 4],
      [11, 17],
      [10, 13],
    ]) {
      box(x, y, 13, 5, gold);
      rect(x + 2, y + 1, 3, 3, white);
      rect(x + 9, y + 1, 2, 3, "#e48425");
    }
  }
  function street(canvas, event) {
    const p = brush(canvas);
    const { rect, box, oval } = p;
    const rainy = event === "Rainy Day";
    const sky = rainy ? "#b3cedf" : "#a1e0fa";
    canvas.parentElement.style.backgroundColor = sky;
    const cloud = rainy ? "#e4eff8" : "#fffef2";
    for (const [x, y] of [
      [18, 19],
      [98, 6],
      [267, 10],
      [228, 19],
      [65, 31],
    ]) {
      rect(x, y + 5, 28, 4, cloud);
      rect(x + 5, y + 2, 17, 5, cloud);
      rect(x + 9, y, 9, 3, cloud);
    }
    if (rainy) {
      for (let i = 0; i < 48; i++) rect((i * 47) % 320, (i * 13) % 51, 1, 3, "#639dc5");
    } else {
      oval(57, 8, 17, 17, "#ffae35");
      oval(58, 9, 15, 15, "#ffe462");
      for (let i = -1; i <= 1; i++) {
        rect(65 + i * 9, 4 + Math.abs(i) * 3, 1, 3, "#ffb232");
        rect(65 + i * 9, 26 - Math.abs(i) * 3, 1, 3, "#ffb232");
      }
      rect(52, 16, 3, 1, gold);
      rect(76, 16, 3, 1, gold);
    }
    for (let x = 0; x < 320; x += 18) {
      const top = 25 + ((x * 7) % 16);
      rect(x, top, 17, 30, "#76b5cd");
      rect(x + 2, top - 2, 8, 2, "#76b5cd");
      for (let y = top + 3; y < 51; y += 6)
        for (let w = 2; w < 16; w += 5) rect(x + w, y, 3, 3, "#b9e1e7");
    }
    rect(0, 51, 320, 9, "#7bb96a");
    rect(0, 58, 320, 6, "#ecd5a4");
    rect(0, 62, 320, 2, "#bc9269");
    function tree(x, y) {
      box(x - 2, y, 5, 59 - y, "#ae6441");
      for (const [dx, dy, size] of [
        [0, -9, 19],
        [-7, -2, 18],
        [7, -2, 16],
        [1, 1, 18],
      ]) {
        oval(x + dx - (size >> 1), y + dy - 9, size, size, ink);
        oval(x + dx - (size >> 1) + 1, y + dy - 8, size - 2, size - 2, "#309668");
        oval(x + dx - (size >> 1) + 1, y + dy - 8, size - 3, size - 7, "#77c75e");
        rect(x + dx - 4, y + dy - 6, 5, 2, "#c5e975");
      }
    }
    for (const x of [28, 94, 116, 223, 241, 296]) tree(x, 38 + (x % 9));
    // The shop sits on a second storey of brick with a striped street awning.
    box(135, 9, 72, 50, "#c16a49");
    box(132, 6, 78, 5, "#823d35");
    rect(133, 7, 76, 1, "#ffb965");
    for (let i = 0; i < 4; i++) {
      box(141 + i * 16, 13, 12, 11, "#76c2d5");
      rect(143 + i * 16, 14, 7, 2, white);
      rect(146 + i * 16, 14, 1, 9, ink);
    }
    box(132, 25, 78, 34, "#ffce77");
    for (let x of [137, 183]) {
      box(x, 37, 22, 17, "#4896a8");
      for (let y of [43, 49]) {
        rect(x + 1, y, 20, 1, ink);
        for (let i = 0; i < 5; i++)
          rect(x + 2 + i * 4, y - 3, 3, 3, [gold, red, white, "#69c793"][i % 4]);
      }
      rect(x + 10, 38, 2, 15, ink);
      rect(x - 1, 54, 24, 2, "#b7643d");
    }
    box(162, 37, 18, 22, "#306578");
    rect(164, 39, 14, 12, "#65b8c9");
    rect(166, 40, 3, 9, "#c6f8ef");
    rect(176, 50, 2, 2, gold);
    for (let i = 0; i < 13; i++) {
      const x = 132 + i * 6;
      rect(x, 26, 6, 11, ink);
      rect(x, 27, 6, 6, i % 2 ? white : red);
      rect(x, 33, 6, 3, i % 2 ? "#f5d695" : "#bb3031");
      rect(x + 1, 36, 4, 1, ink);
    }
    for (let x of [123, 211]) {
      box(x, 52, 9, 8, "#c76c3b");
      oval(x - 2, 45, 13, 9, ink);
      oval(x - 1, 46, 11, 7, "#57b656");
      rect(x + 1, 47, 4, 2, "#c5e975");
    }
  }
  return { logo, coins, street, product };
})();
