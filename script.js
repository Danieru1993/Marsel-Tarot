const imageBase = "https://commons.wikimedia.org/wiki/Special:FilePath/";

const majorArcana = [
  ["fool", "Le Mat", "The Fool", "TT Tarot.png", "new path, instinct, freedom", "A fresh beginning asks for trust, movement, and honest curiosity."],
  ["magician", "Le Bateleur", "The Magician", "T1 Tarot.png", "skill, tools, initiative", "You have enough resources to begin, but the first move must be deliberate."],
  ["papess", "La Papesse", "The Papess", "T2 Tarot.png", "hidden knowledge, silence, study", "The answer is present but still veiled; observe before acting."],
  ["empress", "L'Imperatrice", "The Empress", "T3 Tarot.png", "creation, growth, expression", "A living idea needs care, visibility, and room to become real."],
  ["emperor", "L'Empereur", "The Emperor", "T4 Tarot.png", "structure, authority, stability", "Order, boundaries, and practical control shape the outcome."],
  ["pope", "Le Pape", "The Pope", "T5 Tarot.png", "tradition, counsel, values", "Guidance comes through teaching, ethics, or an established path."],
  ["lover", "L'Amoureux", "The Lover", "T6 Tarot.png", "choice, attraction, crossroads", "A choice of heart and alignment is more important than speed."],
  ["chariot", "Le Chariot", "The Chariot", "T7 Tarot.png", "direction, victory, will", "Focus scattered forces into one route and keep moving."],
  ["justice", "La Justice", "Justice", "T8 Tarot.png", "balance, truth, consequence", "The situation asks for fairness, precision, and accountability."],
  ["hermit", "L'Hermite", "The Hermit", "T9 Tarot.png", "wisdom, retreat, search", "Step back to find the quiet fact that changes the reading."],
  ["wheel", "La Roue de Fortune", "Wheel of Fortune", "T10 Tarot.png", "turning point, cycles, chance", "The wheel is moving; timing and adaptability matter."],
  ["strength", "La Force", "Strength", "T11 Tarot.png", "courage, self-mastery, patience", "Gentle control is stronger than force; stay steady."],
  ["hanged", "Le Pendu", "The Hanged Man", "T12 Tarot.png", "pause, sacrifice, reversal", "The position is suspended so the perspective can change."],
  ["death", "L'Arcane sans nom", "Death", "T13 Tarot.png", "ending, release, transformation", "Something must be cut away so the next form can emerge."],
  ["temperance", "Temperance", "Temperance", "T14 Tarot.png", "healing, blending, moderation", "Integration and measured flow are the medicine here."],
  ["devil", "Le Diable", "The Devil", "T15 Tarot.png", "attachment, desire, shadow", "Name the bond, temptation, or fear before it names you."],
  ["tower", "La Maison Dieu", "The Tower", "T16 Tarot.png", "shock, revelation, collapse", "A false structure breaks open and exposes the truth."],
  ["star", "L'Etoile", "The Star", "T17 Tarot.png", "hope, renewal, grace", "Protection and renewal appear when you return to sincerity."],
  ["moon", "La Lune", "The Moon", "T18 Tarot.png", "dreams, uncertainty, instinct", "The path is misty; trust signals, but verify what is unclear."],
  ["sun", "Le Soleil", "The Sun", "T19 Tarot.png", "clarity, warmth, success", "Light returns, making cooperation and simple truth possible."],
  ["judgement", "Le Jugement", "Judgement", "T20 Tarot.png", "awakening, call, reckoning", "A call to rise, answer, and see the larger pattern arrives."],
  ["world", "Le Monde", "The World", "T21 Tarot.png", "completion, wholeness, mastery", "The cycle completes with integration, visibility, and earned freedom."]
].map(([id, marseilleName, name, image, keywords, meaning]) => ({
  id,
  marseilleName,
  name,
  image,
  keywords,
  meaning,
  arcana: "major",
  suit: "Major Arcana"
}));

