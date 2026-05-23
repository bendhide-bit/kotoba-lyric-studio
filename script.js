const form = document.querySelector("#lyricForm");
const keywordsEl = document.querySelector("#keywords");
const genreEl = document.querySelector("#genre");
const moodEl = document.querySelector("#mood");
const voiceEl = document.querySelector("#voice");
const lengthEl = document.querySelector("#length");
const titleEl = document.querySelector("#songTitle");
const outputEl = document.querySelector("#lyricsOutput");
const chipsEl = document.querySelector("#keywordChips");
const statusEl = document.querySelector("#status");
const sectionListEl = document.querySelector("#sectionList");
const sectionPickerEl = document.querySelector("#sectionPicker");
const copyBtn = document.querySelector("#copyBtn");
const downloadBtn = document.querySelector("#downloadBtn");
const clearBtn = document.querySelector("#clearBtn");
const surpriseBtn = document.querySelector("#surpriseBtn");
const resetStructureBtn = document.querySelector("#resetStructureBtn");
const addSectionBtn = document.querySelector("#addSectionBtn");
const duplicateVerseBtn = document.querySelector("#duplicateVerseBtn");
const insertShortIntroBtn = document.querySelector("#insertShortIntroBtn");
const clearKeywordsBtn = document.querySelector("#clearKeywordsBtn");

const sectionTemplates = {
  intro: { baseId: "intro", tag: "intro", label: "Intro" },
  verse1: { baseId: "verse1", tag: "Verse 1", label: "Verse 1" },
  prechorus: { baseId: "prechorus", tag: "Prechorus", label: "Prechorus" },
  chorus: { baseId: "chorus", tag: "Chorus", label: "Chorus" },
  verse2: { baseId: "verse2", tag: "Verse 2", label: "Verse 2" },
  shortIntro: { baseId: "shortIntro", tag: "Short Intro", label: "Short Intro" },
  postChorus: {
    baseId: "postChorus",
    tag: "Post-Chorus Instrumental",
    label: "Post-Chorus Instrumental",
  },
  guitar: {
    baseId: "guitar",
    tag: "interlude - Guitar solo",
    label: "Guitar Solo",
  },
  bridge: { baseId: "bridge", tag: "Bridge", label: "Bridge" },
  finalChorus: { baseId: "finalChorus", tag: "Final Chorus", label: "Final Chorus" },
  end: { baseId: "end", tag: "end", label: "End" },
};

const defaultSectionIds = [
  "intro",
  "verse1",
  "prechorus",
  "chorus",
  "verse2",
  "guitar",
  "bridge",
  "finalChorus",
  "end",
];

let sectionCounter = 0;
let sectionOrder = defaultSectionIds.map((id) => createSection(id));

const genreBanks = {
  citypop: {
    groove: ["ネオン", "夜風", "海岸線", "FM", "アスファルト"],
    endings: ["少しだけ大人になる", "知らない街まで走る", "明日の色を探す"],
    sound: "透明なシンセと跳ねるベース",
  },
  rock: {
    groove: ["アンプ", "火花", "非常階段", "錆びたフェンス", "鼓動"],
    endings: ["声が枯れても叫ぶ", "壊れた空を蹴る", "まだ終われないと笑う"],
    sound: "歪んだギターと前のめりのドラム",
  },
  ballad: {
    groove: ["雨音", "窓辺", "手紙", "ため息", "遠い灯り"],
    endings: ["やさしい嘘をほどく", "名前をそっと抱く", "涙の先で眠る"],
    sound: "静かなピアノと広いリバーブ",
  },
  hiphop: {
    groove: ["路地", "ビート", "スニーカー", "終電", "街灯"],
    endings: ["韻より先に本音を置く", "ポケットの夢を鳴らす", "迷いも全部フロウにする"],
    sound: "乾いたキックと低いベース",
  },
  folk: {
    groove: ["夕焼け", "坂道", "古いギター", "台所", "土の匂い"],
    endings: ["小さな約束を歌う", "帰り道に花が咲く", "不器用なまま歩く"],
    sound: "生ギターと近い息づかい",
  },
};

