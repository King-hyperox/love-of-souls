const $ = id => document.getElementById(id);
let state = null, typing = null, fullText = "", sound = true, fast = false, audio = null;

function beep(freq) {
  if (!sound) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain();
    o.frequency.value = freq;
    g.gain.setValueAtTime(.04, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .12);
    o.connect(g).connect(audio.destination);
    o.start(); o.stop(audio.currentTime + .12);
  } catch (e) { /* no sound on this device */ }
}

function show(id) {
  ["title", "name", "play"].forEach(s => $(s).hidden = s !== id);
  $("panel").hidden = true;
  if (id !== "play") Art.set("gate");
  const save = Save.read();
  $("btn-continue").hidden = !(save && STORY[save.node] && STORY[save.node][save.index]);
}

function panel(title, text, buttons) {
  $("panel-title").textContent = title;
  $("panel-text").textContent = text;
  $("panel-buttons").replaceChildren(...buttons.map(([label, action]) => {
    const b = document.createElement("button");
    b.textContent = label;
    b.onclick = () => { beep(520); action(); };
    return b;
  }));
  $("panel").hidden = false;
}
const closePanel = () => $("panel").hidden = true;

const fill = s => s.split("{name}").join(state.name);

function render() {
  const step = STORY[state.node][state.index];
  if (step.place) state.place = step.place;
  Save.write(state);
  Art.set("class", step.speaker === "{name}" ? "boy" : step.speaker);
  $("place").textContent = state.place || "";
  $("speaker").textContent = fill(step.speaker || "");
  $("line").className = step.thought ? "thought" : "";
  $("choices").replaceChildren();
  fullText = fill(step.text);
  let i = 0;
  clearInterval(typing);
  $("line").textContent = "";
  typing = setInterval(() => {
    $("line").textContent = fullText.slice(0, ++i);
    if (i >= fullText.length) finishLine();
  }, fast ? 8 : 28);
}

function finishLine() {
  clearInterval(typing);
  typing = null;
  $("line").textContent = fullText;
  Art.set("class");
  const step = STORY[state.node][state.index];
  $("tap").hidden = !!step.choices;
  $("choices").replaceChildren(...(step.choices || []).map(c => {
    const b = document.createElement("button");
    b.textContent = fill(c.text);
    b.onclick = () => { beep(660); state.node = c.next; state.index = 0; render(); };
    return b;
  }));
}

function advance() {
  if (typing) return finishLine();
  const step = STORY[state.node][state.index];
  if (step.choices) return;
  beep(440);
  if (step.next) { state.node = step.next; state.index = 0; }
  else if (state.index < STORY[state.node].length - 1) state.index++;
  else return panel("Scene complete", "Your progress is saved.", [["Play again", newStory], ["Main menu", () => show("title")]]);
  render();
}

function newStory() {
  Save.clear();
  show("name");
}

$("box").onclick = advance;
$("btn-new").onclick = () => {
  if (!Save.read()) return newStory();
  panel("Start again?", "Your saved story will be erased.", [["Yes, start again", newStory], ["No, go back", closePanel]]);
};
$("btn-continue").onclick = () => { state = Save.read(); show("play"); render(); };
$("name-form").onsubmit = e => {
  e.preventDefault();
  state = { name: $("name-input").value.trim() || "Arush", node: "start", index: 0, place: "" };
  show("play");
  render();
};
document.querySelectorAll("[data-home]").forEach(b => b.onclick = () => show("title"));
$("btn-diary").onclick = () => panel("Diary", "His diary opens here as the story goes on. Coming in a later step.", [["Back", closePanel]]);
$("btn-endings").onclick = () => panel("Endings", "Locked. Every girl's endings will appear here. Coming in a later step.", [["Back", closePanel]]);

function menu() {
  panel("Menu", "Your progress saves automatically.", [
    ["Resume", closePanel],
    ["Sound: " + (sound ? "On" : "Off"), () => { sound = !sound; menu(); }],
    ["Text: " + (fast ? "Fast" : "Normal"), () => { fast = !fast; menu(); }],
    ["Restart", () => panel("Restart?", "Your saved story will be erased.", [["Yes, restart", newStory], ["No", menu]])],
    ["Main menu", () => show("title")]
  ]);
}
$("btn-menu").onclick = menu;
show("title");
