/* Copyright (c) 2026 Tammy Richards. All Rights Reserved. */

/* ===================================
   ENVISION & BECOME 2027
   Vision Board, Faith Sanctuary, Resolutions, Diary & Progress Dashboard
=================================== */

const wordOfYearDisplay = document.querySelector("#word-of-year-display");
const wordMeaningDisplay = document.querySelector("#word-meaning-display");
const editWordBtn = document.querySelector("#edit-word-btn");
const wordOfYearForm = document.querySelector("#word-of-year-form");
const wordOfYearInput = document.querySelector("#word-of-year-input");
const wordMeaningInput = document.querySelector("#word-meaning-input");
const cancelWordBtn = document.querySelector("#cancel-word-btn");

const activeAffirmationText = document.querySelector(
  "#active-affirmation-text",
);
const nextAffirmationBtn = document.querySelector("#next-affirmation-btn");
const toggleAffirmationFormBtn = document.querySelector(
  "#toggle-affirmation-form-btn",
);
const affirmationForm = document.querySelector("#affirmation-form");
const newAffirmationInput = document.querySelector("#new-affirmation-input");
const cancelAffirmationBtn = document.querySelector("#cancel-affirmation-btn");

const visionTimeframeTabs = document.querySelector("#vision-timeframe-tabs");
const visionMonthSelect = document.querySelector("#vision-month-select");
const toggleCollageViewBtn = document.querySelector("#toggle-collage-view-btn");
const masterBoardFileInput = document.querySelector("#master-board-file");
const removeMasterBoardBtn = document.querySelector("#remove-master-board-btn");
const masterBoardDisplay = document.querySelector("#master-board-display");
const masterBoardImg = document.querySelector("#master-board-img");
const visionCategoryFilters = document.querySelector(
  "#vision-category-filters",
);

const visionEmpty = document.querySelector("#vision-empty");
const visionEmptyTitle = document.querySelector("#vision-empty-title");
const visionList = document.querySelector("#vision-list");
const visionCount = document.querySelector("#vision-count");
const visionAchievedSub = document.querySelector("#vision-achieved-sub");
const addVisionBtn = document.querySelector("#add-vision-btn");
const visionForm = document.querySelector("#vision-form");
const cancelVisionBtn = document.querySelector("#cancel-vision-btn");

const visionTitleInput = document.querySelector("#vision-title");
const visionCaptionInput = document.querySelector("#vision-caption");
const visionBoardScopeInput = document.querySelector("#vision-board-scope");
const visionCategoryInput = document.querySelector("#vision-category");
const visionCustomCategoryGroup = document.querySelector(
  "#vision-custom-category-group",
);
const visionCustomCategoryInput = document.querySelector(
  "#vision-custom-category-input",
);
const visionStatusInput = document.querySelector("#vision-status");
const visionTargetInput = document.querySelector("#vision-target");
const addGallerySlotBtn = document.querySelector("#add-gallery-slot-btn");
const visionMediaSlots = document.querySelector("#vision-media-slots");

const faithBibleCount = document.querySelector("#faith-bible-count");
const faithFastCount = document.querySelector("#faith-fast-count");
const faithPrayerCount = document.querySelector("#faith-prayer-count");
const faithAnsweredCount = document.querySelector("#faith-answered-count");
const faithTabs = document.querySelector("#faith-tabs");

const bibleForm = document.querySelector("#bible-form");
const showBibleFormBtn = document.querySelector("#show-bible-form");
const cancelBibleBtn = document.querySelector("#cancel-bible-btn");
const biblePassageInput = document.querySelector("#bible-passage");
const bibleDateInput = document.querySelector("#bible-date");
const bibleVerseInput = document.querySelector("#bible-verse");
const bibleNotesInput = document.querySelector("#bible-notes");
const bibleList = document.querySelector("#bible-list");

const fastingForm = document.querySelector("#fasting-form");
const showFastFormBtn = document.querySelector("#show-fast-form");
const cancelFastBtn = document.querySelector("#cancel-fast-btn");
const fastTypeInput = document.querySelector("#fast-type");
const customFastTypeGroup = document.querySelector("#custom-fast-type-group");
const customFastTypeInput = document.querySelector("#custom-fast-type-input");
const fastPurposeInput = document.querySelector("#fast-purpose");
const customFastPurposeGroup = document.querySelector(
  "#custom-fast-purpose-group",
);
const customFastPurposeInput = document.querySelector(
  "#custom-fast-purpose-input",
);
const fastDatesInput = document.querySelector("#fast-dates");
const fastStatusInput = document.querySelector("#fast-status");
const fastPrayerFocusInput = document.querySelector("#fast-prayer-focus");
const fastingList = document.querySelector("#fasting-list");

const prayerCategoryFilters = document.querySelector(
  "#prayer-category-filters",
);
const prayerForm = document.querySelector("#prayer-form");
const showPrayerFormBtn = document.querySelector("#show-prayer-form");
const cancelPrayerBtn = document.querySelector("#cancel-prayer-btn");
const prayerTitleInput = document.querySelector("#prayer-title");
const prayerCategoryInput = document.querySelector("#prayer-category");
const customPrayerCatGroup = document.querySelector("#custom-prayer-cat-group");
const customPrayerCatInput = document.querySelector("#custom-prayer-cat-input");
const prayerDetailsInput = document.querySelector("#prayer-details");
const prayerList = document.querySelector("#prayer-list");

const testimonyForm = document.querySelector("#testimony-form");
const showTestimonyFormBtn = document.querySelector("#show-testimony-form");
const cancelTestimonyBtn = document.querySelector("#cancel-testimony-btn");
const testimonyTitleInput = document.querySelector("#testimony-title");
const testimonyCategoryInput = document.querySelector("#testimony-category");
const testimonyStoryInput = document.querySelector("#testimony-story");
const testimonyList = document.querySelector("#testimony-list");

const resolutionForm = document.querySelector("#resolution-form");
const showFormButton = document.querySelector("#show-resolution-form");
const cancelButton = document.querySelector("#cancel-resolution-btn");
const resolutionList = document.querySelector("#resolution-list");
const resolutionEmpty = document.querySelector("#resolution-empty");
const resolutionCount = document.querySelector("#resolution-count");
const resolutionDoneSub = document.querySelector("#resolution-done-sub");
const progressPercent = document.querySelector("#progress-percent");
const categoryFilters = document.querySelector("#category-filters");

const titleInput = document.querySelector("#res-title");
const whyInput = document.querySelector("#res-why");
const categoryInput = document.querySelector("#res-category");
const customCategoryGroup = document.querySelector("#custom-category-group");
const customCategoryInput = document.querySelector("#custom-category-input");

const monthGrid = document.querySelector("#month-grid");
const diaryWorkspace = document.querySelector("#diary-workspace");
const diaryMonthTitle = document.querySelector("#diary-month-title");
const closeDiaryBtn = document.querySelector("#close-diary-btn");
const diaryTabs = document.querySelector("#diary-tabs");
const diarySearchInput = document.querySelector("#diary-search");
const showDiaryFormBtn = document.querySelector("#show-diary-form");
const diaryForm = document.querySelector("#diary-form");
const cancelDiaryBtn = document.querySelector("#cancel-diary-btn");
const diaryEntriesList = document.querySelector("#diary-entries-list");

const diaryCadenceInput = document.querySelector("#diary-cadence");
const diaryPeriodInput = document.querySelector("#diary-period");
const diaryResolutionInput = document.querySelector("#diary-resolution");
const customFocusGroup = document.querySelector("#custom-focus-group");
const customFocusInput = document.querySelector("#custom-focus-input");
const diaryMoodInput = document.querySelector("#diary-mood");
const customMoodGroup = document.querySelector("#custom-mood-group");
const customMoodInput = document.querySelector("#custom-mood-input");
const diaryWinsInput = document.querySelector("#diary-wins");
const diaryLessonsInput = document.querySelector("#diary-lessons");

const progressDashboardGrid = document.querySelector(
  "#progress-dashboard-grid",
);

function formatDate(dateObj) {
  const d = dateObj || new Date();
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function compressImageFile(file, maxWidth) {
  const limitWidth = maxWidth || 680;
  return new Promise(function (resolve, reject) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = new Image();
      img.onload = function () {
        const canvas = document.createElement("canvas");
        const scale = Math.min(1, limitWidth / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.68));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

const defaultCategories = [
  "Faith & Spirituality",
  "Career & Business",
  "Health & Wellness",
  "Personal Growth",
  "Finance & Wealth",
  "Travel & Experiences",
  "Relationships",
];

const defaultAffirmations = [
  "I am walking boldly into every door prepared for me in 2027.",
  "Every small, disciplined step I take today builds the future I envision.",
  "I have the wisdom, strength, and grace to turn my dreams into reality.",
  "I am grateful for how far I have come and excited for where I am going.",
];

const defaultFastTypes = [
  "Esther Fast (3-Day Absolute Fast)",
  "21-Day Daniel Fast (Fruits, Vegetables & Water)",
  "Normal Fast (Water Only)",
  "Partial Fast (Sunrise to Sunset)",
  "Absolute Fast (Short Duration - No Food/Water)",
  "Non-Food / Media & Comfort Fast",
];

const defaultFastPurposes = [
  "Breakthrough & Open Doors",
  "Deliverance & Spiritual Warfare",
  "Prayer of Agreement",
  "Direction, Wisdom & Clarity",
  "Healing & Restoration",
  "Repentance & Spiritual Renewal",
  "Gratitude & Consecration",
];

const defaultPrayerCategories = [
  "Family & Loved Ones",
  "Breakthrough & Provision",
  "Healing & Health",
  "Deliverance & Protection",
  "Purpose, Studies & Career",
  "Marriage & Relationships",
  "Church, Community & Nation",
];

const defaultFocusAreas = [
  "General Reflection (All Goals)",
  "Faith & Spiritual Growth",
  "Gratitude & Mindset",
  "Daily Habits & Routine",
];

const defaultMoods = [
  "Thriving & Focused",
  "Steady Progress",
  "Grateful & Inspired",
  "High Energy & Motivated",
  "Peaceful & Reflective",
  "Needs Focus / Reset",
  "Overwhelmed / Taking It Slow",
];

let wordOfYear = JSON.parse(localStorage.getItem("envision-word-of-year")) || {
  word: "ABUNDANCE",
  meaning: "Walking in overflow, spiritual growth, and purposeful alignment.",
};

let affirmations =
  JSON.parse(localStorage.getItem("envision-affirmations")) ||
  defaultAffirmations.slice();
let currentAffirmationIndex = 0;

let visions = JSON.parse(localStorage.getItem("envision-visions")) || [];
visions = visions.map(function (v) {
  let mediaList = Array.isArray(v.media) ? v.media.slice() : [];
  if (mediaList.length === 0 && v.image) {
    mediaList.push({
      src: v.image,
      label: v.title || "",
      tag: "",
    });
  }
  return {
    id: v.id,
    title: v.title,
    caption: v.caption || "",
    scope: v.scope || "Full Year",
    category: v.category || "Personal Growth",
    status: v.status || (v.manifested ? "Achieved" : "Envisioned"),
    target: v.target || "",
    media: mediaList,
    createdAt: v.createdAt || formatDate(),
    manifestedAt: v.manifestedAt || null,
  };
});

let masterBoardImages =
  JSON.parse(localStorage.getItem("envision-master-boards")) || {};

let activeVisionScope = "Full Year";
let activeVisionCategory = "All";
let isCollageView = false;

let bibleEntries = JSON.parse(localStorage.getItem("envision-bible")) || [];
let fastingEntries = JSON.parse(localStorage.getItem("envision-fasting")) || [];
let fastTypes =
  JSON.parse(localStorage.getItem("envision-fast-types")) ||
  defaultFastTypes.slice();
let fastPurposes =
  JSON.parse(localStorage.getItem("envision-fast-purposes")) ||
  defaultFastPurposes.slice();
let prayerEntries = JSON.parse(localStorage.getItem("envision-prayers")) || [];
let prayerCategories =
  JSON.parse(localStorage.getItem("envision-prayer-cats")) ||
  defaultPrayerCategories.slice();
let testimonyEntries =
  JSON.parse(localStorage.getItem("envision-testimonies")) || [];
let activePrayerCatFilter = "All";

let categories =
  JSON.parse(localStorage.getItem("envision-categories")) ||
  defaultCategories.slice();

if (!categories.includes("Faith & Spirituality")) {
  categories.unshift("Faith & Spirituality");
}

let customFocusAreas =
  JSON.parse(localStorage.getItem("envision-focus-areas")) || [];

let moods =
  JSON.parse(localStorage.getItem("envision-moods")) || defaultMoods.slice();

let activeFilter = "All";

let resolutions =
  JSON.parse(localStorage.getItem("envision-resolutions")) || [];

resolutions = resolutions.map(function (item, index) {
  return Object.assign(
    {
      id: item.id || Date.now() + index,
      createdAt: item.createdAt || formatDate(),
      completed: item.completed || false,
      completedAt: item.completedAt || null,
    },
    item,
  );
});

let diaryEntries = JSON.parse(localStorage.getItem("envision-diary")) || [];

let editingVisionId = null;
let editingId = null;
let editingDiaryId = null;
let selectedMonth = null;
let activeCadenceFilter = "All";
let diarySearchTerm = "";

const monthsList = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
  "2027 Yearly Review",
];

function saveData() {
  try {
    localStorage.setItem("envision-word-of-year", JSON.stringify(wordOfYear));
    localStorage.setItem("envision-affirmations", JSON.stringify(affirmations));
    localStorage.setItem("envision-visions", JSON.stringify(visions));
    localStorage.setItem(
      "envision-master-boards",
      JSON.stringify(masterBoardImages),
    );
    localStorage.setItem("envision-bible", JSON.stringify(bibleEntries));
    localStorage.setItem("envision-fasting", JSON.stringify(fastingEntries));
    localStorage.setItem("envision-fast-types", JSON.stringify(fastTypes));
    localStorage.setItem(
      "envision-fast-purposes",
      JSON.stringify(fastPurposes),
    );
    localStorage.setItem("envision-prayers", JSON.stringify(prayerEntries));
    localStorage.setItem(
      "envision-prayer-cats",
      JSON.stringify(prayerCategories),
    );
    localStorage.setItem(
      "envision-testimonies",
      JSON.stringify(testimonyEntries),
    );
    localStorage.setItem("envision-resolutions", JSON.stringify(resolutions));
    localStorage.setItem("envision-categories", JSON.stringify(categories));
    localStorage.setItem("envision-diary", JSON.stringify(diaryEntries));
    localStorage.setItem(
      "envision-focus-areas",
      JSON.stringify(customFocusAreas),
    );
    localStorage.setItem("envision-moods", JSON.stringify(moods));
  } catch (err) {
    alert(
      "Browser storage limit reached! Try using image URLs or fewer large uploaded files.",
    );
  }
}

/* ===================================
   WORD OF THE YEAR & AFFIRMATIONS
=================================== */

function renderWordOfYear() {
  wordOfYearDisplay.textContent = wordOfYear.word;
  wordMeaningDisplay.textContent = wordOfYear.meaning;
}

editWordBtn.addEventListener("click", function () {
  wordOfYearInput.value = wordOfYear.word;
  wordMeaningInput.value = wordOfYear.meaning;
  wordOfYearForm.hidden = false;
  wordOfYearInput.focus();
});

cancelWordBtn.addEventListener("click", function () {
  wordOfYearForm.hidden = true;
});

wordOfYearForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const newWord = wordOfYearInput.value.trim();
  if (!newWord) return;

  wordOfYear = {
    word: newWord.toUpperCase(),
    meaning: wordMeaningInput.value.trim(),
  };
  saveData();
  renderWordOfYear();
  displayVisions();
  wordOfYearForm.hidden = true;
});

