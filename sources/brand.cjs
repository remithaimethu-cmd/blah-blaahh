const fs = require("fs"),
  { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    let p = await b.newPage();
    let imgs = await p.evaluate(
      async (data) => {
        let out = {};
        for (let [idx, url] of data.slice(0, 2).entries()) {
          const img = new Image();
          img.src = url;
          await img.decode();
          let c = document.createElement("canvas");
          c.width = 2048;
          c.height = 2048;
          let ctx = c.getContext("2d");
          if (!idx) {
            ctx.clip(
              new Path2D(
                "M126 925Q126 875 179 865Q177 801 219 793L330 760Q399 747 393 818L393 864L546 865L599 878Q630 852 707 857L701 760Q700 690 762 683Q822 675 866 764L891 827L890 866L950 864Q920 677 1040 663L1130 661Q1166 633 1247 642Q1261 533 1418 534Q1592 531 1609 642Q1701 632 1739 661Q1916 626 1919 793L1913 1155Q1950 1304 1859 1335Q1952 1381 1832 1480Q1780 1504 1725 1476Q1690 1498 1619 1480Q1560 1502 1500 1486Q1466 1553 1350 1513Q1283 1548 1239 1490L1180 1486Q1107 1555 1020 1498Q985 1514 894 1506Q838 1503 837 1443L837 1351L755 1350Q680 1349 686 1285L686 1064Q634 1061 634 1110L634 1291Q632 1353 560 1349L445 1342Q190 1428 182 1181L178 1049Q119 1044 126 971Z",
              ),
            );
          }
          ctx.drawImage(img, 0, 0, 2048, 2048);
          if (idx) {
            let a = ctx.getImageData(0, 0, 2048, 2048),
              d = a.data;
            for (let j = 0; j < d.length; j += 4) {
              d[j + 3] = Math.min(255, Math.max(0, (234 - d[j]) * 1.32));
              d[j] = 29;
              d[j + 1] = 102;
              d[j + 2] = 117;
            }
            ctx.putImageData(a, 0, 0);
          }
          function crop(name, x, y, w, h, W, H, plate = false) {
            let dest = document.createElement("canvas");
            dest.width = W;
            dest.height = H;
            let g = dest.getContext("2d");
            g.imageSmoothingQuality = "high";
            if (plate) {
              g.fillStyle = "#faf7f0";
              g.beginPath();
              g.roundRect(0, 0, W, H, W * 0.18);
              g.fill();
            }
            g.drawImage(c, x, y, w, h, 0, 0, W, H);
            out[name] = dest.toDataURL().split(",")[1];
          }
          if (idx) {
            crop("brand", 160, 565, 1720, 931, 688, 372);
            const icon = new Image();
            icon.src =
              "data:image/svg+xml;charset=utf-8," + encodeURIComponent(data[2]);
            await icon.decode();
            ctx.clearRect(0, 0, 2048, 2048);
            ctx.drawImage(icon, 0, 0, 1024, 1024);
            for (let n of [16, 32, 48, 180, 192, 512])
              crop(
                n === 180 ? "apple-touch-icon" : "icon-" + n,
                0,
                0,
                1024,
                1024,
                n,
                n,
              );
          } else crop("flagship", 106, 510, 1840, 1040, 690, 390);
        }
        return out;
      },
      ["flagship", "brand"]
        .map(
          (name) =>
            "data:image/jpeg;base64," +
            fs.readFileSync("sources/" + name + ".jpg").toString("base64"),
        )
        .concat(fs.readFileSync("public/icon.svg", "utf8")),
    );
    for (let [k, v] of Object.entries(imgs))
      fs.writeFileSync("public/" + k + ".png", Buffer.from(v, "base64"));
  } finally {
    await b.close();
  }
})();