const moodBanks = {
  bittersweet: ["届きそうで届かない", "笑うほど胸が痛い", "忘れたふりで覚えてる"],
  hopeful: ["ここからまた始まる", "光は遅れてやってくる", "転んだ跡が地図になる"],
  lonely: ["誰もいない駅で", "言葉だけが余って", "影を連れて歩いた"],
  bright: ["スキップみたいな朝に", "空が拍手している", "笑い声が跳ねる"],
  dreamy: ["眠る街を泳いで", "月の裏側で待ち合わせ", "記憶が星座になる"],
};

const voiceMap = {
  first: { subject: "僕は", possessive: "僕の", object: "僕を", partner: "君" },
  you: { subject: "君は", possessive: "君の", object: "君を", partner: "僕" },
  we: { subject: "僕らは", possessive: "僕らの", object: "僕らを", partner: "未来" },
};

const samplePrompts = [
  "朝焼け, コーヒー, まだ好き",
  "終電, スニーカー, 約束",
  "雨, 透明, 帰り道",
  "夏の匂い, ラジオ, 逃避行",
];

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function parseKeywords(value) {
  return value
    .split(/[\n,、\s]+/)
    .map((word) => word.trim())
    .filter(Boolean)
    .slice(0, 10);
}

function createSection(baseId, selected = true) {
  const template = sectionTemplates[baseId];
  sectionCounter += 1;
  return {
    ...template,
    id: `${baseId}-${sectionCounter}`,
    selected,
  };
}

function renderSectionPicker() {
  sectionPickerEl.innerHTML = Object.values(sectionTemplates)
    .map((section) => `<option value="${section.baseId}">[${section.tag}]</option>`)
    .join("");
}

function renderSections() {
  sectionListEl.innerHTML = "";
  sectionOrder.forEach((section, index) => {
    const row = document.createElement("div");
    row.className = "section-row";
    row.dataset.id = section.id;

    row.innerHTML = `
      <label class="section-toggle">
        <input type="checkbox" ${section.selected ? "checked" : ""} />
        <span>[${section.tag}]</span>
      </label>
      <div class="section-actions" aria-label="${section.label}の操作">
        <button type="button" data-action="clone" title="複製" aria-label="複製">複製</button>
        <button type="button" data-action="up" ${index === 0 ? "disabled" : ""} title="上へ" aria-label="上へ">↑</button>
        <button type="button" data-action="down" ${index === sectionOrder.length - 1 ? "disabled" : ""} title="下へ" aria-label="下へ">↓</button>
      </div>
    `;

    sectionListEl.append(row);
  });
}

function selectedSections() {
  return sectionOrder.filter((section) => section.selected);
}

function lineCountFor(sectionId, length) {
  const table = {
    short: {
      intro: 1,
      verse1: 4,
      prechorus: 2,
      chorus: 4,
      verse2: 4,
      shortIntro: 1,
      postChorus: 1,
      guitar: 1,
      bridge: 2,
      finalChorus: 4,
      end: 1,
    },
    medium: {
      intro: 2,
      verse1: 4,
      prechorus: 4,
      chorus: 6,
      verse2: 4,
      shortIntro: 1,
      postChorus: 1,
      guitar: 1,
      bridge: 4,
      finalChorus: 6,
      end: 2,
    },
    long: {
      intro: 2,
      verse1: 6,
      prechorus: 4,
      chorus: 8,
      verse2: 6,
      shortIntro: 2,
      postChorus: 1,
      guitar: 1,
      bridge: 4,
      finalChorus: 8,
      end: 2,
    },
  };
  return table[length][sectionId] ?? 4;
}

function makeTitle(keywords, mood) {
  const center = keywords[0] || "未完成";
  const tail = {
    bittersweet: "のあとで",
    hopeful: "のはじまり",
    lonely: "だけが知ってる",
    bright: "日和",
    dreamy: "彗星",
  }[mood];
  return `「${center}${tail}」`;
}