const suits = [
  {
    code: "B",
    suit: "Batons",
    element: "fire",
    theme: "will, work, energy, conflict, action",
    rankMeanings: {
      1: "an active spark, initiative, and raw force",
      2: "planning power, tension, and the first test of direction",
      3: "growth through effort, enterprise, and expanding plans",
      4: "stability in action, a working structure, and temporary rest",
      5: "competition, friction, and the need to coordinate energy",
      6: "recognition, momentum, and visible progress",
      7: "defense, courage, and holding a chosen ground",
      8: "speed, messages, and events moving quickly",
      9: "endurance, guarded strength, and a final effort",
      10: "burden, obligation, and the cost of carrying too much"
    }
  },
  {
    code: "C",
    suit: "Cups",
    element: "water",
    theme: "emotion, relationship, memory, intuition, receptivity",
    rankMeanings: {
      1: "a new feeling, opening of the heart, or intuitive gift",
      2: "mutual exchange, attraction, and emotional agreement",
      3: "shared joy, support, and social blessing",
      4: "emotional pause, dissatisfaction, or inward listening",
      5: "grief, disappointment, and the need to honor what remains",
      6: "memory, tenderness, and influence from the past",
      7: "fantasy, many options, and unclear desire",
      8: "leaving an old emotional pattern to seek depth",
      9: "contentment, gratitude, and a personal wish",
      10: "emotional completion, family harmony, and fulfilled bonds"
    }
  },
  {
    code: "S",
    suit: "Swords",
    element: "air",
    theme: "thought, decision, pressure, conflict, truth",
    rankMeanings: {
      1: "clear truth, a decision, and mental force",
      2: "stalemate, held tension, and a choice not yet faced",
      3: "painful truth, separation, and honest grief",
      4: "rest, recovery, and strategic stillness",
      5: "argument, hollow victory, and the cost of being right",
      6: "transition, distance, and moving toward calmer ground",
      7: "strategy, secrecy, and indirect action",
      8: "constraint, anxious thought, and self-limiting beliefs",
      9: "worry, guilt, and a mind that needs relief",
      10: "finality, exhaustion, and the end of a difficult line"
    }
  },
  {
    code: "P",
    suit: "Coins",
    element: "earth",
    theme: "money, body, skill, time, material life",
    rankMeanings: {
      1: "a tangible opportunity, seed money, or practical beginning",
      2: "juggling resources, adaptation, and daily balance",
      3: "craft, teamwork, and building something that lasts",
      4: "security, possession, and the risk of holding too tightly",
      5: "scarcity, exclusion, and practical vulnerability",
      6: "exchange, generosity, and balanced support",
      7: "patience, assessment, and delayed harvest",
      8: "practice, refinement, and disciplined work",
      9: "self-sufficiency, comfort, and earned independence",
      10: "legacy, long-term security, and family resources"
    }
  }
];

const courtCards = [
  ["J", "Page", "a messenger, learner, or first embodiment of the suit"],
  ["H", "Knight", "movement, pursuit, and active expression of the suit"],
  ["Q", "Queen", "mature inward mastery, care, and judgment of the suit"],
  ["K", "King", "mature outward authority, command, and responsibility of the suit"]
];

const minorArcana = suits.flatMap((suit) => {
  const numbers = Array.from({ length: 10 }, (_, index) => {
    const rank = index + 1;
    return {
      id: `${suit.code}${rank}`,
      marseilleName: `${rank} of ${suit.suit}`,
      name: `${rank} of ${suit.suit}`,
      image: `${rank}${suit.code} Tarot.png`,
      keywords: suit.theme,
      meaning: `${rank === 1 ? "Ace" : rank} of ${suit.suit} shows ${suit.rankMeanings[rank]} in the ${suit.element} field of ${suit.suit.toLowerCase()}.`,
      arcana: "minor",
      suit: suit.suit
    };
  });

  const courts = courtCards.map(([code, rankName, meaning]) => ({
    id: `${suit.code}${code}`,
    marseilleName: `${rankName} of ${suit.suit}`,
    name: `${rankName} of ${suit.suit}`,
    image: `${code}${suit.code} Tarot.png`,
    keywords: suit.theme,
    meaning: `${rankName} of ${suit.suit} brings ${meaning}; read it through ${suit.theme}.`,
    arcana: "minor",
    suit: suit.suit
  }));

  return [...numbers, ...courts];
});

