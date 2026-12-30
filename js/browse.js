const filterForm = document.querySelector("#filter-form");
const resultsList = document.querySelector("#results-list");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");

// read everything the user picked in the filters
function readChoices() {
  const paymentBoxes = filterForm.querySelectorAll('input[name="pay"]:checked');
  const payments = Array.from(paymentBoxes).map(function (box) {
    return box.value;
  });

  return {
    search: filterForm.search.value.trim().toLowerCase(),
    category: filterForm.category.value,
    day: filterForm.day.value,
    time: filterForm.time.value,
    mode: filterForm.mode.value,
    payments: payments,
    budget: filterForm.budget.value === "" ? null : Number(filterForm.budget.value),
    partial: filterForm.partial.checked,
    savedOnly: filterForm.savedOnly.checked
  };
}

// every word typed has to be somewhere in the provider info
function matchesSearch(provider, search) {
  if (search === "") {
    return true;
  }
  const text = (provider.name + " " + provider.skill + " " + provider.courses.join(" ") + " " +
    categoryText(provider) + " " + provider.skills.join(" ")).toLowerCase();
  const words = search.split(" ");
  return words.every(function (word) {
    return text.includes(word);
  });
}

// is the provider free on this day/time. "any" means the user didnt choose
function isFreeAt(provider, day, time) {
  if (day === "any" && time === "any") {
    return true;
  }
  if (time === "any") {
    return provider.available[day] !== undefined;
  }
  if (day === "any") {
    return Object.values(provider.available).some(function (parts) {
      return parts.includes(time);
    });
  }
  return provider.available[day] !== undefined && provider.available[day].includes(time);
}

function matchesMode(provider, mode) {
  return mode === "any" || provider.mode === "both" || provider.mode === mode;
}

function withinBudget(provider, budget) {
  return budget === null || provider.price <= budget;
}

// smart match: 40 search + 30 time + 15 mode + 15 budget = 100
function matchScore(provider, choices) {
  let score = 0;
  if (matchesSearch(provider, choices.search)) {
    score += 40;
  }
  if (isFreeAt(provider, choices.day, choices.time)) {
    score += 30;
  }
  if (matchesMode(provider, choices.mode)) {
    score += 15;
  }
  if (withinBudget(provider, choices.budget)) {
    score += 15;
  }
  return score;
}

// the normal filters (these hide providers)
function matchesCategory(provider, category) {
  return category === "all" || provider.categories.includes(category);
}

// no box ticked = show all payment types
function matchesPayment(provider, payments) {
  if (payments.length === 0) {
    return true;
  }
  return paymentTypes(provider).some(function (type) {
    return payments.includes(type);
  });
}

// main function: filter -> score -> sort -> draw the cards
function updateResults() {
  const choices = readChoices();
  const hasPreference = choices.search !== "" || choices.day !== "any" || choices.time !== "any" ||
    choices.mode !== "any" || choices.budget !== null;

  let matches = providers.filter(function (provider) {
    return matchesCategory(provider, choices.category) &&
      matchesPayment(provider, choices.payments) &&
      (!choices.savedOnly || isFavourite(provider.id));
  });

  let scored = matches.map(function (provider) {
    return { provider: provider, score: matchScore(provider, choices) };
  });

  // without partial matches keep only the 100% ones
  if (!choices.partial) {
    scored = scored.filter(function (entry) {
      return entry.score === 100;
    });
  }

  // best score first, then best rating
  scored.sort(function (a, b) {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return b.provider.rating - a.provider.rating;
  });

  // remove old cards and add the new ones
  resultsList.innerHTML = "";
  scored.forEach(function (entry) {
    const badgeScore = hasPreference ? entry.score : null;
    resultsList.appendChild(createProviderCard(entry.provider, badgeScore));
  });

  // count text and the empty message
  const count = scored.length;
  let countText = count + (count === 1 ? " provider found" : " providers found");
  if (hasPreference && count > 1) {
    countText += ", sorted by match score";
  }
  resultsCount.textContent = countText;
  emptyState.hidden = count > 0;
}

// update the list on any change
filterForm.addEventListener("input", updateResults);

filterForm.addEventListener("submit", function (event) {
  event.preventDefault();
  updateResults();
});

// reset fires before the fields are cleared, so wait a moment
filterForm.addEventListener("reset", function () {
  setTimeout(updateResults, 0);
});

document.querySelector("#empty-reset").addEventListener("click", function () {
  filterForm.reset();
});

document.querySelector("#empty-partial").addEventListener("click", function () {
  filterForm.partial.checked = true;
  updateResults();
});

resultsList.addEventListener("click", function (event) {
  if (event.target.classList.contains("btn-save") && filterForm.savedOnly.checked) {
    updateResults();
  }
});

// browse.html?category=design selects that category at start
const startCategory = new URLSearchParams(window.location.search).get("category");
if (startCategory && CATEGORIES[startCategory]) {
  filterForm.category.value = startCategory;
}

updateResults();
