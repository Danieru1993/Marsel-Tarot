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

const uiText = {
  hy: {
    brandEyebrow: "Մարսելյան Տարո",
    chooseSpread: "Ընտրել բացվածքը",
    majorArcana: "Մեծ Արկաններ",
    allDeck: "Ամբողջ տախտակ",
    tarotDeck: "Տարո տախտակ",
    marseilleDeck: "Մարսել",
    oracleDeck: "Տեքստային",
    historyTitle: "Մինչ գուշակությունը",
    historyTarot: "Տարո քարտերը սկզբում օգտագործվել են որպես խաղաթղթեր ուշ միջնադարյան Եվրոպայում, իսկ հետո դարձել են խորհրդանշական գործիք՝ ինքնադիտարկման, գուշակության և մեդիտացիայի համար։",
    historyMarseille: "Մարսելյան Տարոն եվրոպական դասական տարո ավանդույթներից է՝ հայտնի հստակ գծերով, ուժեղ գույներով և Մեծ Արկանների պարզ արքետիպերով։",
    drawCards: "Բացել քարտերը",
    currentTable: "Ընթացիկ սեղան",
    whatCardsSay: "Ինչ են ասում քարտերը",
    drawToExplain: "Բացիր քարտերը՝ յուրաքանչյուր դիրքի բացատրությունը տեսնելու համար։",
    synthesisTitle: "Ընդհանուր իմաստը",
    sourcePrefix: "Մարսելյան քարտերի պատկերները վերցված են հանրային Wikimedia Commons-ից՝",
    tutorialTitle: "Ինչպես ճիշտ գուշակություն անել",
    selectAndDraw: "Ընտրիր և բացիր",
    noCards: "Դեռ քարտեր չեն բացվել։",
    cards: "քարտ",
    cardsDrawn: "քարտ բացվեց պատահականորեն՝",
    majorOnly: "միայն Մեծ Արկաններից",
    fullDeck: "ամբողջ 78 քարտանոց տախտակից",
    bestFor: "Լավ է՝",
    positions: "Դիրքեր",
    cardMeaning: "Քարտի իմաստը",
    exactPosition: "Այս դիրքում",
    defaultSynthesis: "Մեկնաբանությունը կհայտնվի այստեղ քարտերը բացելուց հետո։"
  },
  en: {
    brandEyebrow: "Tarot de Marseille",
    chooseSpread: "Choose Spread",
    majorArcana: "Major Arcana",
    allDeck: "All Deck",
    tarotDeck: "Tarot Deck",
    marseilleDeck: "Marseille",
    oracleDeck: "Text Deck",
    historyTitle: "Before Divination",
    historyTarot: "Tarot cards began as playing cards in late medieval Europe and later became a symbolic tool for reflection, divination, and meditation.",
    historyMarseille: "The Marseille Tarot is one of the classic European tarot traditions, recognized by its bold colors, clear linework, and archetypal Major Arcana.",
    drawCards: "Draw Cards",
    currentTable: "Current Table",
    whatCardsSay: "What The Cards Say",
    drawToExplain: "Draw cards to see each position explained.",
    synthesisTitle: "What it all means",
    sourcePrefix: "Marseille card images use the public Wikimedia Commons",
    tutorialTitle: "How To Read Properly",
    selectAndDraw: "Select and draw",
    noCards: "No cards drawn yet.",
    cards: "cards",
    cardsDrawn: "cards drawn randomly from",
    majorOnly: "Major Arcana only",
    fullDeck: "Full 78-card deck",
    bestFor: "Best for:",
    positions: "Positions",
    cardMeaning: "Card meaning",
    exactPosition: "In this exact position",
    defaultSynthesis: "Your interpretation will appear here after the cards are drawn."
  }
};

const philosopherQuotes = [
  { quote: "Know thyself.", author: "Socrates" },
  { quote: "The beginning is the most important part of the work.", author: "Plato" },
  { quote: "The soul becomes dyed with the color of its thoughts.", author: "Marcus Aurelius" },
  { quote: "No man ever steps in the same river twice.", author: "Heraclitus" },
  { quote: "We are what we repeatedly do.", author: "Aristotle" },
  { quote: "Luck is what happens when preparation meets opportunity.", author: "Seneca" }
];