const deck = [...majorArcana, ...minorArcana];

const spreads = [
  {
    id: "three-card",
    name: "Three-Card Line",
    classic: "A simple classic line for past, present, and future movement.",
    bestFor: "Fast questions, daily reading, first look at the energy.",
    positions: [
      ["Past", "What formed the situation and still influences it."],
      ["Present", "The current energy, decision, or pressure point."],
      ["Future", "Where the matter naturally moves if the pattern continues."]
    ]
  },
  {
    id: "cross",
    name: "The Cross",
    classic: "A direct four-card cross for action: what the question deals with, what to avoid, what to do, and where it leads.",
    bestFor: "Clear practical questions when the querent needs do-this / do-not-do-this guidance.",
    positions: [
      ["It Deals With This", "The subject, pressure, or concrete matter at the center of the question."],
      ["Do Not Do This", "The action, attitude, or reaction that weakens the situation."],
      ["Do This", "The recommended move, posture, or choice to make now."],
      ["It Leads To This", "The consequence or direction created by following the advice."]
    ]
  },
  {
    id: "small-cross",
    name: "Small Cross",
    classic: "A classic five-card cross spread for seeing the core, challenge, hidden help, advice, and outcome.",
    bestFor: "When the querent needs diagnosis more than a long story.",
    positions: [
      ["Center", "The heart of the matter."],
      ["Obstacle", "What blocks, tests, or complicates the situation."],
      ["Hidden Root", "The unseen cause, motive, or background force."],
      ["Advice", "The best way to work with the energy."],
      ["Outcome", "The likely result after the advice is considered."]
    ]
  },
  {
    id: "horseshoe",
    name: "Seven-Card Horseshoe",
    classic: "A traditional practical spread that moves from background to result.",
    bestFor: "Concrete choices, work matters, and relationship dynamics.",
    positions: [
      ["Past Influence", "What is behind the question."],
      ["Present State", "What is active right now."],
      ["Hidden Influence", "What is shaping events below the surface."],
      ["Obstacle", "The main difficulty or resistance."],
      ["Outside Influence", "Other people, timing, or conditions affecting it."],
      ["Advice", "The recommended posture or action."],
      ["Likely Outcome", "The direction this will take."]
    ]
  },
  {
    id: "relationship",
    name: "Relationship Mirror",
    classic: "A two-sided mirror spread for love, partnership, friendship, or negotiation.",
    bestFor: "Understanding both sides and the shared field between them.",
    positions: [
      ["You", "Your conscious role and visible energy."],
      ["The Other", "Their conscious role and visible energy."],
      ["Your Hidden Need", "What you may not be saying or admitting."],
      ["Their Hidden Need", "What they may not be saying or admitting."],
      ["The Bond", "The actual connection, agreement, or tension between you."],
      ["Direction", "Where the relationship or exchange is moving."]
    ]
  },
  {
    id: "celtic-cross",
    name: "Celtic Cross",
    classic: "The classic ten-card tarot spread for a full situation reading.",
    bestFor: "Complex questions where past, future, self, environment, hope, and outcome all matter.",
    positions: [
      ["The Matter", "The central issue or current state."],
      ["The Crossing", "What challenges or intensifies the matter."],
      ["The Foundation", "The root cause or deep basis."],
      ["The Recent Past", "What is leaving or has just shaped events."],
      ["The Crown", "The conscious aim, ideal, or visible possibility."],
      ["The Near Future", "What approaches next."],
      ["The Self", "Your posture, identity, or inner stance."],
      ["The Environment", "External forces, people, or climate around the matter."],
      ["Hopes and Fears", "Desire and anxiety tangled together."],
      ["Final Outcome", "The most likely conclusion of the current pattern."]
    ]
  }
].map((spread) => ({
  ...spread,
  positions: spread.positions.map(([name, description], index) => ({
    index: index + 1,
    name,
    description
  }))
}));

