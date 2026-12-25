// Saving works in the browser only. If storage is blocked, the game still runs.
const Save = {
  key: "loveOfSouls.v1",
  read() {
    try { return JSON.parse(localStorage.getItem(this.key)); } catch (e) { return null; }
  },
  write(data) {
    try { localStorage.setItem(this.key, JSON.stringify(data)); } catch (e) { /* play on */ }
  },
  clear() {
    try { localStorage.removeItem(this.key); } catch (e) { /* play on */ }
  }
};