const tutorialSteps = {
  hy: [
    ["Հարցը ձևակերպիր հստակ", "Մի հարցրու շատ լայն կամ խառը հարց։ Լավ հարցը բաց է, օրինակ՝ «Ի՞նչ պետք է հասկանամ այս իրավիճակում»։"],
    ["Ընտրիր բացվածքը", "Մեկ քարտը լավ է արագ ազդակի համար։ Խաչը լավ է գործողության համար։ Կելտական խաչը ընտրիր միայն բարդ հարցերի դեպքում։"],
    ["Խառնիր մտքով", "Մտքում պահիր հարցը, հետո սեղմիր «Բացել քարտերը»։ Պատահականությունը այստեղ աշխատում է որպես ընտրության մեխանիզմ։"],
    ["Կարդա դիրքը, հետո քարտը", "Նախ հասկացիր դիրքի իմաստը, հետո քարտի իմաստը տեղադրիր հենց այդ դաշտում։ Նույն քարտը տարբեր դիրքերում տարբեր կերպ է խոսում։"],
    ["Մի շտապիր եզրակացության", "Նայիր ընդհանուր պատմությանը՝ ինչից է սկսվում բացվածքը, ինչն է խանգարում, ինչ խորհուրդ կա և ուր է տանում։"],
    ["Գրի առ ընթերցումը", "Եթե հարցը կարևոր է, գրի առ քարտերը և վերադարձիր դրանց մի քանի օր հետո։ Տարոն լավ է աշխատում դիտարկման հետ։"]
  ],
  en: [
    ["Ask a clear question", "Avoid broad or mixed questions. A useful question is open, such as: “What should I understand about this situation?”"],
    ["Choose the spread", "One card is good for a quick signal. The Cross is good for action. Use Celtic Cross only for complex questions."],
    ["Shuffle with intention", "Hold the question in mind, then press Draw Cards. Randomness works here as the selection mechanism."],
    ["Read the position first", "Understand the position before the card. The same card speaks differently in different positions."],
    ["Do not rush the conclusion", "Look at the whole story: where it starts, what blocks it, what advice appears, and where it leads."],
    ["Record the reading", "For important questions, write the cards down and revisit them later. Tarot works well with observation."]
  ]
};