const spreadPicker = document.querySelector("#spreadPicker");
const spreadInfo = document.querySelector("#spreadInfo");
const cardsGrid = document.querySelector("#cardsGrid");
const interpretationList = document.querySelector("#interpretationList");
const readingTitle = document.querySelector("#readingTitle");
const readingMeta = document.querySelector("#readingMeta");
const synthesisText = document.querySelector("#synthesisText");
const drawButton = document.querySelector("#drawButton");
const notesGrid = document.querySelector("#notesGrid");
let activeSpreadId = "three-card";

function imageUrl(fileName) {
  return `${imageBase}${encodeURIComponent(fileName)}?width=360`;
}

function shuffle(cards) {
  const result = [...cards];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [result[i], result[randomIndex]] = [result[randomIndex], result[i]];
  }
  return result;
}

function selectedSpread() {
  return spreads.find((spread) => spread.id === activeSpreadId) || spreads[0];
}

function selectedDeck() {
  const deckMode = document.querySelector("input[name='deckMode']:checked").value;
  return deckMode === "major" ? majorArcana : deck;
}

function renderSpreadInfo() {
  const spread = selectedSpread();
  spreadInfo.innerHTML = `
    <h2>${spread.name}</h2>
    <p>${spread.classic}</p>
    <p><strong>Best for:</strong> ${spread.bestFor}</p>
    <h3>Positions</h3>
    <ul>
      ${spread.positions.map((position) => `<li><strong>${position.index}. ${position.name}:</strong> ${position.description}</li>`).join("")}
    </ul>
  `;
}

function renderSpreadIcon(spread) {
  const slots = spread.positions.map((position) => (
    `<span class="spread-icon-slot" style="--area: ${boardArea(spread.id, position.index)}">${position.index}</span>`
  )).join("");

  return `
    <span class="spread-icon spread-icon-${spread.id}" aria-hidden="true">
      ${slots}
    </span>
  `;
}

function renderSpreadPicker() {
  spreadPicker.innerHTML = spreads.map((spread) => `
    <button
      class="spread-option"
      type="button"
      role="radio"
      aria-checked="${spread.id === activeSpreadId}"
      data-spread-id="${spread.id}"
    >
      ${renderSpreadIcon(spread)}
      <span class="spread-option-copy">
        <strong>${spread.name}</strong>
        <span>${spread.positions.length} cards</span>
      </span>
    </button>
  `).join("");
}

function sentenceForPosition(card, position) {
  const cardForce = card.arcana === "major"
    ? "a major life pattern"
    : `a practical ${card.suit.toLowerCase()} influence`;

  return `In this position, ${card.name} says that ${position.description.toLowerCase()} is colored by ${card.keywords}. It acts as ${cardForce}: ${card.meaning}`;
}

function boardArea(spreadId, positionIndex) {
  if (spreadId === "celtic-cross" && positionIndex === 2) return "p1";
  return `p${positionIndex}`;
}