function renderAffirmation() {
  if (affirmations.length === 0) return;
  const quote = affirmations[currentAffirmationIndex % affirmations.length];
  activeAffirmationText.textContent = '"' + quote + '"';
}

nextAffirmationBtn.addEventListener("click", function () {
  currentAffirmationIndex = (currentAffirmationIndex + 1) % affirmations.length;
  renderAffirmation();
});

toggleAffirmationFormBtn.addEventListener("click", function () {
  affirmationForm.hidden = false;
  newAffirmationInput.focus();
});

cancelAffirmationBtn.addEventListener("click", function () {
  affirmationForm.reset();
  affirmationForm.hidden = true;
});

affirmationForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const text = newAffirmationInput.value.trim().replace(/^["']|["']$/g, "");
  if (!text) return;

  affirmations.unshift(text);
  currentAffirmationIndex = 0;
  saveData();
  renderAffirmation();
  affirmationForm.reset();
  affirmationForm.hidden = true;
});

/* ===================================
   MULTI-IMAGE VISION BOARD
=================================== */

function createMediaSlotElement(existingItem) {
  const item = existingItem || { src: "", label: "", tag: "" };
  const row = document.createElement("div");
  row.className = "media-slot-row";

  const topInputs = document.createElement("div");
  topInputs.className = "diary-form-row";

  const labelInput = document.createElement("input");
  labelInput.type = "text";
  labelInput.className = "slot-label-input";
  labelInput.placeholder = "Image Title (e.g., Bali, Turkey, Morning Prayer)";
  labelInput.value = item.label || "";

  const tagInput = document.createElement("input");
  tagInput.type = "text";
  tagInput.className = "slot-tag-input";
  tagInput.placeholder = "Tag (e.g., Q3 Trip, Daily Habit, Scripture)";
  tagInput.value = item.tag || "";

  topInputs.appendChild(labelInput);
  topInputs.appendChild(tagInput);

  const sourceInputs = document.createElement("div");
  sourceInputs.className = "diary-form-row";
  sourceInputs.style.marginTop = "10px";

  const urlInput = document.createElement("input");
  urlInput.type = "url";
  urlInput.className = "slot-url-input";
  urlInput.placeholder = "Paste Image URL (https://...)";
  if (item.src && item.src.startsWith("http")) {
    urlInput.value = item.src;
  }

  const fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.className = "slot-file-input";
  fileInput.accept = "image/*";

  sourceInputs.appendChild(urlInput);
  sourceInputs.appendChild(fileInput);

  row.dataset.existingSrc = item.src || "";
  row.appendChild(topInputs);
  row.appendChild(sourceInputs);

  if (item.src && item.src.startsWith("data:")) {
    const savedNote = document.createElement("p");
    savedNote.className = "resolution-dates";
    savedNote.style.marginTop = "6px";
    savedNote.textContent =
      "Uploaded image saved (choose a new file above to replace it).";
    row.appendChild(savedNote);
  }

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "delete-button";
  removeBtn.style.marginTop = "10px";
  removeBtn.textContent = "Remove Photo";
  removeBtn.addEventListener("click", function () {
    row.remove();
  });

  row.appendChild(removeBtn);
  return row;
}

addGallerySlotBtn.addEventListener("click", function () {
  visionMediaSlots.appendChild(createMediaSlotElement());
});

visionTimeframeTabs.addEventListener("click", function (event) {
  const fullYearBtn = event.target.closest("[data-timeframe='Full Year']");
  if (!fullYearBtn) return;

  activeVisionScope = "Full Year";
  activeVisionCategory = "All";
  fullYearBtn.classList.add("active");
  visionMonthSelect.value = "";
  visionMonthSelect.classList.remove("active-select");
  displayVisions();
});

visionMonthSelect.addEventListener("change", function () {
  const fullYearBtn = visionTimeframeTabs.querySelector(
    "[data-timeframe='Full Year']",
  );
  if (!visionMonthSelect.value) {
    activeVisionScope = "Full Year";
    fullYearBtn.classList.add("active");
    visionMonthSelect.classList.remove("active-select");
  } else {
    activeVisionScope = visionMonthSelect.value;
    fullYearBtn.classList.remove("active");
    visionMonthSelect.classList.add("active-select");
  }
  activeVisionCategory = "All";
  displayVisions();
});

toggleCollageViewBtn.addEventListener("click", function () {
  isCollageView = !isCollageView;
  toggleCollageViewBtn.textContent = isCollageView
    ? "View as Detailed Cards"
    : "View as Auto-Collage Wall";
  displayVisions();
});

masterBoardFileInput.addEventListener("change", async function () {
  if (!masterBoardFileInput.files || !masterBoardFileInput.files[0]) return;
  try {
    const compressed = await compressImageFile(
      masterBoardFileInput.files[0],
      600,
    );
    masterBoardImages[activeVisionScope] = compressed;
    masterBoardFileInput.value = "";
    saveData();
    displayVisions();
  } catch (err) {
    alert("Could not load that image. Try a smaller JPG or PNG file.");
  }
});

removeMasterBoardBtn.addEventListener("click", function () {
  if (
    !confirm("Remove the uploaded " + activeVisionScope + " collage image?")
  ) {
    return;
  }
  delete masterBoardImages[activeVisionScope];
  saveData();
  displayVisions();
});

function populateVisionCategories(selectedValue) {
  const chosen = selectedValue || categories[0];
  visionCategoryInput.innerHTML = "";
  categories.forEach(function (cat) {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    visionCategoryInput.appendChild(option);
  });

  const addNewOption = document.createElement("option");
  addNewOption.value = "__custom__";
  addNewOption.textContent = "+ Add custom category...";
  visionCategoryInput.appendChild(addNewOption);

  if (categories.includes(chosen)) {
    visionCategoryInput.value = chosen;
    visionCustomCategoryGroup.hidden = true;
    visionCustomCategoryInput.required = false;
  }
}

visionCategoryInput.addEventListener("change", function () {
  if (visionCategoryInput.value === "__custom__") {
    visionCustomCategoryGroup.hidden = false;
    visionCustomCategoryInput.required = true;
    visionCustomCategoryInput.focus();
  } else {
    visionCustomCategoryGroup.hidden = true;
    visionCustomCategoryInput.required = false;
    visionCustomCategoryInput.value = "";
  }
});

addVisionBtn.addEventListener("click", function () {
  populateVisionCategories();
  visionBoardScopeInput.value = activeVisionScope;
  visionMediaSlots.innerHTML = "";
  visionMediaSlots.appendChild(createMediaSlotElement());
  visionForm.hidden = false;
  addVisionBtn.hidden = true;
  visionForm.scrollIntoView({ behavior: "smooth" });
});

function closeVisionForm() {
  visionForm.reset();
  visionMediaSlots.innerHTML = "";
  visionCustomCategoryGroup.hidden = true;
  visionCustomCategoryInput.required = false;
  visionForm.hidden = true;
  addVisionBtn.hidden = false;
  editingVisionId = null;

  visionForm.querySelector("h3").textContent = "Add to your vision board";
  visionForm.querySelector("button[type='submit']").textContent =
    "Save to Vision Board";
}

cancelVisionBtn.addEventListener("click", closeVisionForm);
function renderVisionFilters(scopeVisions) {
  visionCategoryFilters.innerHTML = "";

  if (scopeVisions.length === 0) {
    visionCategoryFilters.hidden = true;
    return;
  }

  visionCategoryFilters.hidden = false;
  const usedCats = ["All"];
  scopeVisions.forEach(function (v) {
    if (!usedCats.includes(v.category)) {
      usedCats.push(v.category);
    }
  });

  usedCats.forEach(function (cat) {
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "filter-pill";
    if (activeVisionCategory === cat) {
      pill.classList.add("active");
    }
    pill.textContent = cat;
    pill.dataset.category = cat;
    visionCategoryFilters.appendChild(pill);
  });
}

visionCategoryFilters.addEventListener("click", function (event) {
  if (!event.target.classList.contains("filter-pill")) return;
  activeVisionCategory = event.target.dataset.category;
  displayVisions();
});