const spreadHy = {
  "one-card": {
    name: "Մեկ քարտ",
    classic: "Մեկ քարտի ընթերցում՝ մեկ պարզ ուղերձի, օրվա խորհրդի կամ հարցի գլխավոր էներգիայի համար։",
    bestFor: "Օրվա գուշակության, արագ հարցերի և պարզ խորհրդի համար։",
    positions: [
      ["Ուղերձը", "Հարցի գլխավոր ուղերձը, էներգիան կամ խորհուրդը հենց հիմա։"]
    ]
  },
  "three-card": {
    name: "Երեք քարտի գիծ",
    classic: "Պարզ դասական բացվածք՝ անցյալի, ներկայի և ապագա շարժման համար։",
    bestFor: "Արագ հարցերի, օրվա ընթերցման և ընդհանուր էներգիան տեսնելու համար։",
    positions: [
      ["Անցյալ", "Ինչն է ձևավորել իրավիճակը և դեռ ազդում է դրա վրա։"],
      ["Ներկա", "Ներկա էներգիան, որոշումը կամ ճնշման կետը։"],
      ["Ապագա", "Ուր է շարժվում հարցը, եթե ընթացիկ օրինաչափությունը շարունակվի։"]
    ]
  },
  cross: {
    name: "Խաչը",
    classic: "Չորս քարտի ուղիղ խաչ՝ ինչի մասին է հարցը, ինչից խուսափել, ինչ անել և ուր է դա տանում։",
    bestFor: "Գործնական հարցերի համար, երբ պետք է պարզ «արա սա / մի արա սա» խորհուրդ։",
    positions: [
      ["Սրա մասին է", "Հարցի հիմնական նյութը, ճնշումը կամ կոնկրետ խնդիրը։"],
      ["Սա մի արա", "Այն քայլը, վերաբերմունքը կամ արձագանքը, որը թուլացնում է իրավիճակը։"],
      ["Սա արա", "Առաջարկվող քայլը, դիրքորոշումը կամ ընտրությունը հիմա։"],
      ["Սրան է տանում", "Այն հետևանքը կամ ուղղությունը, որին տանում է խորհուրդը։"]
    ]
  },
  "small-cross": {
    name: "Փոքր խաչ",
    classic: "Հինգ քարտի դասական խաչ՝ միջուկը, խոչընդոտը, թաքնված հիմքը, խորհուրդը և արդյունքը տեսնելու համար։",
    bestFor: "Երբ պետք է իրավիճակի ախտորոշում, ոչ թե երկար պատմություն։",
    positions: [
      ["Կենտրոն", "Հարցի սիրտը։"],
      ["Խոչընդոտ", "Ինչն է խանգարում, փորձության դնում կամ բարդացնում իրավիճակը։"],
      ["Թաքնված արմատ", "Անտեսանելի պատճառը, շարժառիթը կամ ֆոնային ուժը։"],
      ["Խորհուրդ", "Ինչպես լավագույնս աշխատել այս էներգիայի հետ։"],
      ["Արդյունք", "Հավանական արդյունքը, եթե խորհուրդը հաշվի առնվի։"]
    ]
  },
  horseshoe: {
    name: "Յոթ քարտի պայտ",
    classic: "Ավանդական գործնական բացվածք, որը ֆոնից շարժվում է դեպի արդյունք։",
    bestFor: "Կոնկրետ ընտրությունների, աշխատանքի և հարաբերությունների դինամիկայի համար։",
    positions: [
      ["Անցյալի ազդեցություն", "Ինչն է կանգնած հարցի հետևում։"],
      ["Ներկա վիճակ", "Ինչն է հիմա ակտիվ։"],
      ["Թաքնված ազդեցություն", "Ինչն է խորքում ձևավորում իրադարձությունները։"],
      ["Խոչընդոտ", "Գլխավոր դժվարությունը կամ դիմադրությունը։"],
      ["Արտաքին ազդեցություն", "Մարդիկ, ժամանակը կամ պայմանները, որոնք ազդում են հարցի վրա։"],
      ["Խորհուրդ", "Առաջարկվող դիրքորոշումը կամ քայլը։"],
      ["Հավանական արդյունք", "Ուղղությունը, որով հարցը կարող է գնալ։"]
    ]
  },
  relationship: {
    name: "Հարաբերությունների հայելի",
    classic: "Երկկողմ հայելի՝ սիրո, գործընկերության, ընկերության կամ բանակցության համար։",
    bestFor: "Երկու կողմերին և նրանց միջև դաշտը հասկանալու համար։",
    positions: [
      ["Դու", "Քո գիտակցված դերը և տեսանելի էներգիան։"],
      ["Մյուսը", "Նրա գիտակցված դերը և տեսանելի էներգիան։"],
      ["Քո թաքնված կարիքը", "Ինչը գուցե չես ասում կամ չես ընդունում։"],
      ["Նրա թաքնված կարիքը", "Ինչը նա գուցե չի ասում կամ չի ընդունում։"],
      ["Կապը", "Իրական կապը, համաձայնությունը կամ լարվածությունը ձեր միջև։"],
      ["Ուղղությունը", "Ուր է շարժվում հարաբերությունը կամ փոխանակումը։"]
    ]
  },
  "celtic-cross": {
    name: "Կելտական խաչ",
    classic: "Տասը քարտի դասական Տարո բացվածք՝ ամբողջական իրավիճակային ընթերցման համար։",
    bestFor: "Բարդ հարցերի համար, երբ կարևոր են անցյալը, ապագան, ես-ը, միջավայրը, վախը և արդյունքը։",
    positions: [
      ["Հարցը", "Կենտրոնական թեման կամ ներկա վիճակը։"],
      ["Խաչվողը", "Ինչն է մարտահրավեր կամ ուժեղացնում հարցը։"],
      ["Հիմքը", "Խորքային պատճառը կամ հիմքը։"],
      ["Վերջին անցյալը", "Ինչն է հեռանում կամ վերջերս ձևավորել իրադարձությունները։"],
      ["Պսակը", "Գիտակցված նպատակը, իդեալը կամ տեսանելի հնարավորությունը։"],
      ["Մոտ ապագան", "Ինչն է մոտենում հաջորդը։"],
      ["Ես-ը", "Քո դիրքորոշումը, ինքնությունը կամ ներքին վիճակը։"],
      ["Միջավայրը", "Արտաքին ուժերը, մարդիկ կամ պայմանները։"],
      ["Հույսեր և վախեր", "Ցանկությունն ու անհանգստությունը միասին։"],
      ["Վերջնական արդյունք", "Ընթացիկ օրինաչափության ամենահավանական ավարտը։"]
    ]
  }
};