function renderReading() {
  const spread = selectedSpread();
  const availableDeck = selectedDeck();
  const drawn = shuffle(availableDeck).slice(0, spread.positions.length);
  const deckMode = availableDeck.length === majorArcana.length ? "Major Arcana only" : "Full 78-card deck";

  readingTitle.textContent = spread.name;
  readingMeta.textContent = `${drawn.length} cards drawn randomly from ${deckMode}.`;

  cardsGrid.className = `spread-board spread-${spread.id}`;
  cardsGrid.innerHTML = drawn.map((card, index) => {
    const position = spread.positions[index];
    return `
      <article
        class="spread-card"
        data-spread="${spread.id}"
        data-position="${position.index}"
        style="--area: ${boardArea(spread.id, position.index)}"
        aria-label="${position.index}. ${position.name}: ${card.name}"
      >
        <div class="card-frame">
          <span class="position-badge">${position.index}</span>
          <img src="${imageUrl(card.image)}" alt="${card.name} Marseille Tarot card" loading="lazy" />
          <p class="mini-label">
            ${position.name}
            <span class="mini-card-name">${card.marseilleName}</span>
          </p>
        </div>
      </article>
    `;
  }).join("");

  interpretationList.innerHTML = drawn.map((card, index) => {
    const position = spread.positions[index];
    return `
      <article class="reading-card">
        <span class="reading-number">${position.index}</span>
        <img class="reading-thumb" src="${imageUrl(card.image)}" alt="${card.name} Marseille Tarot card" loading="lazy" />
        <div class="reading-copy">
          <p class="position-name">${position.name}</p>
          <h3 class="card-title">${card.marseilleName}</h3>
          <p class="card-text"><strong>Card meaning:</strong> ${card.meaning}</p>
          <p class="position-meaning"><strong>In this exact position:</strong> ${sentenceForPosition(card, position)}</p>
        </div>
      </article>
    `;
  }).join("");

  synthesisText.textContent = buildSynthesis(spread, drawn);
}

function buildSynthesis(spread, drawn) {
  const majors = drawn.filter((card) => card.arcana === "major").length;
  const suitCounts = drawn.reduce((counts, card) => {
    if (card.arcana === "minor") counts[card.suit] = (counts[card.suit] || 0) + 1;
    return counts;
  }, {});
  const dominantSuit = Object.entries(suitCounts).sort((a, b) => b[1] - a[1])[0];
  const first = drawn[0];
  const last = drawn[drawn.length - 1];
  const middleCards = drawn.slice(1, -1).map((card) => card.name).join(", ");

  const arcanaTone = majors >= Math.ceil(drawn.length / 2)
    ? "Major Arcana dominate, so the reading points to a larger life lesson rather than a small passing mood."
    : "Minor Arcana are active, so the answer is mainly practical and can be changed through choices, habits, and timing.";

  const suitTone = dominantSuit
    ? `The strongest minor suit is ${dominantSuit[0]}, bringing emphasis to ${suits.find((suit) => suit.suit === dominantSuit[0]).theme}.`
    : "Because only Major Arcana appeared, the spread speaks in archetypes and turning points.";

  const bridge = middleCards
    ? `The middle of the spread moves through ${middleCards}, showing the working process between the first and final cards.`
    : "The spread is direct, so the first and final cards carry most of the story.";

  return `${spread.name} begins with ${first.name}, so the question opens through ${first.keywords}. It resolves through ${last.name}, pointing toward ${last.keywords}. ${bridge} ${arcanaTone} ${suitTone}`;
}

function renderNotes() {
  notesGrid.innerHTML = spreads.map((spread) => `
    <article class="note">
      <h3>${spread.name}</h3>
      <p>${spread.bestFor}</p>
    </article>
  `).join("");
}

function init() {
  renderSpreadPicker();

  spreadPicker.addEventListener("click", (event) => {
    const option = event.target.closest(".spread-option");
    if (!option) return;

    activeSpreadId = option.dataset.spreadId;
    renderSpreadPicker();
    renderSpreadInfo();
    if (!cardsGrid.classList.contains("spread-empty")) renderReading();
  });
  drawButton.addEventListener("click", renderReading);
  document.querySelectorAll("input[name='deckMode']").forEach((input) => {
    input.addEventListener("change", () => {
      if (cardsGrid.children.length) renderReading();
    });
  });

  renderSpreadInfo();
  renderNotes();
}

init();
