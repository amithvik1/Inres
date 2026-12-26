// run: node test.js
const assert = require("node:assert");
const src = require("node:fs").readFileSync(__dirname + "/pages.js", "utf8");
const match = new Function(`${src}; return reIsReelsPath;`)();

["/", "/reels/", "/reels/abc/", "/reel/abc/", "/p/abc/", "/user/reel/abc/", "/user/p/abc/"].forEach((p) =>
  assert(match(p), p)
);
["/user/", "/user/reels/", "/reelfan/", "/stories/user/1/", "/direct/t/1/", "/explore/"].forEach((p) =>
  assert(!match(p), p)
);
console.log("ok");