const majorHy = {
  fool: ["Խենթը", "նոր ճանապարհ, բնազդ, ազատություն", "Նոր սկիզբը պահանջում է վստահություն, շարժում և անկեղծ հետաքրքրություն։"],
  magician: ["Մագը", "հմտություն, գործիքներ, նախաձեռնություն", "Դու ունես բավարար ռեսուրսներ սկսելու համար, բայց առաջին քայլը պետք է գիտակցված լինի։"],
  papess: ["Քրմուհին", "թաքնված գիտելիք, լռություն, ուսումնասիրություն", "Պատասխանը կա, բայց դեռ ծածկված է․ դիտարկիր մինչև գործելը։"],
  empress: ["Կայսրուհին", "ստեղծում, աճ, արտահայտում", "Կենդանի գաղափարը խնամք, տեսանելիություն և տարածք է պահանջում։"],
  emperor: ["Կայսրը", "կառուցվածք, իշխանություն, կայունություն", "Կարգը, սահմանները և գործնական կառավարումը ձևավորում են արդյունքը։"],
  pope: ["Քահանայապետը", "ավանդույթ, խորհուրդ, արժեքներ", "Ուղղորդումը գալիս է ուսուցման, էթիկայի կամ հաստատված ճանապարհի միջոցով։"],
  lover: ["Սիրահարները", "ընտրություն, ձգողություն, խաչմերուկ", "Սրտի և համահունչության ընտրությունը արագությունից կարևոր է։"],
  chariot: ["Մարտակառքը", "ուղղություն, հաղթանակ, կամք", "Ցրված ուժերը կենտրոնացրու մեկ ճանապարհի վրա և շարժվիր առաջ։"],
  justice: ["Արդարությունը", "հավասարակշռություն, ճշմարտություն, հետևանք", "Իրավիճակը պահանջում է արդարություն, ճշգրտություն և պատասխանատվություն։"],
  hermit: ["Ճգնավորը", "իմաստություն, առանձնացում, որոնում", "Քայլ արա հետ՝ գտնելու այն լուռ փաստը, որը փոխում է ընթերցումը։"],
  wheel: ["Բախտի անիվը", "շրջադարձ, ցիկլեր, պատահականություն", "Անիվը շարժվում է․ ժամանակն ու հարմարվողականությունը կարևոր են։"],
  strength: ["Ուժը", "քաջություն, ինքնատիրապետում, համբերություն", "Մեղմ կառավարումը ուժից ավելի զորեղ է․ մնա հաստատուն։"],
  hanged: ["Կախվածը", "դադար, զոհողություն, շրջված տեսանկյուն", "Դիրքը կանգ է առել, որպեսզի տեսանկյունը փոխվի։"],
  death: ["Անանուն Արկան", "ավարտ, թողարկում, փոխակերպում", "Ինչ-որ բան պետք է բաց թողնել, որպեսզի հաջորդ ձևը ծնվի։"],
  temperance: ["Չափավորություն", "բուժում, միավորում, չափ", "Միավորումն ու չափավոր հոսքն այստեղ դեղ են։"],
  devil: ["Սատանան", "կապվածություն, ցանկություն, ստվեր", "Անվանիր կապը, գայթակղությունը կամ վախը, մինչև այն քեզ անվանի։"],
  tower: ["Աստծո տունը", "ցնցում, բացահայտում, փլուզում", "Կեղծ կառույցը կոտրվում է և բացում ճշմարտությունը։"],
  star: ["Աստղը", "հույս, նորացում, շնորհ", "Պաշտպանությունն ու նորացումը գալիս են, երբ վերադառնում ես անկեղծությանը։"],
  moon: ["Լուսինը", "երազներ, անորոշություն, բնազդ", "Ճանապարհը մշուշոտ է․ վստահիր նշաններին, բայց ստուգիր անհստակը։"],
  sun: ["Արևը", "պարզություն, ջերմություն, հաջողություն", "Լույսը վերադառնում է՝ հնարավոր դարձնելով համագործակցությունն ու պարզ ճշմարտությունը։"],
  judgement: ["Դատաստանը", "արթնացում, կանչ, հաշվետվություն", "Գալիս է վեր բարձրանալու, պատասխանելու և մեծ պատկերը տեսնելու կանչը։"],
  world: ["Աշխարհը", "ավարտ, ամբողջականություն, վարպետություն", "Ցիկլը ավարտվում է միավորմամբ, տեսանելիությամբ և վաստակած ազատությամբ։"]
};

