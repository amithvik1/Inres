// Pages where Inres is active. Loaded before inject.js and content.js (see manifest.json).
// Home, /reel(s)/, /p/ and /<user>/reel|p/ — not profile grids, stories, DMs or explore.
function reIsReelsPath(path) {
  return /^\/($|reels?(\/|$)|p\/|[^/]+\/(reel|p)\/)/i.test(path);
}
