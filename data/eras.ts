export type Era = {
  id: string;
  range: string;
  eyebrow: string;
  title: string;
  body: string[];
  facts: { label: string; value: string }[];
  palette: "terracotta" | "indigo" | "indigoGold" | "sepia" | "flag" | "flagDeep";
};

export const eras: Era[] = [
  {
    id: "indus",
    range: "c. 2500 – 1900 BCE",
    eyebrow: "Stratum I",
    title: "The Indus Valley Civilization",
    body: [
      "Along the banks of the Indus, cities rose with a precision that still unsettles archaeologists: streets laid out on a grid, covered drains running beneath every home, and a script no one has yet deciphered. Mohenjo-daro and Harappa were among the largest urban settlements of the ancient world, home to bathhouses, granaries, and a trade network reaching as far as Mesopotamia.",
      "There is no evidence of palaces or temples dominating these cities — no clear seat of a king. What survives instead are thousands of small carved seals, each stamped with an animal and a line of symbols, likely used to mark goods moving through a vast, orderly economy.",
    ],
    facts: [
      { label: "Key sites", value: "Mohenjo-daro, Harappa" },
      { label: "Population at peak", value: "est. 40,000+ at Mohenjo-daro" },
      { label: "Script", value: "Undeciphered to this day" },
    ],
    palette: "terracotta",
  },
  {
    id: "gandhara",
    range: "c. 1500 BCE – 300 CE",
    eyebrow: "Stratum II",
    title: "Vedic Migrations, Persian Rule & Gandhara",
    body: [
      "As the Indus cities faded, new peoples moved into the plains, bringing with them the early hymns that would become the Vedas. Centuries later, the region fell under the Achaemenid Persian Empire, then briefly under Alexander of Macedon, whose armies turned back at the Beas River in 326 BCE.",
      "What followed was a extraordinary synthesis. Under the Mauryas and later the Kushans, the city of Taxila became one of antiquity's great centers of learning, and the Gandhara region produced a school of Buddhist art that fused Greek sculptural form with South Asian subject matter — Buddhas carved with the drapery of Apollo.",
    ],
    facts: [
      { label: "Learning center", value: "Taxila (Takshashila)" },
      { label: "Art movement", value: "Gandhara school, Greco-Buddhist" },
      { label: "Emperor of note", value: "Ashoka the Great, Mauryan Empire" },
    ],
    palette: "indigo",
  },
  {
    id: "islam",
    range: "711 – 1526 CE",
    eyebrow: "Stratum III",
    title: "The Arrival of Islam & the Sultanates",
    body: [
      "In 711 CE, a young general named Muhammad bin Qasim led an Umayyad force into Sindh, establishing the first durable Muslim presence in South Asia. Over the following centuries, waves of Turkic, Afghan, and Central Asian dynasties — Ghaznavids, Ghurids, and eventually the Delhi Sultanate — extended Islamic rule across the northern subcontinent.",
      "Trade, Sufi missionaries, and successive migrations wove Islam into the region's fabric alongside its older traditions. Cities like Multan and Uch grew into major centers of Sufi learning, their shrines still drawing pilgrims today.",
    ],
    facts: [
      { label: "First conquest", value: "Sindh, 711 CE" },
      { label: "General", value: "Muhammad bin Qasim" },
      { label: "Sufi centers", value: "Multan, Uch Sharif" },
    ],
    palette: "indigo",
  },
  {
    id: "mughal",
    range: "1526 – 1857 CE",
    eyebrow: "Stratum IV",
    title: "The Mughal Empire",
    body: [
      "Babur's victory at Panipat in 1526 opened three centuries of Mughal rule, an empire that would eventually stretch across nearly the entire subcontinent. Its emperors built in a language of red sandstone and white marble — the Lahore Fort, the Shalimar Gardens, the Badshahi Mosque — monuments that still define the skyline of Lahore.",
      "Under Akbar, the empire pursued religious dialogue and administrative reform; under Shah Jahan, it reached its architectural peak. By the 18th century, though, Mughal authority had fractured into regional powers, leaving an opening that the British East India Company would exploit.",
    ],
    facts: [
      { label: "Founder", value: "Babur, 1526" },
      { label: "Architectural legacy", value: "Lahore Fort, Badshahi Mosque" },
      { label: "Decline", value: "Fragmented through the 18th century" },
    ],
    palette: "indigoGold",
  },
  {
    id: "raj",
    range: "1858 – 1947 CE",
    eyebrow: "Stratum V",
    title: "The British Raj & the Freedom Movement",
    body: [
      "After the 1857 uprising, the British Crown took direct control from the East India Company, governing the subcontinent as the Raj for nearly a century. Railways, canals, and a new administrative class reshaped the region even as colonial rule extracted its resources and deepened political divisions.",
      "By the early 20th century, a distinct political movement had emerged among South Asian Muslims. The All-India Muslim League, and its most consequential leader, Muhammad Ali Jinnah, argued that Muslims required their own homeland to safeguard their political future. The 1940 Lahore Resolution formalized that demand.",
    ],
    facts: [
      { label: "Direct Crown rule begins", value: "1858" },
      { label: "Muslim League founded", value: "1906" },
      { label: "Lahore Resolution", value: "23 March 1940" },
    ],
    palette: "sepia",
  },
  {
    id: "partition",
    range: "1947",
    eyebrow: "Stratum VI",
    title: "Partition & Independence",
    body: [
      "On 14 August 1947, Pakistan came into being as an independent nation — the first modern state founded explicitly as a homeland for South Asian Muslims. Independence arrived alongside Partition: the hurried drawing of a border by a commission that had never before set foot in the region, and one of the largest forced migrations in human history.",
      "An estimated ten to twenty million people crossed the new border in both directions; the accompanying violence claimed hundreds of thousands of lives. Muhammad Ali Jinnah became Pakistan's first Governor-General, a founding figure remembered as Quaid-e-Azam, 'Great Leader.'",
    ],
    facts: [
      { label: "Independence", value: "14 August 1947" },
      { label: "Founder", value: "Muhammad Ali Jinnah, Quaid-e-Azam" },
      { label: "Migration", value: "Among the largest in recorded history" },
    ],
    palette: "flag",
  },
  {
    id: "modern",
    range: "1947 – Present",
    eyebrow: "Stratum VII",
    title: "The Modern Republic",
    body: [
      "The decades since independence have been marked by both strain and resilience: the drafting of three constitutions, cycles of civilian and military government, and the 1971 war that led to the separation of East Pakistan as independent Bangladesh. In 1998, Pakistan conducted its first nuclear tests, becoming the seventh nation to publicly demonstrate the capability.",
      "Today Pakistan is home to more than 240 million people, a young and rapidly urbanizing population, and a cultural output — in film, music, literature, and increasingly technology — that continues to reach far beyond its borders. The story that began at Mohenjo-daro is still being written.",
    ],
    facts: [
      { label: "1971", value: "Separation of Bangladesh" },
      { label: "1998", value: "First nuclear tests" },
      { label: "Population today", value: "240 million+" },
    ],
    palette: "flagDeep",
  },
];