const suitHy = {
  Batons: ["Գավազաններ", "կամք, աշխատանք, էներգիա, հակամարտություն, գործողություն", "կրակ"],
  Cups: ["Գավաթներ", "զգացմունք, հարաբերություն, հիշողություն, ինտուիցիա, ընդունում", "ջուր"],
  Swords: ["Սրեր", "միտք, որոշում, ճնշում, հակամարտություն, ճշմարտություն", "օդ"],
  Coins: ["Մետաղադրամներ", "փող, մարմին, հմտություն, ժամանակ, նյութական կյանք", "հող"]
};

const rankHy = {
  1: "նոր հնարավորություն կամ սկիզբ",
  2: "հավասարակշռություն, ընտրություն և երկու ուժերի միջև լարվածություն",
  3: "աճ, համագործակցություն և առաջին տեսանելի արդյունք",
  4: "կայունություն, կառուցվածք և ժամանակավոր կանգառ",
  5: "փորձություն, լարվածություն և անհրաժեշտ փոփոխություն",
  6: "շարժում դեպի ներդաշնակություն, աջակցություն կամ ճանաչում",
  7: "ստուգում, պաշտպանություն և ներքին հաստատակամություն",
  8: "արագացում, աշխատանք և ընթացքի ակտիվացում",
  9: "հասունացում, սպասում և վերջին փորձություն",
  10: "ավարտ, ծանրություն կամ ցիկլի լիացում"
};

const courtHy = {
  Page: "Ուղերձաբեր",
  Knight: "Ասպետ",
  Queen: "Թագուհի",
  King: "Թագավոր"
};