function displayVisions() {
  visionList.innerHTML = "";
  visionCount.textContent = visions.length;

  const achievedCount = visions.filter(function (v) {
    return v.status === "Achieved";
  }).length;
  if (visionAchievedSub) {
    visionAchievedSub.textContent = achievedCount + " achieved so far";
  }

  const masterImgData = masterBoardImages[activeVisionScope];
  if (masterImgData) {
    masterBoardImg.src = masterImgData;
    masterBoardDisplay.hidden = false;
    removeMasterBoardBtn.hidden = false;
  } else {
    masterBoardImg.src = "";
    masterBoardDisplay.hidden = true;
    removeMasterBoardBtn.hidden = true;
  }

  const scopeVisions = visions.filter(function (v) {
    return v.scope === activeVisionScope;
  });

  if (scopeVisions.length === 0 && !masterImgData) {
    visionEmptyTitle.textContent =
      "Your " + activeVisionScope + " vision starts here.";
    visionEmpty.hidden = false;
    visionList.hidden = true;
    visionCategoryFilters.hidden = true;
    return;
  }

  visionEmpty.hidden = true;
  renderVisionFilters(scopeVisions);

  const filteredVisions =
    activeVisionCategory === "All"
      ? scopeVisions
      : scopeVisions.filter(function (v) {
          return v.category === activeVisionCategory;
        });

  if (filteredVisions.length === 0) {
    visionList.hidden = true;
    return;
  }

  visionList.hidden = false;
  visionList.classList.toggle("collage-mode", isCollageView);

  if (isCollageView) {
    const wordTile = document.createElement("div");
    wordTile.className = "collage-quote-tile";
    wordTile.textContent = wordOfYear.word + " 2027";
    const subSpan = document.createElement("span");
    subSpan.textContent = wordOfYear.meaning || activeVisionScope;
    wordTile.appendChild(subSpan);
    visionList.appendChild(wordTile);

    filteredVisions.forEach(function (vision) {
      const mediaItems = Array.isArray(vision.media) ? vision.media : [];
      if (mediaItems.length > 0) {
        mediaItems.forEach(function (m) {
          const tile = document.createElement("div");
          tile.className = "collage-mosaic-tile";

          const img = document.createElement("img");
          img.src = m.src;
          img.alt = m.label || vision.title;
          tile.appendChild(img);

          const labelOverlay = document.createElement("div");
          labelOverlay.className = "collage-mosaic-label";
          const titleTxt = document.createElement("span");
          titleTxt.textContent = m.label || vision.title;
          labelOverlay.appendChild(titleTxt);

          if (m.tag) {
            const tagTxt = document.createElement("span");
            tagTxt.style.opacity = "0.85";
            tagTxt.textContent = m.tag;
            labelOverlay.appendChild(tagTxt);
          }
          tile.appendChild(labelOverlay);
          visionList.appendChild(tile);
        });
      } else {
        const qTile = document.createElement("div");
        qTile.className = "collage-quote-tile";
        qTile.textContent = '"' + vision.title + '"';
        const catSpan = document.createElement("span");
        catSpan.textContent = vision.category;
        qTile.appendChild(catSpan);
        visionList.appendChild(qTile);
      }
    });
    return;
  }

  filteredVisions.forEach(function (vision) {
    const card = document.createElement("article");
    card.className = "vision-card";
    if (vision.status === "Achieved") {
      card.classList.add("manifested");
    }

    const mediaItems = Array.isArray(vision.media) ? vision.media : [];

    if (mediaItems.length === 1) {
      const single = mediaItems[0];
      const imgWrap = document.createElement("div");
      imgWrap.className = "vision-single-media";

      const img = document.createElement("img");
      img.className = "vision-image";
      img.src = single.src;
      img.alt = single.label || vision.title;
      imgWrap.appendChild(img);

      if (single.label || single.tag) {
        const captionBar = document.createElement("div");
        captionBar.className = "media-tile-caption";
        if (single.label) {
          const titleSpan = document.createElement("span");
          titleSpan.textContent = single.label;
          captionBar.appendChild(titleSpan);
        }
        if (single.tag) {
          const tagSpan = document.createElement("span");
          tagSpan.className = "media-tag-chip";
          tagSpan.textContent = single.tag;
          captionBar.appendChild(tagSpan);
        }
        imgWrap.appendChild(captionBar);
      }
      card.appendChild(imgWrap);
    } else if (mediaItems.length > 1) {
      const gallery = document.createElement("div");
      gallery.className = "vision-mini-gallery";

      mediaItems.forEach(function (m) {
        const tile = document.createElement("div");
        tile.className = "mini-gallery-tile";

        const img = document.createElement("img");
        img.src = m.src;
        img.alt = m.label || vision.title;
        tile.appendChild(img);

        if (m.label || m.tag) {
          const metaBar = document.createElement("div");
          metaBar.className = "media-tile-caption";
          if (m.label) {
            const lbl = document.createElement("span");
            lbl.textContent = m.label;
            metaBar.appendChild(lbl);
          }
          if (m.tag) {
            const tg = document.createElement("span");
            tg.className = "media-tag-chip";
            tg.textContent = m.tag;
            metaBar.appendChild(tg);
          }
          tile.appendChild(metaBar);
        }

        gallery.appendChild(tile);
      });

      card.appendChild(gallery);
    } else {
      const banner = document.createElement("div");
      banner.className = "vision-quote-banner";
      banner.textContent = '"' + vision.title + '"';
      card.appendChild(banner);
    }

    const body = document.createElement("div");
    body.className = "vision-card-body";

    const topContent = document.createElement("div");

    const metaRow = document.createElement("div");
    metaRow.className = "vision-meta-row";

    const catBadge = document.createElement("span");
    catBadge.className = "resolution-category";
    catBadge.style.marginBottom = "0";
    catBadge.textContent = vision.category;
    metaRow.appendChild(catBadge);

    if (vision.target) {
      const targetSpan = document.createElement("span");
      targetSpan.className = "vision-target";
      targetSpan.textContent = vision.target;
      metaRow.appendChild(targetSpan);
    }

    const title = document.createElement("h3");
    title.textContent = vision.title;

    topContent.appendChild(metaRow);
    topContent.appendChild(title);

    if (vision.caption) {
      const caption = document.createElement("p");
      caption.className = "vision-caption";
      caption.textContent = vision.caption;
      topContent.appendChild(caption);
    }

    const dateInfo = document.createElement("p");
    dateInfo.className = "resolution-dates";
    dateInfo.textContent =
      vision.status === "Achieved" && vision.manifestedAt
        ? "Envisioned: " +
          vision.createdAt +
          " | Achieved: " +
          vision.manifestedAt
        : "Envisioned: " + vision.createdAt;
    topContent.appendChild(dateInfo);

    const actions = document.createElement("div");
    actions.className = "resolution-card-actions";

    const statusSelect = document.createElement("select");
    statusSelect.className = "status-select";
    if (vision.status === "Achieved") {
      statusSelect.classList.add("achieved");
    }
    statusSelect.dataset.id = vision.id;

    const statuses = [
      { value: "Envisioned", label: "Envisioned" },
      { value: "In Progress", label: "In Progress" },
      { value: "Halfway There", label: "Halfway There" },
      { value: "Almost Done", label: "Almost Done" },
      { value: "Achieved", label: "Achieved" },
    ];

    statuses.forEach(function (st) {
      const opt = document.createElement("option");
      opt.value = st.value;
      opt.textContent = st.label;
      if (vision.status === st.value) opt.selected = true;
      statusSelect.appendChild(opt);
    });

    const btnGroup = document.createElement("div");
    btnGroup.className = "card-button-group";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.textContent = "Edit";
    editBtn.className = "edit-button";
    editBtn.dataset.id = vision.id;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-button";
    deleteBtn.dataset.id = vision.id;

    btnGroup.appendChild(editBtn);
    btnGroup.appendChild(deleteBtn);

    actions.appendChild(statusSelect);
    actions.appendChild(btnGroup);

    body.appendChild(topContent);
    body.appendChild(actions);
    card.appendChild(body);

    visionList.appendChild(card);
  });
}

visionForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  let chosenCategory = visionCategoryInput.value;
  if (chosenCategory === "__custom__") {
    const newCat = visionCustomCategoryInput.value.trim();
    if (!newCat) return;

    const existing = categories.find(function (c) {
      return c.toLowerCase() === newCat.toLowerCase();
    });

    if (existing) {
      chosenCategory = existing;
    } else {
      categories.push(newCat);
      chosenCategory = newCat;
    }
  }

  const slotRows = Array.from(
    visionMediaSlots.querySelectorAll(".media-slot-row"),
  );
  const collectedMedia = [];

  for (let i = 0; i < slotRows.length; i++) {
    const row = slotRows[i];
    const lbl = row.querySelector(".slot-label-input").value.trim();
    const tg = row.querySelector(".slot-tag-input").value.trim();
    const urlVal = row.querySelector(".slot-url-input").value.trim();
    const fileInput = row.querySelector(".slot-file-input");

    let finalSrc = row.dataset.existingSrc || "";
    if (fileInput.files && fileInput.files[0]) {
      finalSrc = await compressImageFile(fileInput.files[0], 680);
    } else if (urlVal) {
      finalSrc = urlVal;
    }

    if (finalSrc) {
      collectedMedia.push({
        src: finalSrc,
        label: lbl,
        tag: tg,
      });
    }
  }

  const chosenScope = visionBoardScopeInput.value;
  const chosenStatus = visionStatusInput.value;

  if (editingVisionId !== null) {
    const existing = visions.find(function (item) {
      return item.id === editingVisionId;
    });
    if (existing) {
      existing.title = visionTitleInput.value.trim();
      existing.caption = visionCaptionInput.value.trim();
      existing.scope = chosenScope;
      existing.category = chosenCategory;
      existing.status = chosenStatus;
      existing.manifestedAt =
        chosenStatus === "Achieved"
          ? existing.manifestedAt || formatDate()
          : null;
      existing.target = visionTargetInput.value.trim();
      existing.media = collectedMedia;
    }
  } else {
    visions.push({
      id: Date.now(),
      title: visionTitleInput.value.trim(),
      caption: visionCaptionInput.value.trim(),
      scope: chosenScope,
      category: chosenCategory,
      status: chosenStatus,
      target: visionTargetInput.value.trim(),
      media: collectedMedia,
      createdAt: formatDate(),
      manifestedAt: chosenStatus === "Achieved" ? formatDate() : null,
    });
  }

  activeVisionScope = chosenScope;
  const fullYearBtn = visionTimeframeTabs.querySelector(
    "[data-timeframe='Full Year']",
  );
  if (chosenScope === "Full Year") {
    fullYearBtn.classList.add("active");
    visionMonthSelect.value = "";
    visionMonthSelect.classList.remove("active-select");
  } else {
    fullYearBtn.classList.remove("active");
    visionMonthSelect.value = chosenScope;
    visionMonthSelect.classList.add("active-select");
  }

  saveData();
  displayVisions();
  displayResolutions();
  renderProgressDashboard();
  closeVisionForm();
});

visionList.addEventListener("change", function (event) {
  if (!event.target.classList.contains("status-select")) return;

  const selectedId = Number(event.target.dataset.id);
  const vision = visions.find(function (item) {
    return item.id === selectedId;
  });

  if (!vision) return;

  vision.status = event.target.value;
  vision.manifestedAt =
    vision.status === "Achieved" ? vision.manifestedAt || formatDate() : null;

  saveData();
  displayVisions();
  renderProgressDashboard();
});

visionList.addEventListener("click", function (event) {
  const selectedId = Number(event.target.dataset.id);
  if (!selectedId) return;

  if (event.target.classList.contains("edit-button")) {
    const vision = visions.find(function (item) {
      return item.id === selectedId;
    });
    if (!vision) return;

    editingVisionId = selectedId;
    populateVisionCategories(vision.category);

    visionTitleInput.value = vision.title;
    visionCaptionInput.value = vision.caption || "";
    visionBoardScopeInput.value = vision.scope || "Full Year";
    visionStatusInput.value = vision.status || "Envisioned";
    visionTargetInput.value = vision.target || "";

    visionMediaSlots.innerHTML = "";
    const existingMedia = Array.isArray(vision.media) ? vision.media : [];
    if (existingMedia.length > 0) {
      existingMedia.forEach(function (m) {
        visionMediaSlots.appendChild(createMediaSlotElement(m));
      });
    } else {
      visionMediaSlots.appendChild(createMediaSlotElement());
    }

    visionForm.hidden = false;
    addVisionBtn.hidden = true;
    visionForm.querySelector("h3").textContent = "Edit vision card";
    visionForm.querySelector("button[type='submit']").textContent =
      "Update Vision";
    visionForm.scrollIntoView({ behavior: "smooth" });
  }

  if (event.target.classList.contains("delete-button")) {
    const confirmed = confirm(
      "Are you sure you want to remove this vision card?",
    );
    if (!confirmed) return;

    visions = visions.filter(function (item) {
      return item.id !== selectedId;
    });

    saveData();
    displayVisions();
    renderProgressDashboard();

    if (editingVisionId === selectedId) {
      closeVisionForm();
    }
  }
});

/* ===================================
   STAGE 6B: FAITH & SPIRITUALITY SANCTUARY
=================================== */

function updateFaithStats() {
  faithBibleCount.textContent = bibleEntries.length;
  faithFastCount.textContent = fastingEntries.length;
  faithPrayerCount.textContent = prayerEntries.length;
  faithAnsweredCount.textContent = testimonyEntries.length;
  renderProgressDashboard();
}

faithTabs.addEventListener("click", function (event) {
  const btn = event.target.closest("[data-faithtab]");
  if (!btn) return;

  const chosenTab = btn.dataset.faithtab;
  faithTabs.querySelectorAll(".filter-pill").forEach(function (pill) {
    pill.classList.toggle("active", pill.dataset.faithtab === chosenTab);
  });

  document.querySelectorAll(".faith-panel").forEach(function (panel) {
    panel.hidden = panel.id !== "faith-panel-" + chosenTab;
  });
});

showBibleFormBtn.addEventListener("click", function () {
  bibleDateInput.value = formatDate();
  bibleForm.hidden = false;
  showBibleFormBtn.hidden = true;
  biblePassageInput.focus();
});

cancelBibleBtn.addEventListener("click", function () {
  bibleForm.reset();
  bibleForm.hidden = true;
  showBibleFormBtn.hidden = false;
});

bibleForm.addEventListener("submit", function (event) {
  event.preventDefault();
  bibleEntries.unshift({
    id: Date.now(),
    passage: biblePassageInput.value.trim(),
    date: bibleDateInput.value.trim() || formatDate(),
    verse: bibleVerseInput.value.trim(),
    notes: bibleNotesInput.value.trim(),
  });
  saveData();
  displayBibleEntries();
  bibleForm.reset();
  bibleForm.hidden = true;
  showBibleFormBtn.hidden = false;
});

function displayBibleEntries() {
  bibleList.innerHTML = "";
  updateFaithStats();

  if (bibleEntries.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.style.padding = "40px 24px";
    const h3 = document.createElement("h3");
    h3.textContent = "Your Daily Word & Revelation Journal";
    const p = document.createElement("p");
    p.textContent =
      "Record what you read in Scripture each day, standout verses, and what God is speaking to you.";
    empty.appendChild(h3);
    empty.appendChild(p);
    bibleList.appendChild(empty);
    return;
  }

  bibleEntries.forEach(function (entry) {
    const card = document.createElement("article");
    card.className = "diary-entry-card";

    const top = document.createElement("div");
    top.className = "diary-entry-top";

    const badge = document.createElement("span");
    badge.className = "cadence-badge";
    badge.textContent = "Scripture Reading";

    const dateSpan = document.createElement("span");
    dateSpan.className = "resolution-dates";
    dateSpan.style.marginTop = "0";
    dateSpan.textContent = entry.date;

    top.appendChild(badge);
    top.appendChild(dateSpan);

    const h4 = document.createElement("h4");
    h4.textContent = entry.passage;

    card.appendChild(top);
    card.appendChild(h4);

    if (entry.verse) {
      const verseBox = document.createElement("div");
      verseBox.className = "scripture-callout";
      verseBox.textContent = '"' + entry.verse + '"';
      card.appendChild(verseBox);
    }

    if (entry.notes) {
      const notesP = document.createElement("p");
      notesP.style.fontSize = "14px";
      notesP.style.whiteSpace = "pre-line";
      notesP.textContent = entry.notes;
      card.appendChild(notesP);
    }

    const actions = document.createElement("div");
    actions.className = "resolution-card-actions";
    actions.style.justifyContent = "flex-end";

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-button";
    delBtn.textContent = "Delete";
    delBtn.dataset.id = entry.id;
    actions.appendChild(delBtn);

    card.appendChild(actions);
    bibleList.appendChild(card);
  });
}