function normalizedPart(sectionId) {
  if (sectionId === "verse2") return "verse1";
  if (sectionId === "finalChorus") return "chorus";
  return sectionId;
}

function buildLine(sectionId, context, index) {
  const { keywords, genre, mood, voice } = context;
  const bank = genreBanks[genre];
  const keyword = keywords[index % keywords.length] || pick(bank.groove);
  const support = pick([...keywords, ...bank.groove].filter(Boolean));
  const feeling = pick(moodBanks[mood]);
  const ending = pick(bank.endings);
  const v = voiceMap[voice];
  const part = normalizedPart(sectionId);

  const patterns = {
    intro: [
      `${bank.sound}、${keyword}の余韻から始まる`,
      `${support}が遠くで揺れて ${feeling}`,
    ],
    shortIntro: [
      `${keyword}のフレーズだけが短く戻ってくる`,
      `${bank.sound}、次の場面へつなぐ短いイントロ`,
    ],
    verse1: [
      `${keyword}をポケットにしまって ${v.subject}駅へ急ぐ`,
      `${support}の匂いがして ${feeling}`,
      `言えなかった一言が ${keyword}みたいに光る`,
      `${v.possessive}影を追い越して ${ending}`,
      `${support}越しに見えた空 まだ名前もないまま`,
      `${v.partner}の声を探して また同じ角を曲がる`,
    ],
    prechorus: [
      `${keyword}がほどけるたび 呼吸のテンポが変わる`,
      `${v.object}呼ぶ声だけが ${support}に混ざってく`,
      `間違いだらけの地図でも ${feeling}`,
      `あと一歩の沈黙を ${ending}`,
    ],
    chorus: [
      `${keyword}よ ${support}よ ${v.possessive}胸で鳴れ`,
      `${feeling} それでも手を伸ばす`,
      `何度でも ${keyword}から歌に変えて`,
      `${v.subject}ここで ${ending}`,
      `消えないメロディーを 夜の向こうへ飛ばそう`,
      `${support}が滲んでも まだ愛と呼べるなら`,
      `もっと強く ${keyword}の名前を響かせて`,
      `最後の光まで ${v.subject}離さない`,
    ],
    guitar: [
      `${keyword}と${support}をなぞる、感情的なギターソロ`,
      `${feeling}、高く伸びるギターソロ`,
    ],
    postChorus: [
      `${keyword}のフックを残す短いインスト`,
      `${support}の余韻で次のヴァースへつなぐ`,
    ],
    bridge: [
      `もしも ${keyword}が嘘でも この痛みは本当で`,
      `${support}の隙間から 新しい朝が覗いた`,
      `さよならに似たリズムで ${v.subject}歩き出す`,
      `${feeling} その先で ${ending}`,
    ],
    end: [
      `${keyword}の余韻だけ残して 静かに終わる`,
      `${support}が消えるまで ${v.subject}歌っている`,
    ],
  };

  return pick(patterns[part]);
}

function generateLyrics() {
  const keywords = parseKeywords(keywordsEl.value);
  if (!keywords.length) {
    statusEl.textContent = "まずは単語をひとつ以上入れてください。";
    keywordsEl.focus();
    return;
  }

  const sections = selectedSections();
  if (!sections.length) {
    statusEl.textContent = "Suno構成から少なくとも1つ選んでください。";
    return;
  }

  const context = {
    keywords,
    genre: genreEl.value,
    mood: moodEl.value,
    voice: voiceEl.value,
  };
  const lyrics = sections
    .map((section) => {
      const lines = Array.from({ length: lineCountFor(section.baseId, lengthEl.value) }, (_, index) =>
        buildLine(section.baseId, context, index),
      );
      return `[${section.tag}]\n${lines.join("\n")}`;
    })
    .join("\n\n");

  titleEl.textContent = makeTitle(keywords, moodEl.value);
  outputEl.value = lyrics;
  renderChips(keywords);
  statusEl.textContent = "Sunoに貼りやすいタグ付き下書きができました。";
}

