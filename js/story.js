// A short test scene for the Step 1 screens. {name} is the player's name.
const STORY = {
  start: [
    { place: "April · First Day", speaker: "", text: "A new school year. New class, new faces." },
    { speaker: "{name}", thought: true, text: "Just walk in. Don't make it strange." },
    { speaker: "Anshika", text: "Hi. Is this Class 8-B?" },
    { speaker: "Anshika", text: "I think we are in the same class.", choices: [
      { text: "\"Yes. I'm {name}.\"", next: "brave" },
      { text: "Just nod and look down.", next: "shy" }
    ] }
  ],
  brave: [
    { speaker: "Anshika", text: "I'm Anshika. Good, now I know one person." },
    { speaker: "{name}", thought: true, text: "That was easier than I expected.", next: "end" }
  ],
  shy: [
    { speaker: "Anshika", text: "Okay... see you inside, then." },
    { speaker: "{name}", thought: true, text: "Why didn't I say anything?", next: "end" }
  ],
  end: [
    { speaker: "", text: "Step 1 is complete. The 2.5D classroom comes next." }
  ]
};