bibleList.addEventListener("click", function (event) {
  if (!event.target.classList.contains("delete-button")) return;
  const id = Number(event.target.dataset.id);
  if (!confirm("Remove this Bible journal entry?")) return;
  bibleEntries = bibleEntries.filter(function (item) {
    return item.id !== id;
  });
  saveData();
  displayBibleEntries();
});

function populateFastingOptions() {
  fastTypeInput.innerHTML = "";
  fastTypes.forEach(function (ft) {
    const opt = document.createElement("option");
    opt.value = ft;
    opt.textContent = ft;
    fastTypeInput.appendChild(opt);
  });
  const customTypeOpt = document.createElement("option");
  customTypeOpt.value = "__custom__";
  customTypeOpt.textContent = "+ Add custom fast type...";
  fastTypeInput.appendChild(customTypeOpt);

  fastPurposeInput.innerHTML = "";
  fastPurposes.forEach(function (fp) {
    const opt = document.createElement("option");
    opt.value = fp;
    opt.textContent = fp;
    fastPurposeInput.appendChild(opt);
  });
  const customPurposeOpt = document.createElement("option");
  customPurposeOpt.value = "__custom__";
  customPurposeOpt.textContent = "+ Add custom focus category...";
  fastPurposeInput.appendChild(customPurposeOpt);
}

fastTypeInput.addEventListener("change", function () {
  customFastTypeGroup.hidden = fastTypeInput.value !== "__custom__";
  customFastTypeInput.required = fastTypeInput.value === "__custom__";
});

fastPurposeInput.addEventListener("change", function () {
  customFastPurposeGroup.hidden = fastPurposeInput.value !== "__custom__";
  customFastPurposeInput.required = fastPurposeInput.value === "__custom__";
});

showFastFormBtn.addEventListener("click", function () {
  populateFastingOptions();
  customFastTypeGroup.hidden = true;
  customFastPurposeGroup.hidden = true;
  fastingForm.hidden = false;
  showFastFormBtn.hidden = true;
});

cancelFastBtn.addEventListener("click", function () {
  fastingForm.reset();
  fastingForm.hidden = true;
  showFastFormBtn.hidden = false;
});

fastingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let chosenType = fastTypeInput.value;
  if (chosenType === "__custom__") {
    const newT = customFastTypeInput.value.trim();
    if (!newT) return;
    if (!fastTypes.includes(newT)) fastTypes.push(newT);
    chosenType = newT;
  }

  let chosenPurpose = fastPurposeInput.value;
  if (chosenPurpose === "__custom__") {
    const newP = customFastPurposeInput.value.trim();
    if (!newP) return;
    if (!fastPurposes.includes(newP)) fastPurposes.push(newP);
    chosenPurpose = newP;
  }

  fastingEntries.unshift({
    id: Date.now(),
    type: chosenType,
    purpose: chosenPurpose,
    dates: fastDatesInput.value.trim(),
    status: fastStatusInput.value,
    focus: fastPrayerFocusInput.value.trim(),
    createdAt: formatDate(),
  });

  saveData();
  displayFastingEntries();
  fastingForm.reset();
  fastingForm.hidden = true;
  showFastFormBtn.hidden = false;
});

function displayFastingEntries() {
  fastingList.innerHTML = "";
  updateFaithStats();

  if (fastingEntries.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.style.gridColumn = "1 / -1";
    empty.style.padding = "40px 24px";
    const h3 = document.createElement("h3");
    h3.textContent = "Your Consecration & Fasting Schedule";
    const p = document.createElement("p");
    p.textContent =
      "Plan your Esther Fast, 21-Day Daniel Fast, or prayer fasts for Breakthrough, Deliverance, and Agreement.";
    empty.appendChild(h3);
    empty.appendChild(p);
    fastingList.appendChild(empty);
    return;
  }

  fastingEntries.forEach(function (fast) {
    const card = document.createElement("article");
    card.className = "resolution-card";
    if (fast.status === "Completed") {
      card.classList.add("manifested");
    }

    const top = document.createElement("div");

    const badge = document.createElement("p");
    badge.className = "resolution-category";
    badge.textContent = fast.purpose;

    const h3 = document.createElement("h3");
    h3.textContent = fast.type;

    const datesP = document.createElement("p");
    datesP.className = "diary-linked-goal";
    datesP.textContent = "Schedule: " + fast.dates;

    top.appendChild(badge);
    top.appendChild(h3);
    top.appendChild(datesP);

    if (fast.focus) {
      const focusP = document.createElement("p");
      focusP.textContent = fast.focus;
      top.appendChild(focusP);
    }

    const actions = document.createElement("div");
    actions.className = "resolution-card-actions";

    const statusSelect = document.createElement("select");
    statusSelect.className = "status-select";
    if (fast.status === "Completed") statusSelect.classList.add("achieved");
    statusSelect.dataset.id = fast.id;

    ["Scheduled", "Active / Fasting Now", "Completed"].forEach(function (st) {
      const opt = document.createElement("option");
      opt.value = st;
      opt.textContent = st;
      if (fast.status === st) opt.selected = true;
      statusSelect.appendChild(opt);
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-button";
    delBtn.textContent = "Delete";
    delBtn.dataset.id = fast.id;

    actions.appendChild(statusSelect);
    actions.appendChild(delBtn);

    card.appendChild(top);
    card.appendChild(actions);
    fastingList.appendChild(card);
  });
}

fastingList.addEventListener("change", function (event) {
  if (!event.target.classList.contains("status-select")) return;
  const id = Number(event.target.dataset.id);
  const item = fastingEntries.find(function (f) {
    return f.id === id;
  });
  if (!item) return;
  item.status = event.target.value;
  saveData();
  displayFastingEntries();
});

fastingList.addEventListener("click", function (event) {
  if (!event.target.classList.contains("delete-button")) return;
  const id = Number(event.target.dataset.id);
  if (!confirm("Remove this fast from your schedule?")) return;
  fastingEntries = fastingEntries.filter(function (f) {
    return f.id !== id;
  });
  saveData();
  displayFastingEntries();
});

function populatePrayerCategories() {
  prayerCategoryInput.innerHTML = "";
  testimonyCategoryInput.innerHTML = "";

  prayerCategories.forEach(function (cat) {
    const opt1 = document.createElement("option");
    opt1.value = cat;
    opt1.textContent = cat;
    prayerCategoryInput.appendChild(opt1);

    const opt2 = document.createElement("option");
    opt2.value = cat;
    opt2.textContent = cat;
    testimonyCategoryInput.appendChild(opt2);
  });

  const customOpt = document.createElement("option");
  customOpt.value = "__custom__";
  customOpt.textContent = "+ Add custom category...";
  prayerCategoryInput.appendChild(customOpt);
}

prayerCategoryInput.addEventListener("change", function () {
  customPrayerCatGroup.hidden = prayerCategoryInput.value !== "__custom__";
  customPrayerCatInput.required = prayerCategoryInput.value === "__custom__";
});

showPrayerFormBtn.addEventListener("click", function () {
  populatePrayerCategories();
  customPrayerCatGroup.hidden = true;
  prayerForm.hidden = false;
  showPrayerFormBtn.hidden = true;
});

cancelPrayerBtn.addEventListener("click", function () {
  prayerForm.reset();
  prayerForm.hidden = true;
  showPrayerFormBtn.hidden = false;
});

prayerForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let chosenCat = prayerCategoryInput.value;
  if (chosenCat === "__custom__") {
    const newCat = customPrayerCatInput.value.trim();
    if (!newCat) return;
    if (!prayerCategories.includes(newCat)) prayerCategories.push(newCat);
    chosenCat = newCat;
  }

  prayerEntries.unshift({
    id: Date.now(),
    title: prayerTitleInput.value.trim(),
    category: chosenCat,
    details: prayerDetailsInput.value.trim(),
    prayedAt: formatDate(),
  });

  saveData();
  displayPrayerEntries();
  prayerForm.reset();
  prayerForm.hidden = true;
  showPrayerFormBtn.hidden = false;
});

function renderPrayerCategoryFilters() {
  prayerCategoryFilters.innerHTML = "";
  if (prayerEntries.length === 0) {
    prayerCategoryFilters.hidden = true;
    return;
  }
  prayerCategoryFilters.hidden = false;

  const filterList = ["All"].concat(prayerCategories);
  filterList.forEach(function (cat) {
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "filter-pill";
    if (activePrayerCatFilter === cat) pill.classList.add("active");
    pill.textContent = cat;
    pill.dataset.category = cat;
    prayerCategoryFilters.appendChild(pill);
  });
}

prayerCategoryFilters.addEventListener("click", function (event) {
  if (!event.target.classList.contains("filter-pill")) return;
  activePrayerCatFilter = event.target.dataset.category;
  displayPrayerEntries();
});

function displayPrayerEntries() {
  prayerList.innerHTML = "";
  updateFaithStats();
  renderPrayerCategoryFilters();

  if (prayerEntries.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.style.gridColumn = "1 / -1";
    empty.style.padding = "40px 24px";
    const h3 = document.createElement("h3");
    h3.textContent = "Your 2027 Prayer List";
    const p = document.createElement("p");
    p.textContent =
      "Add prayer petitions by category and move them to Answered Prayers when God answers!";
    empty.appendChild(h3);
    empty.appendChild(p);
    prayerList.appendChild(empty);
    return;
  }

  const filtered =
    activePrayerCatFilter === "All"
      ? prayerEntries
      : prayerEntries.filter(function (p) {
          return p.category === activePrayerCatFilter;
        });

  if (filtered.length === 0) {
    const msg = document.createElement("p");
    msg.style.gridColumn = "1 / -1";
    msg.style.textAlign = "center";
    msg.style.color = "var(--color-muted)";
    msg.textContent = 'No active prayers in "' + activePrayerCatFilter + '".';
    prayerList.appendChild(msg);
    return;
  }

  filtered.forEach(function (prayer) {
    const card = document.createElement("article");
    card.className = "resolution-card";

    const top = document.createElement("div");

    const badge = document.createElement("p");
    badge.className = "resolution-category";
    badge.textContent = prayer.category;

    const h3 = document.createElement("h3");
    h3.textContent = prayer.title;

    top.appendChild(badge);
    top.appendChild(h3);

    if (prayer.details) {
      const detailsP = document.createElement("p");
      detailsP.textContent = prayer.details;
      top.appendChild(detailsP);
    }

    const dateP = document.createElement("p");
    dateP.className = "resolution-dates";
    dateP.textContent = "Praying since: " + prayer.prayedAt;
    top.appendChild(dateP);

    const actions = document.createElement("div");
    actions.className = "resolution-card-actions";

    const answerBtn = document.createElement("button");
    answerBtn.type = "button";
    answerBtn.className = "edit-button";
    answerBtn.textContent = "Prayer Answered!";
    answerBtn.dataset.id = prayer.id;

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-button";
    delBtn.textContent = "Delete";
    delBtn.dataset.id = prayer.id;

    actions.appendChild(answerBtn);
    actions.appendChild(delBtn);

    card.appendChild(top);
    card.appendChild(actions);
    prayerList.appendChild(card);
  });
}

prayerList.addEventListener("click", function (event) {
  const id = Number(event.target.dataset.id);
  if (!id) return;

  if (event.target.classList.contains("edit-button")) {
    const prayer = prayerEntries.find(function (p) {
      return p.id === id;
    });
    if (!prayer) return;

    const note = prompt(
      "Praise God! Write a short testimony note on how this prayer was answered:",
      prayer.details || "",
    );
    if (note === null) return;

    testimonyEntries.unshift({
      id: Date.now(),
      title: prayer.title,
      category: prayer.category,
      story: note.trim() || prayer.details || "Answered by God's grace!",
      prayedAt: prayer.prayedAt,
      answeredAt: formatDate(),
    });

    prayerEntries = prayerEntries.filter(function (p) {
      return p.id !== id;
    });

    saveData();
    displayPrayerEntries();
    displayTestimonies();
  }

  if (event.target.classList.contains("delete-button")) {
    if (!confirm("Remove this prayer request?")) return;
    prayerEntries = prayerEntries.filter(function (p) {
      return p.id !== id;
    });
    saveData();
    displayPrayerEntries();
  }
});

showTestimonyFormBtn.addEventListener("click", function () {
  populatePrayerCategories();
  testimonyForm.hidden = false;
  showTestimonyFormBtn.hidden = true;
});

cancelTestimonyBtn.addEventListener("click", function () {
  testimonyForm.reset();
  testimonyForm.hidden = true;
  showTestimonyFormBtn.hidden = false;
});