function renderChips(keywords) {
  chipsEl.innerHTML = "";
  keywords.forEach((keyword) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = keyword;
    chipsEl.append(chip);
  });
}

async function copyLyrics() {
  const text = `${titleEl.textContent}\n\n${outputEl.value}`;
  try {
    await navigator.clipboard.writeText(text);
    statusEl.textContent = "Suno用の歌詞をコピーしました。";
  } catch {
    outputEl.select();
    document.execCommand("copy");
    statusEl.textContent = "出力欄の内容をコピーしました。";
  }
}

function downloadLyrics() {
  const text = `${titleEl.textContent}\n\n${outputEl.value}`;
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "suno-lyrics-draft.txt";
  anchor.click();
  URL.revokeObjectURL(url);
}

function resetStructure() {
  sectionOrder = defaultSectionIds.map((id) => createSection(id));
  renderSections();
  statusEl.textContent = "Suno構成を初期状態に戻しました。";
}

function addSection(baseId, index = sectionOrder.length) {
  sectionOrder.splice(index, 0, createSection(baseId));
  renderSections();
}

function insertAfterFirst(baseIdToFind, baseIdToInsert) {
  const index = sectionOrder.findIndex((section) => section.baseId === baseIdToFind);
  addSection(baseIdToInsert, index === -1 ? sectionOrder.length : index + 1);
}

sectionListEl.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const row = button.closest(".section-row");
  const index = sectionOrder.findIndex((section) => section.id === row.dataset.id);
  if (button.dataset.action === "clone") {
    addSection(sectionOrder[index].baseId, index + 1);
    statusEl.textContent = `[${sectionOrder[index + 1].tag}]を複製しました。`;
    return;
  }

  const direction = button.dataset.action === "up" ? -1 : 1;
  const nextIndex = index + direction;
  if (nextIndex < 0 || nextIndex >= sectionOrder.length) return;

  [sectionOrder[index], sectionOrder[nextIndex]] = [sectionOrder[nextIndex], sectionOrder[index]];
  renderSections();
});

sectionListEl.addEventListener("change", (event) => {
  if (event.target.type !== "checkbox") return;
  const row = event.target.closest(".section-row");
  const section = sectionOrder.find((item) => item.id === row.dataset.id);
  section.selected = event.target.checked;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  generateLyrics();
});

copyBtn.addEventListener("click", copyLyrics);
downloadBtn.addEventListener("click", downloadLyrics);
resetStructureBtn.addEventListener("click", resetStructure);
clearKeywordsBtn.addEventListener("click", () => {
  keywordsEl.value = "";
  chipsEl.innerHTML = "";
  keywordsEl.focus();
  statusEl.textContent = "入れたい単語を空にしました。";
});
addSectionBtn.addEventListener("click", () => {
  addSection(sectionPickerEl.value);
  statusEl.textContent = `[${sectionTemplates[sectionPickerEl.value].tag}]を末尾に追加しました。`;
});
duplicateVerseBtn.addEventListener("click", () => {
  let verseIndex = -1;
  sectionOrder.forEach((section, index) => {
    if (section.baseId === "verse1") verseIndex = index;
  });
  addSection("verse1", verseIndex === -1 ? sectionOrder.length : verseIndex + 1);
  statusEl.textContent = "[Verse 1]をもう一度歌う構成にしました。";
});
insertShortIntroBtn.addEventListener("click", () => {
  insertAfterFirst("chorus", "shortIntro");
  statusEl.textContent = "1番サビの後ろに[Short Intro]を入れました。";
});

clearBtn.addEventListener("click", () => {
  titleEl.textContent = "まだ白紙のページ";
  outputEl.value = "ここにSuno用の歌詞が生成されます。";
  chipsEl.innerHTML = "";
  statusEl.textContent = "クリアしました。";
});

surpriseBtn.addEventListener("click", () => {
  keywordsEl.value = pick(samplePrompts);
  genreEl.value = pick(Object.keys(genreBanks));
  moodEl.value = pick(Object.keys(moodBanks));
  generateLyrics();
});

renderSectionPicker();
renderSections();