const spreads = [
  {
    id: "one-card",
    name: "One-Card Draw",
    classic: "A single-card reading for one clear message, daily guidance, or the main energy of a question.",
    bestFor: "Daily divination, fast questions, and simple yes/no-adjacent reflection without overcomplicating the answer.",
    positions: [
      ["The Message", "The main message, energy, or advice for the question right now."]
    ]
  },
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
const spreadStage = document.querySelector(".spread-stage");
const cardsGrid = document.querySelector("#cardsGrid");
const interpretationList = document.querySelector("#interpretationList");
const readingTitle = document.querySelector("#readingTitle");
const readingMeta = document.querySelector("#readingMeta");
const synthesisText = document.querySelector("#synthesisText");
const drawButton = document.querySelector("#drawButton");
const tableOracleLoader = document.querySelector("#tableOracleLoader");
const preloaderQuote = document.querySelector("#preloaderQuote");
const tableLoaderQuote = document.querySelector("#tableLoaderQuote");
const notesGrid = document.querySelector("#notesGrid");
const tutorialContent = document.querySelector("#tutorialContent");
let activeSpreadId = "three-card";
let currentLang = "en";
let currentDrawn = [];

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

function selectedTarotDeck() {
  return document.querySelector("input[name='tarotDeckMode']:checked")?.value || "marseille";
}

function text(key) {
  return uiText[currentLang][key] || uiText.en[key] || key;
}

function randomQuote() {
  return philosopherQuotes[Math.floor(Math.random() * philosopherQuotes.length)];
}

function setRandomQuote(node) {
  if (!node) return;
  const quote = randomQuote();
  node.innerHTML = `<span>"${quote.quote}"</span><cite>${quote.author}</cite>`;
}

function localizedSpread(spread) {
  const translated = currentLang === "hy" ? spreadHy[spread.id] : null;
  if (!translated) return spread;
  return {
    ...spread,
    name: translated.name,
    classic: translated.classic,
    bestFor: translated.bestFor,
    positions: spread.positions.map((position, index) => ({
      ...position,
      name: translated.positions[index][0],
      description: translated.positions[index][1]
    }))
  };
}

function localizedCard(card) {
  if (currentLang !== "hy") return card;

  if (card.arcana === "major") {
    const translated = majorHy[card.id];
    return {
      ...card,
      marseilleName: translated?.[0] || card.marseilleName,
      name: translated?.[0] || card.name,
      keywords: translated?.[1] || card.keywords,
      meaning: translated?.[2] || card.meaning,
      suit: "Մեծ Արկաններ"
    };
  }

  const suit = suitHy[card.suit] || [card.suit, card.keywords, ""];
  const numberMatch = card.name.match(/^(\d+)/);
  const courtName = Object.keys(courtHy).find((rank) => card.name.startsWith(rank));
  const rankLabel = numberMatch ? numberMatch[1] : courtHy[courtName] || card.name;
  const rankMeaning = numberMatch
    ? rankHy[numberMatch[1]]
    : `${rankLabel}ը բերում է այդ նշանի հասուն արտահայտությունը։`;

  return {
    ...card,
    marseilleName: `${rankLabel} ${suit[0]}`,
    name: `${rankLabel} ${suit[0]}`,
    keywords: suit[1],
    meaning: `${rankLabel} ${suit[0]} քարտը ցույց է տալիս ${rankMeaning} ${suit[2]} տարրի դաշտում։`,
    suit: suit[0]
  };
}

function applyStaticLanguage() {
  document.documentElement.lang = currentLang;
  cardsGrid.dataset.empty = currentLang === "hy"
    ? "Ընտրիր բացվածքը և բացիր քարտերը։ Քարտերը կհայտնվեն իրական բացվածքի ձևով։"
    : "Choose a spread and draw. The cards will appear in the real spread shape.";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = text(node.dataset.i18n);
  });
  if (!currentDrawn.length) {
    readingTitle.textContent = text("selectAndDraw");
    readingMeta.textContent = text("noCards");
    interpretationList.innerHTML = `<p>${text("drawToExplain")}</p>`;
    synthesisText.textContent = text("defaultSynthesis");
  }
}

function renderTutorial() {
  tutorialContent.innerHTML = tutorialSteps[currentLang].map((step, index) => `
    <article class="tutorial-card">
      <span>${index + 1}</span>
      <h3>${step[0]}</h3>
      <p>${step[1]}</p>
    </article>
  `).join("");
}

function renderSpreadInfo() {
  const spread = localizedSpread(selectedSpread());
  spreadInfo.innerHTML = `
    <h2>${spread.name}</h2>
    <p>${spread.classic}</p>
    <p><strong>${text("bestFor")}</strong> ${spread.bestFor}</p>
    <h3>${text("positions")}</h3>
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
        <strong>${localizedSpread(spread).name}</strong>
        <span>${spread.positions.length} ${text("cards")}</span>
      </span>
    </button>
  `).join("");
}