testimonyForm.addEventListener("submit", function (event) {
  event.preventDefault();
  testimonyEntries.unshift({
    id: Date.now(),
    title: testimonyTitleInput.value.trim(),
    category: testimonyCategoryInput.value,
    story: testimonyStoryInput.value.trim() || "Answered prayer testimony.",
    prayedAt: null,
    answeredAt: formatDate(),
  });
  saveData();
  displayTestimonies();
  testimonyForm.reset();
  testimonyForm.hidden = true;
  showTestimonyFormBtn.hidden = false;
});

function displayTestimonies() {
  testimonyList.innerHTML = "";
  updateFaithStats();

  if (testimonyEntries.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.style.gridColumn = "1 / -1";
    empty.style.padding = "40px 24px";
    const h3 = document.createElement("h3");
    h3.textContent = "Answered Prayers & Praise Reports";
    const p = document.createElement("p");
    p.textContent =
      'Click "Prayer Answered!" on any active prayer request or record a testimony here to remember God\'s faithfulness.';
    empty.appendChild(h3);
    empty.appendChild(p);
    testimonyList.appendChild(empty);
    return;
  }

  testimonyEntries.forEach(function (t) {
    const card = document.createElement("article");
    card.className = "testimony-card";

    const top = document.createElement("div");

    const badge = document.createElement("span");
    badge.className = "answered-pill";
    badge.textContent = "ANSWERED - " + t.category;

    const h3 = document.createElement("h3");
    h3.style.color = "var(--color-primary)";
    h3.style.fontFamily = "var(--font-heading)";
    h3.style.fontSize = "20px";
    h3.style.fontWeight = "400";
    h3.style.marginBottom = "8px";
    h3.textContent = t.title;

    const storyP = document.createElement("p");
    storyP.style.fontSize = "14px";
    storyP.style.color = "var(--color-text)";
    storyP.textContent = t.story;

    const dateP = document.createElement("p");
    dateP.className = "resolution-dates";
    dateP.textContent = t.prayedAt
      ? "Prayed: " + t.prayedAt + " | Answered: " + t.answeredAt
      : "Answered: " + t.answeredAt;

    top.appendChild(badge);
    top.appendChild(h3);
    top.appendChild(storyP);
    top.appendChild(dateP);

    const actions = document.createElement("div");
    actions.className = "resolution-card-actions";
    actions.style.justifyContent = "flex-end";

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-button";
    delBtn.textContent = "Delete";
    delBtn.dataset.id = t.id;
    actions.appendChild(delBtn);

    card.appendChild(top);
    card.appendChild(actions);
    testimonyList.appendChild(card);
  });
}

testimonyList.addEventListener("click", function (event) {
  if (!event.target.classList.contains("delete-button")) return;
  const id = Number(event.target.dataset.id);
  if (!confirm("Remove this testimony?")) return;
  testimonyEntries = testimonyEntries.filter(function (t) {
    return t.id !== id;
  });
  saveData();
  displayTestimonies();
});

/* ===================================
   STAGE 4: RESOLUTIONS MANAGER
=================================== */

function populateCategorySelect(selectedValue) {
  const chosen = selectedValue || categories[0];
  categoryInput.innerHTML = "";

  categories.forEach(function (cat) {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    categoryInput.appendChild(option);
  });

  const addNewOption = document.createElement("option");
  addNewOption.value = "__custom__";
  addNewOption.textContent = "+ Add custom category...";
  categoryInput.appendChild(addNewOption);

  if (categories.includes(chosen)) {
    categoryInput.value = chosen;
    customCategoryGroup.hidden = true;
    customCategoryInput.required = false;
  }
}

categoryInput.addEventListener("change", function () {
  if (categoryInput.value === "__custom__") {
    customCategoryGroup.hidden = false;
    customCategoryInput.required = true;
    customCategoryInput.focus();
  } else {
    customCategoryGroup.hidden = true;
    customCategoryInput.required = false;
    customCategoryInput.value = "";
  }
});

showFormButton.addEventListener("click", function () {
  populateCategorySelect();
  resolutionForm.hidden = false;
  showFormButton.hidden = true;
  resolutionForm.scrollIntoView({ behavior: "smooth" });
});

function closeForm() {
  resolutionForm.reset();
  customCategoryGroup.hidden = true;
  customCategoryInput.required = false;
  resolutionForm.hidden = true;
  showFormButton.hidden = false;
  editingId = null;

  resolutionForm.querySelector("h3").textContent = "Add a resolution";
  resolutionForm.querySelector("button[type='submit']").textContent =
    "Save resolution";
}

cancelButton.addEventListener("click", closeForm);

function renderFilters() {
  categoryFilters.innerHTML = "";

  if (resolutions.length === 0) {
    categoryFilters.hidden = true;
    return;
  }

  categoryFilters.hidden = false;

  const filterOptions = ["All"].concat(categories);

  filterOptions.forEach(function (cat) {
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "filter-pill";
    if (activeFilter === cat) {
      pill.classList.add("active");
    }
    pill.textContent = cat;
    pill.dataset.category = cat;
    categoryFilters.appendChild(pill);
  });
}

categoryFilters.addEventListener("click", function (event) {
  if (!event.target.classList.contains("filter-pill")) return;
  activeFilter = event.target.dataset.category;
  displayResolutions();
});

function displayResolutions() {
  resolutionList.innerHTML = "";
  resolutionCount.textContent = resolutions.length;

  const completedCount = resolutions.filter(function (item) {
    return item.completed;
  }).length;

  if (resolutionDoneSub) {
    resolutionDoneSub.textContent = completedCount + " completed";
  }

  if (resolutions.length === 0) {
    progressPercent.textContent = "0%";
    resolutionEmpty.hidden = false;
    resolutionList.hidden = true;
    categoryFilters.hidden = true;
    renderProgressDashboard();
    return;
  }

  const percent = Math.round((completedCount / resolutions.length) * 100);
  progressPercent.textContent = percent + "%";

  resolutionEmpty.hidden = true;
  resolutionList.hidden = false;

  renderFilters();
  renderProgressDashboard();

  const filteredResolutions =
    activeFilter === "All"
      ? resolutions
      : resolutions.filter(function (item) {
          return item.category === activeFilter;
        });

  if (filteredResolutions.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.style.gridColumn = "1 / -1";
    emptyMsg.style.textAlign = "center";
    emptyMsg.style.color = "var(--color-muted)";
    emptyMsg.style.padding = "30px 0";
    emptyMsg.textContent = 'No resolutions in "' + activeFilter + '" yet.';
    resolutionList.appendChild(emptyMsg);
    return;
  }

  filteredResolutions.forEach(function (resolution) {
    const card = document.createElement("article");
    card.className = "resolution-card";
    if (resolution.completed) {
      card.classList.add("completed");
    }

    const content = document.createElement("div");

    const category = document.createElement("p");
    category.className = "resolution-category";
    category.textContent = resolution.category;

    const title = document.createElement("h3");
    title.textContent = resolution.title;

    const reason = document.createElement("p");
    reason.textContent = resolution.why;

    const dates = document.createElement("p");
    dates.className = "resolution-dates";
    dates.textContent =
      resolution.completed && resolution.completedAt
        ? "Added: " +
          resolution.createdAt +
          " | Completed: " +
          resolution.completedAt
        : "Added: " + resolution.createdAt;

    content.appendChild(category);
    content.appendChild(title);
    content.appendChild(reason);
    content.appendChild(dates);

    const actions = document.createElement("div");
    actions.className = "resolution-card-actions";

    const completeLabel = document.createElement("label");
    completeLabel.className = "checkbox-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "complete-checkbox";
    checkbox.checked = resolution.completed;
    checkbox.dataset.id = resolution.id;

    const labelText = document.createElement("span");
    labelText.textContent = resolution.completed
      ? "Completed"
      : "Mark complete";

    completeLabel.appendChild(checkbox);
    completeLabel.appendChild(labelText);

    const buttonGroup = document.createElement("div");
    buttonGroup.className = "card-button-group";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.className = "edit-button";
    editButton.dataset.id = resolution.id;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-button";
    deleteButton.dataset.id = resolution.id;

    buttonGroup.appendChild(editButton);
    buttonGroup.appendChild(deleteButton);

    actions.appendChild(completeLabel);
    actions.appendChild(buttonGroup);

    card.appendChild(content);
    card.appendChild(actions);

    resolutionList.appendChild(card);
  });
}

resolutionForm.addEventListener("submit", function (event) {
  event.preventDefault();

  let chosenCategory = categoryInput.value;

  if (chosenCategory === "__custom__") {
    const newCat = customCategoryInput.value.trim();
    if (!newCat) return;

    const existing = categories.find(function (c) {
      return c.toLowerCase() === newCat.toLowerCase();
    });

    if (existing) {
      chosenCategory = existing;
    } else {
      categories.push(newCat);
      chosenCategory = newCat;
    }
  }

  const resolutionData = {
    title: titleInput.value.trim(),
    why: whyInput.value.trim(),
    category: chosenCategory,
  };

  if (editingId !== null) {
    const resolution = resolutions.find(function (item) {
      return item.id === editingId;
    });

    if (resolution) {
      resolution.title = resolutionData.title;
      resolution.why = resolutionData.why;
      resolution.category = resolutionData.category;
    }
  } else {
    resolutions.push({
      id: Date.now(),
      createdAt: formatDate(),
      completed: false,
      completedAt: null,
      title: resolutionData.title,
      why: resolutionData.why,
      category: resolutionData.category,
    });
  }

  saveData();
  displayResolutions();
  closeForm();
});

resolutionList.addEventListener("change", function (event) {
  if (!event.target.classList.contains("complete-checkbox")) return;

  const selectedId = Number(event.target.dataset.id);
  const resolution = resolutions.find(function (item) {
    return item.id === selectedId;
  });

  if (!resolution) return;

  resolution.completed = event.target.checked;
  resolution.completedAt = resolution.completed ? formatDate() : null;

  saveData();
  displayResolutions();
});

resolutionList.addEventListener("click", function (event) {
  const selectedId = Number(event.target.dataset.id);

  if (!selectedId) return;

  if (event.target.classList.contains("edit-button")) {
    const resolution = resolutions.find(function (item) {
      return item.id === selectedId;
    });

    if (!resolution) return;

    editingId = selectedId;

    titleInput.value = resolution.title;
    whyInput.value = resolution.why;
    populateCategorySelect(resolution.category);

    resolutionForm.hidden = false;
    showFormButton.hidden = true;

    resolutionForm.querySelector("h3").textContent = "Edit resolution";
    resolutionForm.querySelector("button[type='submit']").textContent =
      "Update resolution";

    resolutionForm.scrollIntoView({ behavior: "smooth" });
  }

  if (event.target.classList.contains("delete-button")) {
    const confirmed = confirm(
      "Are you sure you want to delete this resolution?",
    );

    if (!confirmed) return;

    resolutions = resolutions.filter(function (item) {
      return item.id !== selectedId;
    });

    saveData();
    displayResolutions();

    if (editingId === selectedId) {
      closeForm();
    }
  }
});

/* ===================================
   STAGE 5: CHECK-IN DIARY (JAN - DEC + YEARLY)
=================================== */

function renderMonthGrid() {
  monthGrid.innerHTML = "";

  monthsList.forEach(function (month) {
    const count = diaryEntries.filter(function (entry) {
      return entry.month === month;
    }).length;

    const tile = document.createElement("div");
    tile.className = "month-tile";
    if (month === "2027 Yearly Review") {
      tile.classList.add("yearly-tile");
    }
    if (selectedMonth === month) {
      tile.classList.add("active");
    }
    tile.dataset.month = month;

    const nameSpan = document.createElement("span");
    nameSpan.textContent = month;
    tile.appendChild(nameSpan);

    if (count > 0) {
      const badge = document.createElement("span");
      badge.className = "month-badge";
      badge.textContent = count === 1 ? "1 entry" : count + " entries";
      tile.appendChild(badge);
    }

    monthGrid.appendChild(tile);
  });
}

function populateDiaryResolutions(selectedValue) {
  const chosen = selectedValue || "General Reflection (All Goals)";
  diaryResolutionInput.innerHTML = "";

  const resolutionTitles = resolutions.map(function (res) {
    return res.title;
  });

  const allFocusOptions = defaultFocusAreas
    .concat(resolutionTitles)
    .concat(customFocusAreas);

  allFocusOptions.forEach(function (focusItem) {
    const option = document.createElement("option");
    option.value = focusItem;
    option.textContent = focusItem;
    diaryResolutionInput.appendChild(option);
  });

  const addCustomFocus = document.createElement("option");
  addCustomFocus.value = "__custom_focus__";
  addCustomFocus.textContent = "+ Add custom focus...";
  diaryResolutionInput.appendChild(addCustomFocus);

  if (allFocusOptions.includes(chosen)) {
    diaryResolutionInput.value = chosen;
  }
  customFocusGroup.hidden = true;
  customFocusInput.required = false;
}

function populateDiaryMoods(selectedValue) {
  const chosen = selectedValue || moods[0];
  diaryMoodInput.innerHTML = "";

  moods.forEach(function (moodItem) {
    const option = document.createElement("option");
    option.value = moodItem;
    option.textContent = moodItem;
    diaryMoodInput.appendChild(option);
  });

  const addCustomMood = document.createElement("option");
  addCustomMood.value = "__custom_mood__";
  addCustomMood.textContent = "+ Add custom mood...";
  diaryMoodInput.appendChild(addCustomMood);

  if (moods.includes(chosen)) {
    diaryMoodInput.value = chosen;
  }
  customMoodGroup.hidden = true;
  customMoodInput.required = false;
}

