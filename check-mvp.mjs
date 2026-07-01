import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync("src/App.tsx", "utf8");
const styles = readFileSync("src/styles.css", "utf8");
const manifest = readFileSync("public/manifest.webmanifest", "utf8");

assert.match(app, /字母变身局/, "app should render the product name");
assert.match(app, /English Mode/, "app should expose English Mode");
assert.match(app, /拼音模式/, "app should expose pinyin mode");
assert.match(app, /IdentityGame/, "identity game should exist");
assert.match(app, /PinyinTrain/, "pinyin train should exist");
assert.match(app, /ToneCoaster/, "tone coaster should exist");
assert.match(app, /ParentReport/, "parent report should exist");
assert.match(app, /localStorage/, "local progress should persist across refreshes");
assert.match(app, /indexedDB/, "offline progress should use IndexedDB");
assert.match(app, /MediaRecorder/, "recording fallback should be implemented");
assert.match(app, /AudioContext/, "sound effects should use Web Audio");
assert.match(app, /playSoundEffect/, "sound effects should be wired into interactions");
assert.match(app, /pickNaturalVoice/, "speech should prefer natural system voices when available");
assert.match(app, /gameplay-steps/, "game screens should explain the play steps");
assert.match(app, /mode-helper/, "game screens should explain the current sound world");
assert.match(app, /APP_VERSION/, "app should expose a visible version for iPad cache checks");
assert.match(app, /updateServiceWorker\(true\)/, "PWA should force-refresh when a new service worker is waiting");
assert.match(app, /setView\("onboarding"\)/, "reset onboarding should immediately navigate to onboarding");
assert.doesNotMatch(app, /听一听，这是/, "old unclear identity prompt should not be used");
assert.match(styles, /#6CC26C/, "forest green design token should be used");
assert.match(styles, /#FFB25C/, "warm orange design token should be used");
assert.doesNotMatch(styles, /\.game-shell\s*\{[^}]*overflow:\s*hidden/s, "game shell must not clip content on iPad");
assert.match(styles, /overflow-wrap:\s*anywhere/, "answer labels should wrap instead of overflowing cards");
assert.match(styles, /\.game-art\s*\{[^}]*position:\s*relative/s, "game art should be a normal banner, not an overlapping background");
assert.match(manifest, /字母变身局/, "PWA manifest should use product name");
assert.match(readFileSync("vite.config.ts", "utf8"), /cleanupOutdatedCaches:\s*true/, "PWA should clean outdated caches");

console.log("MVP structure checks passed");