function sentenceForPosition(card, position) {
  if (currentLang === "hy") {
    const cardForce = card.arcana === "major" ? "խոշոր կյանքի օրինաչափություն" : `գործնական ${card.suit.toLowerCase()} ազդեցություն`;
    return `Այս դիրքում ${card.name} քարտը ասում է, որ «${position.description}» թեման գունավորվում է հետևյալ էներգիայով՝ ${card.keywords}։ Այն գործում է որպես ${cardForce}. ${card.meaning}`;
  }

  const cardForce = card.arcana === "major"
    ? "a major life pattern"
    : `a practical ${card.suit.toLowerCase()} influence`;

  return `In this position, ${card.name} says that ${position.description.toLowerCase()} is colored by ${card.keywords}. It acts as ${cardForce}: ${card.meaning}`;
}

function boardArea(spreadId, positionIndex) {
  if (spreadId === "celtic-cross" && positionIndex === 2) return "p1";
  return `p${positionIndex}`;
}

function cardFace(card) {
  const deckMode = selectedTarotDeck();
  if (deckMode === "oracle") {
    return `
      <div class="oracle-card" role="img" aria-label="${card.name} text tarot card">
        <span>${card.suit}</span>
        <strong>${card.marseilleName}</strong>
        <small>${card.keywords}</small>
      </div>
    `;
  }
  return `<img src="${imageUrl(card.image)}" alt="${card.name} Marseille Tarot card" loading="lazy" />`;
}

function cardThumb(card) {
  const deckMode = selectedTarotDeck();
  if (deckMode === "oracle") {
    return `<span class="reading-thumb oracle-thumb">${card.marseilleName}</span>`;
  }
  return `<img class="reading-thumb" src="${imageUrl(card.image)}" alt="${card.name} Marseille Tarot card" loading="lazy" />`;
}

function renderReading() {
  const baseSpread = selectedSpread();
  const spread = localizedSpread(baseSpread);
  const availableDeck = selectedDeck();
  if (currentDrawn.length !== spread.positions.length) {
    currentDrawn = shuffle(availableDeck).slice(0, spread.positions.length);
  }
  const drawn = currentDrawn;
  const deckMode = availableDeck.length === majorArcana.length ? text("majorOnly") : text("fullDeck");

  readingTitle.textContent = spread.name;
  readingMeta.textContent = `${drawn.length} ${text("cardsDrawn")} ${deckMode}.`;

  cardsGrid.className = `spread-board spread-${baseSpread.id}`;
  cardsGrid.innerHTML = drawn.map((card, index) => {
    const localized = localizedCard(card);
    const position = spread.positions[index];
    return `
      <article
        class="spread-card"
        data-spread="${baseSpread.id}"
        data-position="${position.index}"
        style="--area: ${boardArea(baseSpread.id, position.index)}; --delay: ${index * 360}ms"
        tabindex="0"
        aria-label="${position.index}. ${position.name}: ${localized.name}"
      >
        <div class="card-frame">
          <span class="position-badge">${position.index}</span>
          ${cardFace(localized)}
          <p class="mini-label">
            ${position.name}
            <span class="mini-card-name">${localized.marseilleName}</span>
          </p>
          <div class="card-inline-info" aria-hidden="true">
            <p class="position-name">${position.index}. ${position.name}</p>
            <h3>${localized.marseilleName}</h3>
            <p><strong>${text("cardMeaning")}:</strong> ${localized.meaning}</p>
            <p><strong>${text("exactPosition")}:</strong> ${sentenceForPosition(localized, position)}</p>
          </div>
        </div>
      </article>
    `;
  }).join("");

  interpretationList.innerHTML = drawn.map((card, index) => {
    const localized = localizedCard(card);
    const position = spread.positions[index];
    return `
      <article class="reading-card">
        <span class="reading-number">${position.index}</span>
        ${cardThumb(localized)}
        <div class="reading-copy">
          <p class="position-name">${position.name}</p>
          <h3 class="card-title">${localized.marseilleName}</h3>
          <p class="card-text"><strong>${text("cardMeaning")}:</strong> ${localized.meaning}</p>
          <p class="position-meaning"><strong>${text("exactPosition")}:</strong> ${sentenceForPosition(localized, position)}</p>
        </div>
      </article>
    `;
  }).join("");

  synthesisText.textContent = buildSynthesis(spread, drawn.map(localizedCard));
}