diaryResolutionInput.addEventListener("change", function () {
  if (diaryResolutionInput.value === "__custom_focus__") {
    customFocusGroup.hidden = false;
    customFocusInput.required = true;
    customFocusInput.focus();
  } else {
    customFocusGroup.hidden = true;
    customFocusInput.required = false;
    customFocusInput.value = "";
  }
});

diaryMoodInput.addEventListener("change", function () {
  if (diaryMoodInput.value === "__custom_mood__") {
    customMoodGroup.hidden = false;
    customMoodInput.required = true;
    customMoodInput.focus();
  } else {
    customMoodGroup.hidden = true;
    customMoodInput.required = false;
    customMoodInput.value = "";
  }
});

monthGrid.addEventListener("click", function (event) {
  const tile = event.target.closest(".month-tile");
  if (!tile) return;

  selectedMonth = tile.dataset.month;
  activeCadenceFilter = "All";
  diarySearchTerm = "";
  diarySearchInput.value = "";

  diaryTabs.querySelectorAll(".filter-pill").forEach(function (tab) {
    tab.classList.toggle("active", tab.dataset.cadence === "All");
  });

  diaryMonthTitle.textContent =
    selectedMonth === "2027 Yearly Review"
      ? "2027 Full Year Reflection Log"
      : selectedMonth + " 2027 Diary";
  diaryWorkspace.hidden = false;
  closeDiaryForm();
  renderMonthGrid();
  displayDiaryEntries();
  diaryWorkspace.scrollIntoView({ behavior: "smooth" });
});

closeDiaryBtn.addEventListener("click", function () {
  selectedMonth = null;
  diaryWorkspace.hidden = true;
  closeDiaryForm();
  renderMonthGrid();
});

diaryTabs.addEventListener("click", function (event) {
  if (!event.target.classList.contains("filter-pill")) return;

  activeCadenceFilter = event.target.dataset.cadence;
  diaryTabs.querySelectorAll(".filter-pill").forEach(function (tab) {
    tab.classList.toggle("active", tab.dataset.cadence === activeCadenceFilter);
  });

  displayDiaryEntries();
});

diarySearchInput.addEventListener("input", function () {
  diarySearchTerm = diarySearchInput.value.trim().toLowerCase();
  displayDiaryEntries();
});

diaryCadenceInput.addEventListener("change", function () {
  if (editingDiaryId !== null) return;
  if (diaryCadenceInput.value === "Daily") {
    diaryPeriodInput.value = formatDate();
  } else if (diaryCadenceInput.value === "Yearly") {
    diaryPeriodInput.value = "2027 Annual Review";
  } else {
    diaryPeriodInput.value = "";
  }
});

showDiaryFormBtn.addEventListener("click", function () {
  populateDiaryResolutions();
  populateDiaryMoods();
  diaryForm.hidden = false;
  showDiaryFormBtn.hidden = true;
  if (selectedMonth === "2027 Yearly Review") {
    diaryCadenceInput.value = "Yearly";
    diaryPeriodInput.value = "2027 Annual Review";
  } else if (diaryCadenceInput.value === "Daily") {
    diaryPeriodInput.value = formatDate();
  }
  diaryForm.scrollIntoView({ behavior: "smooth" });
});

function closeDiaryForm() {
  diaryForm.reset();
  customFocusGroup.hidden = true;
  customFocusInput.required = false;
  customMoodGroup.hidden = true;
  customMoodInput.required = false;
  diaryForm.hidden = true;
  showDiaryFormBtn.hidden = false;
  editingDiaryId = null;

  diaryForm.querySelector("h4").textContent = "Log Check-in";
  diaryForm.querySelector("button[type='submit']").textContent =
    "Save Diary Entry";
}

cancelDiaryBtn.addEventListener("click", closeDiaryForm);

function displayDiaryEntries() {
  diaryEntriesList.innerHTML = "";
  if (!selectedMonth) return;

  const monthEntries = diaryEntries.filter(function (entry) {
    const matchesMonth = entry.month === selectedMonth;
    const matchesCadence =
      activeCadenceFilter === "All" || entry.cadence === activeCadenceFilter;
    const matchesSearch =
      !diarySearchTerm ||
      entry.period.toLowerCase().includes(diarySearchTerm) ||
      entry.resolution.toLowerCase().includes(diarySearchTerm) ||
      entry.wins.toLowerCase().includes(diarySearchTerm) ||
      (entry.lessons && entry.lessons.toLowerCase().includes(diarySearchTerm));

    return matchesMonth && matchesCadence && matchesSearch;
  });

  if (monthEntries.length === 0) {
    const emptyBox = document.createElement("div");
    emptyBox.className = "empty-state";
    emptyBox.style.padding = "40px 20px";

    const h3 = document.createElement("h3");
    h3.textContent = "No matching entries for " + selectedMonth + ".";

    const p = document.createElement("p");
    p.textContent =
      'Click "+ Write New Check-in" above to record your progress, wins, and reflections.';

    emptyBox.appendChild(h3);
    emptyBox.appendChild(p);
    diaryEntriesList.appendChild(emptyBox);
    return;
  }

  monthEntries.forEach(function (entry) {
    const card = document.createElement("article");
    card.className = "diary-entry-card";

    const topRow = document.createElement("div");
    topRow.className = "diary-entry-top";

    const badges = document.createElement("div");
    badges.className = "diary-badges";

    const cadenceBadge = document.createElement("span");
    cadenceBadge.className = "cadence-badge";
    cadenceBadge.textContent = entry.cadence;

    const moodBadge = document.createElement("span");
    moodBadge.className = "mood-badge";
    moodBadge.textContent = entry.mood;

    badges.appendChild(cadenceBadge);
    badges.appendChild(moodBadge);

    const dateSpan = document.createElement("span");
    dateSpan.className = "resolution-dates";
    dateSpan.style.marginTop = "0";
    dateSpan.textContent = "Logged: " + entry.date;

    topRow.appendChild(badges);
    topRow.appendChild(dateSpan);

    const periodHeading = document.createElement("h4");
    periodHeading.textContent = selectedMonth + " - " + entry.period;

    const goalLink = document.createElement("p");
    goalLink.className = "diary-linked-goal";
    goalLink.textContent = "Focus: " + entry.resolution;

    const winsBlock = document.createElement("div");
    winsBlock.className = "diary-body-block";
    const winsTitle = document.createElement("strong");
    winsTitle.textContent = "Wins & Progress";
    const winsText = document.createElement("p");
    winsText.textContent = entry.wins;
    winsBlock.appendChild(winsTitle);
    winsBlock.appendChild(winsText);

    card.appendChild(topRow);
    card.appendChild(periodHeading);
    card.appendChild(goalLink);
    card.appendChild(winsBlock);

    if (entry.lessons) {
      const lessonsBlock = document.createElement("div");
      lessonsBlock.className = "diary-body-block";
      const lessonsTitle = document.createElement("strong");
      lessonsTitle.textContent = "Challenges & Next Steps";
      const lessonsText = document.createElement("p");
      lessonsText.textContent = entry.lessons;
      lessonsBlock.appendChild(lessonsTitle);
      lessonsBlock.appendChild(lessonsText);
      card.appendChild(lessonsBlock);
    }

    const actions = document.createElement("div");
    actions.className = "resolution-card-actions";
    actions.style.justifyContent = "flex-end";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.textContent = "Edit Entry";
    editBtn.className = "edit-button";
    editBtn.dataset.id = entry.id;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-button";
    deleteBtn.dataset.id = entry.id;

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);
    card.appendChild(actions);

    diaryEntriesList.appendChild(card);
  });
}

diaryForm.addEventListener("submit", function (event) {
  event.preventDefault();
  if (!selectedMonth) return;

  let chosenFocus = diaryResolutionInput.value;
  if (chosenFocus === "__custom_focus__") {
    const newFocus = customFocusInput.value.trim();
    if (!newFocus) return;
    if (
      !customFocusAreas.includes(newFocus) &&
      !defaultFocusAreas.includes(newFocus)
    ) {
      customFocusAreas.push(newFocus);
    }
    chosenFocus = newFocus;
  }

  let chosenMood = diaryMoodInput.value;
  if (chosenMood === "__custom_mood__") {
    const newMood = customMoodInput.value.trim();
    if (!newMood) return;
    if (!moods.includes(newMood)) {
      moods.push(newMood);
    }
    chosenMood = newMood;
  }

  const entryData = {
    month: selectedMonth,
    cadence: diaryCadenceInput.value,
    period: diaryPeriodInput.value.trim(),
    resolution: chosenFocus,
    mood: chosenMood,
    wins: diaryWinsInput.value.trim(),
    lessons: diaryLessonsInput.value.trim(),
  };

  if (editingDiaryId !== null) {
    const existing = diaryEntries.find(function (item) {
      return item.id === editingDiaryId;
    });
    if (existing) {
      Object.assign(existing, entryData);
    }
  } else {
    diaryEntries.unshift({
      id: Date.now(),
      date: formatDate(),
      month: entryData.month,
      cadence: entryData.cadence,
      period: entryData.period,
      resolution: entryData.resolution,
      mood: entryData.mood,
      wins: entryData.wins,
      lessons: entryData.lessons,
    });
  }

  saveData();
  renderMonthGrid();
  displayDiaryEntries();
  renderProgressDashboard();
  closeDiaryForm();
});

diaryEntriesList.addEventListener("click", function (event) {
  const selectedId = Number(event.target.dataset.id);
  if (!selectedId) return;

  if (event.target.classList.contains("edit-button")) {
    const entry = diaryEntries.find(function (item) {
      return item.id === selectedId;
    });
    if (!entry) return;

    editingDiaryId = selectedId;
    populateDiaryResolutions(entry.resolution);
    populateDiaryMoods(entry.mood);

    diaryCadenceInput.value = entry.cadence;
    diaryPeriodInput.value = entry.period;
    diaryWinsInput.value = entry.wins;
    diaryLessonsInput.value = entry.lessons;

    diaryForm.hidden = false;
    showDiaryFormBtn.hidden = true;
    diaryForm.querySelector("h4").textContent = "Edit Diary Entry";
    diaryForm.querySelector("button[type='submit']").textContent =
      "Update Entry";
    diaryForm.scrollIntoView({ behavior: "smooth" });
  }

  if (event.target.classList.contains("delete-button")) {
    const confirmed = confirm(
      "Are you sure you want to delete this diary entry?",
    );
    if (!confirmed) return;

    diaryEntries = diaryEntries.filter(function (item) {
      return item.id !== selectedId;
    });

    saveData();
    renderMonthGrid();
    displayDiaryEntries();
    renderProgressDashboard();

    if (editingDiaryId === selectedId) {
      closeDiaryForm();
    }
  }
});

/* ===================================
   COMPLETE MY PROGRESS COMMAND DASHBOARD
=================================== */

function createProgressBarRow(label, detailText, percentage) {
  const row = document.createElement("div");
  row.className = "progress-bar-row";

  const labels = document.createElement("div");
  labels.className = "progress-bar-labels";

  const strong = document.createElement("strong");
  strong.textContent = label;

  const span = document.createElement("span");
  span.textContent = detailText;

  labels.appendChild(strong);
  labels.appendChild(span);

  const track = document.createElement("div");
  track.className = "progress-track";

  const fill = document.createElement("div");
  fill.className = "progress-fill";
  fill.style.width = Math.min(100, Math.max(0, percentage)) + "%";

  track.appendChild(fill);
  row.appendChild(labels);
  row.appendChild(track);
  return row;
}

function renderProgressDashboard() {
  if (!progressDashboardGrid) return;
  progressDashboardGrid.innerHTML = "";

  const visionCard = document.createElement("article");
  visionCard.className = "progress-panel-card";
  const vTitle = document.createElement("h3");
  vTitle.textContent = "Vision Board by Category";
  const vSub = document.createElement("p");
  vSub.className = "progress-panel-sub";
  vSub.textContent = "Status breakdown across every life area on your board.";
  visionCard.appendChild(vTitle);
  visionCard.appendChild(vSub);

  const statusWeights = {
    Envisioned: 15,
    "In Progress": 45,
    "Halfway There": 60,
    "Almost Done": 85,
    Achieved: 100,
  };

  if (visions.length === 0) {
    const emptyV = document.createElement("p");
    emptyV.style.fontSize = "13px";
    emptyV.style.color = "var(--color-muted)";
    emptyV.textContent = "Add vision cards above to track category progress.";
    visionCard.appendChild(emptyV);
  } else {
    const visionCats = [];
    visions.forEach(function (v) {
      if (!visionCats.includes(v.category)) visionCats.push(v.category);
    });

    visionCats.forEach(function (cat) {
      const catItems = visions.filter(function (v) {
        return v.category === cat;
      });
      const achieved = catItems.filter(function (v) {
        return v.status === "Achieved";
      }).length;
      const avgPct = Math.round(
        catItems.reduce(function (sum, item) {
          return sum + (statusWeights[item.status] || 15);
        }, 0) / catItems.length,
      );
      visionCard.appendChild(
        createProgressBarRow(
          cat,
          achieved + " of " + catItems.length + " achieved (" + avgPct + "%)",
          avgPct,
        ),
      );
    });
  }

  const resCard = document.createElement("article");
  resCard.className = "progress-panel-card";
  const rTitle = document.createElement("h3");
  rTitle.textContent = "Resolutions by Category";
  const rSub = document.createElement("p");
  rSub.className = "progress-panel-sub";
  rSub.textContent = "Completed vs. active intentions across your categories.";
  resCard.appendChild(rTitle);
  resCard.appendChild(rSub);

  if (resolutions.length === 0) {
    const emptyR = document.createElement("p");
    emptyR.style.fontSize = "13px";
    emptyR.style.color = "var(--color-muted)";
    emptyR.textContent = "Add resolutions to track category completion.";
    resCard.appendChild(emptyR);
  } else {
    const resCats = [];
    resolutions.forEach(function (r) {
      if (!resCats.includes(r.category)) resCats.push(r.category);
    });

    resCats.forEach(function (cat) {
      const catRes = resolutions.filter(function (r) {
        return r.category === cat;
      });
      const done = catRes.filter(function (r) {
        return r.completed;
      }).length;
      const pct = Math.round((done / catRes.length) * 100);
      resCard.appendChild(
        createProgressBarRow(
          cat,
          done + " of " + catRes.length + " completed (" + pct + "%)",
          pct,
        ),
      );
    });
  }

  const faithCard = document.createElement("article");
  faithCard.className = "progress-panel-card";
  const fTitle = document.createElement("h3");
  fTitle.textContent = "Faith & Spirituality Walk";
  const fSub = document.createElement("p");
  fSub.className = "progress-panel-sub";
  fSub.textContent =
    "Scripture consistency, fasting completion & answered prayers.";
  faithCard.appendChild(fTitle);
  faithCard.appendChild(fSub);

  const completedFasts = fastingEntries.filter(function (f) {
    return f.status === "Completed";
  }).length;
  const fastPct =
    fastingEntries.length > 0
      ? Math.round((completedFasts / fastingEntries.length) * 100)
      : 0;
  faithCard.appendChild(
    createProgressBarRow(
      "Fasting Schedule",
      completedFasts + " of " + fastingEntries.length + " fasts completed",
      fastPct,
    ),
  );

  const totalPrayers = prayerEntries.length + testimonyEntries.length;
  const answeredPct =
    totalPrayers > 0
      ? Math.round((testimonyEntries.length / totalPrayers) * 100)
      : 0;
  faithCard.appendChild(
    createProgressBarRow(
      "Answered Prayers & Testimonies",
      testimonyEntries.length +
        " answered of " +
        totalPrayers +
        " total petitions",
      answeredPct,
    ),
  );

  const biblePct = Math.min(100, Math.round((bibleEntries.length / 30) * 100));
  faithCard.appendChild(
    createProgressBarRow(
      "Bible Reading & Journal",
      bibleEntries.length + " readings logged (30-day milestone)",
      biblePct,
    ),
  );

  const diaryCard = document.createElement("article");
  diaryCard.className = "progress-panel-card";
  const dTitle = document.createElement("h3");
  dTitle.textContent = "Check-in Rhythm & Consistency";
  const dSub = document.createElement("p");
  dSub.className = "progress-panel-sub";
  dSub.textContent =
    diaryEntries.length + " total reflections logged across 2027.";
  diaryCard.appendChild(dTitle);
  diaryCard.appendChild(dSub);

  const cadences = ["Daily", "Weekly", "Biweekly", "Monthly", "Yearly"];
  const pillGrid = document.createElement("div");
  pillGrid.className = "cadence-pill-grid";

  cadences.forEach(function (cad) {
    const count = diaryEntries.filter(function (e) {
      return e.cadence === cad;
    }).length;
    const box = document.createElement("div");
    box.className = "cadence-stat-box";
    const strong = document.createElement("strong");
    strong.textContent = count;
    const span = document.createElement("span");
    span.textContent = cad;
    box.appendChild(strong);
    box.appendChild(span);
    pillGrid.appendChild(box);
  });

  diaryCard.appendChild(pillGrid);

  progressDashboardGrid.appendChild(visionCard);
  progressDashboardGrid.appendChild(resCard);
  progressDashboardGrid.appendChild(faithCard);
  progressDashboardGrid.appendChild(diaryCard);
}

renderWordOfYear();
renderAffirmation();
displayVisions();
displayBibleEntries();
displayFastingEntries();
displayPrayerEntries();
displayTestimonies();
displayResolutions();
renderMonthGrid();
renderProgressDashboard();
/* ===================================
   STAGE 7: ONE-CLICK BACKUP & RESTORE
=================================== */

const exportBackupBtn = document.querySelector("#export-backup-btn");
const importBackupFile = document.querySelector("#import-backup-file");