function drawWithOracleAnimation() {
  currentDrawn = [];
  drawButton.disabled = true;
  setRandomQuote(tableLoaderQuote);
  tableOracleLoader.hidden = false;
  spreadStage.classList.add("is-loading");
  cardsGrid.className = `spread-board spread-${selectedSpread().id}`;
  cardsGrid.innerHTML = "";

  window.setTimeout(() => {
    renderReading();
    tableOracleLoader.hidden = true;
    spreadStage.classList.remove("is-loading");
    drawButton.disabled = false;
  }, 1850);
}

function resetReadingSurface() {
  currentDrawn = [];
  cardsGrid.className = "spread-board spread-empty";
  cardsGrid.innerHTML = "";
  readingTitle.textContent = localizedSpread(selectedSpread()).name;
  readingMeta.textContent = text("noCards");
  interpretationList.innerHTML = `<p>${text("drawToExplain")}</p>`;
  synthesisText.textContent = text("defaultSynthesis");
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

  if (currentLang === "hy") {
    const arcanaTone = majors >= Math.ceil(drawn.length / 2)
      ? "Մեծ Արկանները գերակշռում են, ուստի ընթերցումը ցույց է տալիս կյանքի ավելի մեծ դաս, ոչ թե անցողիկ տրամադրություն։"
      : "Փոքր Արկաններն ակտիվ են, ուստի պատասխանը հիմնականում գործնական է և կարող է փոխվել ընտրություններով, սովորություններով ու ժամանակով։";
    const suitTone = dominantSuit
      ? `Ամենաուժեղ փոքր նշանը ${dominantSuit[0]}ն է, որը շեշտում է ${drawn.find((card) => card.suit === dominantSuit[0])?.keywords || "գործնական թեմաներ"}։`
      : "Քանի որ հայտնվել են միայն Մեծ Արկաններ, բացվածքը խոսում է արխետիպերով և շրջադարձային պահերով։";
    const bridge = middleCards
      ? `Բացվածքի միջին մասը անցնում է ${middleCards} քարտերի միջով՝ ցույց տալով առաջին և վերջին քարտերի միջև գործող ընթացքը։`
      : "Բացվածքը ուղիղ է, ուստի պատմության հիմնական ծանրությունը առաջին և վերջին քարտերի վրա է։";

    return `${spread.name}ը սկսվում է ${first.name} քարտով, այսինքն՝ հարցը բացվում է հետևյալ էներգիայով՝ ${first.keywords}։ Այն ավարտվում է ${last.name} քարտով՝ ցույց տալով ${last.keywords} ուղղությունը։ ${bridge} ${arcanaTone} ${suitTone}`;
  }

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
  setRandomQuote(preloaderQuote);
  setRandomQuote(tableLoaderQuote);
  applyStaticLanguage();
  renderSpreadPicker();

  spreadPicker.addEventListener("click", (event) => {
    const option = event.target.closest(".spread-option");
    if (!option) return;

    activeSpreadId = option.dataset.spreadId;
    renderSpreadPicker();
    renderSpreadInfo();
    resetReadingSurface();
  });
  drawButton.addEventListener("click", () => {
    drawWithOracleAnimation();
  });
  document.querySelectorAll("input[name='deckMode']").forEach((input) => {
    input.addEventListener("change", () => {
      resetReadingSurface();
    });
  });
  document.querySelectorAll("input[name='tarotDeckMode']").forEach((input) => {
    input.addEventListener("change", () => {
      if (currentDrawn.length) renderReading();
    });
  });
  document.querySelectorAll("input[name='languageMode']").forEach((input) => {
    input.addEventListener("change", () => {
      currentLang = input.value;
      applyStaticLanguage();
      renderTutorial();
      renderSpreadPicker();
      renderSpreadInfo();
      if (currentDrawn.length) renderReading();
    });
  });

  renderSpreadInfo();
  renderNotes();
  renderTutorial();
}

init();