if (exportBackupBtn) {
  exportBackupBtn.addEventListener("click", function () {
    const backupPayload = {
      app: "Envision & Become 2027",
      exportedAt: new Date().toISOString(),
      wordOfYear: wordOfYear,
      affirmations: affirmations,
      visions: visions,
      masterBoardImages: masterBoardImages,
      bibleEntries: bibleEntries,
      fastingEntries: fastingEntries,
      fastTypes: fastTypes,
      fastPurposes: fastPurposes,
      prayerEntries: prayerEntries,
      prayerCategories: prayerCategories,
      testimonyEntries: testimonyEntries,
      resolutions: resolutions,
      categories: categories,
      diaryEntries: diaryEntries,
      customFocusAreas: customFocusAreas,
      moods: moods,
    };

    const blob = new Blob([JSON.stringify(backupPayload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = "envision-become-2027-backup-" + stamp + ".json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  });
}

if (importBackupFile) {
  importBackupFile.addEventListener("change", function () {
    const file = importBackupFile.files && importBackupFile.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const data = JSON.parse(e.target.result);
        if (!data || data.app !== "Envision & Become 2027") {
          alert("Please choose a valid Envision & Become 2027 backup file.");
          return;
        }

        if (
          !confirm(
            "Restore this backup? This will replace your current board with the saved backup data.",
          )
        ) {
          return;
        }

        wordOfYear = data.wordOfYear || wordOfYear;
        affirmations = Array.isArray(data.affirmations)
          ? data.affirmations
          : affirmations;
        visions = Array.isArray(data.visions) ? data.visions : [];
        masterBoardImages = data.masterBoardImages || {};
        bibleEntries = Array.isArray(data.bibleEntries)
          ? data.bibleEntries
          : [];
        fastingEntries = Array.isArray(data.fastingEntries)
          ? data.fastingEntries
          : [];
        fastTypes = Array.isArray(data.fastTypes) ? data.fastTypes : fastTypes;
        fastPurposes = Array.isArray(data.fastPurposes)
          ? data.fastPurposes
          : fastPurposes;
        prayerEntries = Array.isArray(data.prayerEntries)
          ? data.prayerEntries
          : [];
        prayerCategories = Array.isArray(data.prayerCategories)
          ? data.prayerCategories
          : prayerCategories;
        testimonyEntries = Array.isArray(data.testimonyEntries)
          ? data.testimonyEntries
          : [];
        resolutions = Array.isArray(data.resolutions) ? data.resolutions : [];
        categories = Array.isArray(data.categories)
          ? data.categories
          : categories;
        diaryEntries = Array.isArray(data.diaryEntries)
          ? data.diaryEntries
          : [];
        customFocusAreas = Array.isArray(data.customFocusAreas)
          ? data.customFocusAreas
          : [];
        moods = Array.isArray(data.moods) ? data.moods : moods;

        saveData();
        renderWordOfYear();
        renderAffirmation();
        displayVisions();
        displayBibleEntries();
        displayFastingEntries();
        displayPrayerEntries();
        displayTestimonies();
        displayResolutions();
        renderMonthGrid();
        renderProgressDashboard();
        alert("Your 2027 backup has been restored successfully!");
      } catch (err) {
        alert(
          "Could not read that backup file. Please check the file and try again.",
        );
      } finally {
        importBackupFile.value = "";
      }
    };
    reader.readAsText(file);
  });
}
/* FLAGSHIP LUXURY DARK, FOCUSED PAGE SWITCHER, GUIDE & SUMMARY CARD */
(function initFlagshipEnhancements() {
  const htmlEl = document.documentElement;
  const savedTheme = localStorage.getItem("envision_main_theme") || "dark";
  htmlEl.setAttribute("data-theme", savedTheme);

  const themeBtn = document.getElementById("theme-toggle-btn");
  if (themeBtn) {
    themeBtn.textContent =
      savedTheme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode";
    themeBtn.addEventListener("click", () => {
      const next =
        htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      htmlEl.setAttribute("data-theme", next);
      localStorage.setItem("envision_main_theme", next);
      themeBtn.textContent = next === "dark" ? "☀ Light Mode" : "🌙 Dark Mode";
    });
  }

  const allSectionIds = [
    "resolutions",
    "vision",
    "faith",
    "monthly",
    "progress",
  ];
  const welcomeHero = document.querySelector(".welcome-section");
  const navLinks = document.querySelectorAll("#flagship-main-nav a[data-sec]");
  const brandHome = document.getElementById("brand-home-link");

  function showPageSection(secId) {
    const showAll = !secId || secId === "all";
    const motiveRibbon = document.querySelector(".motive-ribbon");
    if (welcomeHero) welcomeHero.style.display = showAll ? "" : "none";
    if (motiveRibbon) motiveRibbon.style.display = showAll ? "" : "none";
    allSectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.style.display = showAll || id === secId ? "" : "none";
    });
    navLinks.forEach((a) =>
      a.classList.toggle("active-sec-tab", a.dataset.sec === secId),
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (brandHome) {
    brandHome.addEventListener("click", (e) => {
      e.preventDefault();
      showPageSection("all");
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      showPageSection(link.dataset.sec);
    });
  });

  document.querySelectorAll('.hero-cta-row a[href^="#"]').forEach((cta) => {
    cta.addEventListener("click", (e) => {
      const target = cta.getAttribute("href").replace("#", "");
      if (allSectionIds.includes(target)) {
        e.preventDefault();
        showPageSection(target);
      }
    });
  });
  const mainMantras = [
    "To envision is to see your 2027 future clearly; to become is to honor it with faith, discipline, and daily action.",
    "Small, faithful steps each month build an extraordinary 2027.",
    'Anchor every goal in your "why" and let faith turn obstacles into stepping stones.',
    "You are becoming the person your 2027 vision requires, one intentional day at a time.",
  ];
  let mIdx = 0;
  const nextMantraBtn = document.getElementById("next-main-mantra-btn");
  const mantraText = document.getElementById("main-mantra-text");
  if (nextMantraBtn && mantraText) {
    nextMantraBtn.addEventListener("click", () => {
      mIdx = (mIdx + 1) % mainMantras.length;
      mantraText.textContent = mainMantras[mIdx];
    });
  }

  const guideModal = document.getElementById("main-guide-modal");
  const openGuideBtn = document.getElementById("open-guide-btn");
  const closeGuideBtn = document.getElementById("close-guide-modal");
  if (openGuideBtn && guideModal)
    openGuideBtn.addEventListener("click", () =>
      guideModal.classList.remove("hidden"),
    );
  if (closeGuideBtn && guideModal)
    closeGuideBtn.addEventListener("click", () =>
      guideModal.classList.add("hidden"),
    );

  const summaryModal = document.getElementById("main-summary-modal");
  const openSummaryBtn = document.getElementById("open-summary-btn");
  const closeSummaryBtn = document.getElementById("close-summary-modal");

  function collectMainGoals() {
    const cards = Array.from(
      document.querySelectorAll(
        "#resolution-list .resolution-card, #resolution-list article",
      ),
    );
    return cards.map((card) => {
      const title =
        card.querySelector("h3, h4")?.textContent?.trim() || "2027 Resolution";
      const meta =
        card.querySelector("p:nth-of-type(2)")?.textContent?.trim() ||
        "Active 2027 Intention";
      return { title, meta };
    });
  }

  if (openSummaryBtn && summaryModal) {
    openSummaryBtn.addEventListener("click", () => {
      const items = collectMainGoals();
      const pctEl = document.getElementById("progress-percent");
      const pctText = pctEl ? pctEl.textContent.trim() : "2027";
      document.getElementById("poster-overall-pct").textContent =
        `${pctText} Momentum`;
      const listEl = document.getElementById("poster-goals-list");
      listEl.innerHTML = items.length
        ? items
            .map(
              (g) =>
                `<li><strong>${g.title}</strong><span>${g.meta}</span></li>`,
            )
            .join("")
        : "<li><strong>My 2027 Vision &amp; Faith Journey</strong><span>Add resolutions in Envision to showcase them on your Summary Card.</span></li>";
      document.getElementById("summary-copy-msg").textContent = "";
      summaryModal.classList.remove("hidden");
    });
  }

  if (closeSummaryBtn && summaryModal)
    closeSummaryBtn.addEventListener("click", () =>
      summaryModal.classList.add("hidden"),
    );

  const copyBtn = document.getElementById("copy-summary-text-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const items = collectMainGoals();
      const text = [
        "ENVISION & BECOME · LIFE IN PROGRESS 2027",
        "",
        ...items.map((g, i) => `${i + 1}. ${g.title}: ${g.meta}`),
      ].join("\n");
      try {
        await navigator.clipboard.writeText(text);
        document.getElementById("summary-copy-msg").textContent = "✓ Copied!";
      } catch {}
    });
  }

  const pdfBtn = document.getElementById("print-summary-pdf-btn");
  if (pdfBtn) pdfBtn.addEventListener("click", () => window.print());

  const pngBtn = document.getElementById("download-summary-png-btn");
  if (pngBtn) {
    pngBtn.addEventListener("click", () => {
      const items = collectMainGoals();
      const pctText =
        document.getElementById("poster-overall-pct")?.textContent || "2027";
      const canvas = document.createElement("canvas");
      canvas.width = 960;
      canvas.height = 240 + Math.max(items.length, 1) * 88;
      const ctx = canvas.getContext("2d");
      const grad = ctx.createLinearGradient(0, 0, 960, canvas.height);
      grad.addColorStop(0, "#241121");
      grad.addColorStop(1, "#3b1e36");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#f3d5b5";
      ctx.font = "bold 16px sans-serif";
      ctx.fillText("ENVISION & BECOME · LIFE IN PROGRESS 2027", 52, 56);
      ctx.textAlign = "right";
      ctx.fillText(pctText.toUpperCase(), 908, 56);
      ctx.textAlign = "left";
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 36px Georgia, serif";
      ctx.fillText("My 2027 Intentions & Progress", 52, 108);
      (items.length
        ? items
        : [
            {
              title: "My 2027 Vision & Faith Journey",
              meta: "Envision & Become · Life in Progress 2027",
            },
          ]
      ).forEach((g, i) => {
        const y = 142 + i * 88;
        ctx.fillStyle = "rgba(255,255,255,0.09)";
        ctx.fillRect(52, y, 856, 72);
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 18px sans-serif";
        ctx.fillText(g.title.slice(0, 68), 72, y + 30);
        ctx.fillStyle = "#e6cde1";
        ctx.font = "14px sans-serif";
        ctx.fillText(g.meta.slice(0, 84), 72, y + 54);
      });
      ctx.fillStyle = "#f3d5b5";
      ctx.font = "14px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(
        "Designed by Tammy Richards · Envision & Become · Life in Progress 2027",
        480,
        canvas.height - 26,
      );
      const a = document.createElement("a");
      a.download = "envision-become-2027-summary.png";
      a.href = canvas.toDataURL("image/png");
      a.click();
      document.getElementById("summary-copy-msg").textContent =
        "✓ PNG Downloaded!";
    });
  }
})();
/* PHASE B: ACCORDION LIST ROWS, PHOTO-TILE VISION CARDS & SCRIPTURE SPOTLIGHT */
(function initCompactAndFaithUpgrades() {
  const SCRIPTURE_KEY = "envision_scripture_spotlight_2027";
  const defaultScriptures = {
    "Scripture of the Day": "“Be still, and know that I am God.” (Psalm 46:10)",
    "Scripture of the Week":
      "“Commit to the Lord whatever you do, and he will establish your plans.” (Proverbs 16:3)",
    "Scripture of the Month":
      "“I can do all this through him who gives me strength.” (Philippians 4:13)",
  };
  let savedScriptures =
    JSON.parse(localStorage.getItem(SCRIPTURE_KEY)) || defaultScriptures;

  const cadSelect = document.getElementById("scripture-cadence-select");
  const cadBadge = document.getElementById("scripture-cadence-badge");
  const activeVerseEl = document.getElementById("active-scripture-text");
  const editVerseBtn = document.getElementById("edit-scripture-btn");
  const verseForm = document.getElementById("scripture-spotlight-form");
  const verseInput = document.getElementById("spotlight-verse-input");
  const cancelVerseBtn = document.getElementById("cancel-scripture-btn");

  function renderScriptureSpotlight() {
    if (!cadSelect || !activeVerseEl) return;
    const key = cadSelect.value;
    cadBadge.textContent = key.toUpperCase();
    activeVerseEl.textContent = savedScriptures[key] || defaultScriptures[key];
  }

  if (cadSelect) {
    cadSelect.addEventListener("change", renderScriptureSpotlight);
    renderScriptureSpotlight();
  }
  if (editVerseBtn && verseForm) {
    editVerseBtn.addEventListener("click", () => {
      verseInput.value = savedScriptures[cadSelect.value] || "";
      verseForm.classList.remove("hidden");
      verseInput.focus();
    });
  }
  if (cancelVerseBtn && verseForm)
    cancelVerseBtn.addEventListener("click", () =>
      verseForm.classList.add("hidden"),
    );
  if (verseForm) {
    verseForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = verseInput.value.trim();
      if (!val) return;
      savedScriptures[cadSelect.value] = val;
      localStorage.setItem(SCRIPTURE_KEY, JSON.stringify(savedScriptures));
      verseForm.classList.add("hidden");
      renderScriptureSpotlight();
    });
  }

  function renderUnifiedFaithFeed() {
    const host = document.getElementById("faith-all-list");
    if (!host) return;
    host.classList.add("accordion-list-mode");
    const items = [];
    (bibleEntries || []).forEach((b) =>
      items.push({
        kind: "bible",
        badge: "Scripture Reading",
        id: b.id,
        title: b.passage,
        sub: b.date,
        body: [b.verse, b.notes].filter(Boolean).join(" — "),
      }),
    );
    (fastingEntries || []).forEach((f) =>
      items.push({
        kind: "fasting",
        badge: "Fasting Schedule",
        id: f.id,
        title: f.type,
        sub: `${f.purpose} · ${f.dates} (${f.status})`,
        body: f.focus || "",
      }),
    );
    (prayerEntries || []).forEach((p) =>
      items.push({
        kind: "prayers",
        badge: "Active Prayer",
        id: p.id,
        title: p.title,
        sub: `${p.category} · ${p.prayedAt}`,
        body: p.details || "",
      }),
    );
    (testimonyEntries || []).forEach((t) =>
      items.push({
        kind: "testimonies",
        badge: "Answered Prayer",
        id: t.id,
        title: t.title,
        sub: `${t.category} · ${t.answeredAt}`,
        body: t.story || "",
      }),
    );

    if (!items.length) {
      host.innerHTML =
        '<div class="empty-state" style="padding:28px"><h3>No faith entries logged yet</h3><p>Use the tabs above to log Bible readings, fasts, prayers, or testimonies.</p></div>';
      return;
    }

    host.innerHTML = items
      .map(
        (it) => `
      <article class="accordion-item-card">
        <button type="button" class="accordion-row-trigger" data-acc-toggle>
          <div class="accordion-row-left">
            <span class="resolution-category" style="margin:0">${it.badge}</span>
            <span class="accordion-row-title">${it.title}</span>
            <span class="accordion-row-meta">${it.sub}</span>
          </div>
          <span class="accordion-chevron">▾</span>
        </button>
        <div class="accordion-body-panel">
          <p style="margin:0 0 12px">${it.body || "No additional notes recorded."}</p>
          <div style="display:flex;gap:8px;justify-content:flex-end">
            <button type="button" class="edit-button" data-f-edit="${it.kind}:${it.id}">Edit</button>
            <button type="button" class="delete-button" data-f-del="${it.kind}:${it.id}">Delete</button>
          </div>
        </div>
      </article>
    `,
      )
      .join("");
  }
  function wrapAsAccordionList(
    containerId,
    titleSelector,
    badgeSelector,
    metaSelector,
  ) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.classList.add("accordion-list-mode");
    container.querySelectorAll("article").forEach((card) => {
      if (card.dataset.accReady) return;
      card.dataset.accReady = "1";
      const titleText =
        card.querySelector(titleSelector)?.textContent?.trim() || "Item";
      const badgeText =
        card.querySelector(badgeSelector)?.textContent?.trim() || "";
      const metaText =
        card.querySelector(metaSelector)?.textContent?.trim() || "";

      const panel = document.createElement("div");
      panel.className = "accordion-body-panel";
      while (card.firstChild) panel.appendChild(card.firstChild);

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "accordion-row-trigger";
      trigger.setAttribute("data-acc-toggle", "");
      trigger.innerHTML = `<div class="accordion-row-left">${badgeText ? `<span class="resolution-category" style="margin:0">${badgeText}</span>` : ""}<span class="accordion-row-title">${titleText}</span><span class="accordion-row-meta">${metaText}</span></div><span class="accordion-chevron">▾</span>`;

      card.classList.add("accordion-item-card");
      card.appendChild(trigger);
      card.appendChild(panel);
    });
  }

  function makeVisionPhotoTiles() {
    document.querySelectorAll("#vision-list .vision-card").forEach((card) => {
      if (card.dataset.tileReady) return;
      card.dataset.tileReady = "1";
      const titleText =
        card.querySelector("h3")?.textContent?.trim() || "Vision";
      const body = card.querySelector(".vision-card-body");
      if (!body) return;

      const bar = document.createElement("div");
      bar.className = "vision-tile-bar";
      bar.innerHTML = `<h4>${titleText}</h4><button type="button" class="expand-toggle-btn" data-tile-exp>Expand ▾</button>`;
      card.insertBefore(bar, body);
    });
  }

  document.addEventListener("click", (e) => {
    const accBtn = e.target.closest("[data-acc-toggle]");
    if (accBtn)
      accBtn.closest(".accordion-item-card")?.classList.toggle("is-open");

    const tileBtn = e.target.closest("[data-tile-exp]");
    if (tileBtn) {
      const card = tileBtn.closest(".vision-card");
      if (card) {
        const open = card.classList.toggle("is-open");
        tileBtn.textContent = open ? "Hide ▴" : "Expand ▾";
      }
    }

    const editAttr = e.target.closest("[data-f-edit]")?.dataset.fEdit;
    if (editAttr) {
      const [kind, rawId] = editAttr.split(":");
      const id = Number(rawId);
      if (kind === "bible") {
        const entry = bibleEntries.find((x) => x.id === id);
        if (!entry) return;
        const p = prompt("Edit Book, Chapter & Verses:", entry.passage);
        if (p !== null && p.trim()) entry.passage = p.trim();
        const n = prompt("Edit Notes / Revelation:", entry.notes || "");
        if (n !== null) entry.notes = n.trim();
        saveData();
        displayBibleEntries();
        renderUnifiedFaithFeed();
      } else if (kind === "prayers") {
        const entry = prayerEntries.find((x) => x.id === id);
        if (!entry) return;
        const t = prompt("Edit Prayer Title:", entry.title);
        if (t !== null && t.trim()) entry.title = t.trim();
        const d = prompt("Edit Full Prayer & Scripture:", entry.details || "");
        if (d !== null) entry.details = d.trim();
        saveData();
        displayPrayerEntries();
        renderUnifiedFaithFeed();
      } else if (kind === "fasting") {
        const entry = fastingEntries.find((x) => x.id === id);
        if (!entry) return;
        const dt = prompt("Edit Fasting Dates / Schedule:", entry.dates);
        if (dt !== null && dt.trim()) entry.dates = dt.trim();
        saveData();
        displayFastingEntries();
        renderUnifiedFaithFeed();
      }
    }

    const delAttr = e.target.closest("[data-f-del]")?.dataset.fDel;
    if (delAttr && confirm("Remove this faith entry?")) {
      const [kind, rawId] = delAttr.split(":");
      const id = Number(rawId);
      if (kind === "bible") {
        bibleEntries = bibleEntries.filter((x) => x.id !== id);
        displayBibleEntries();
      }
      if (kind === "fasting") {
        fastingEntries = fastingEntries.filter((x) => x.id !== id);
        displayFastingEntries();
      }
      if (kind === "prayers") {
        prayerEntries = prayerEntries.filter((x) => x.id !== id);
        displayPrayerEntries();
      }
      if (kind === "testimonies") {
        testimonyEntries = testimonyEntries.filter((x) => x.id !== id);
        displayTestimonies();
      }
      saveData();
      renderUnifiedFaithFeed();
    }
  });

  function applyAllCompactViews() {
    renderUnifiedFaithFeed();
    wrapAsAccordionList(
      "resolution-list",
      "h3",
      ".resolution-category",
      ".resolution-dates",
    );
    wrapAsAccordionList(
      "diary-entries-list",
      "h4",
      ".cadence-badge",
      ".resolution-dates",
    );
    makeVisionPhotoTiles();
  }

  const faithTabsEl = document.getElementById("faith-tabs");
  const allFaithListEl = document.getElementById("faith-all-list");
  if (faithTabsEl && allFaithListEl) {
    faithTabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-faithtab]");
      if (!btn) return;
      const tab = btn.dataset.faithtab;
      allFaithListEl.style.display = tab === "all" ? "" : "none";
      if (tab === "all")
        document
          .querySelectorAll(".faith-panel")
          .forEach((p) => (p.hidden = true));
    });
  }

  const observer = new MutationObserver(() => applyAllCompactViews());
  [
    "resolution-list",
    "vision-list",
    "diary-entries-list",
    "bible-list",
    "fasting-list",
    "prayer-list",
    "testimony-list",
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el, { childList: true });
  });

  applyAllCompactViews();
})();
document.getElementById("header-backup-btn")?.addEventListener("click", () => {
  document.getElementById("export-backup-btn")?.click();
});

document.getElementById("header-restore-btn")?.addEventListener("click", () => {
  document.getElementById("import-backup-file")?.click();
});
