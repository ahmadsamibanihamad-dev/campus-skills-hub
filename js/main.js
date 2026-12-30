// tells the css that js is on (needed for the phone menu)
document.documentElement.classList.add("js");

// phone menu button
const menuButton = document.querySelector("#menu-button");
const navList = document.querySelector("#nav-list");

if (menuButton && navList) {
  menuButton.addEventListener("click", function () {
    const isOpen = navList.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  // Esc closes the menu
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && navList.classList.contains("open")) {
      navList.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.focus();
    }
  });
}

// get one provider by its id
function findProvider(id) {
  return providers.find(function (provider) {
    return provider.id === id;
  });
}

// text helpers for the cards
function modeText(mode) {
  if (mode === "online") {
    return "Online";
  }
  if (mode === "inperson") {
    return "In person";
  }
  return "Online or in person";
}

// free / credits / paid
function paymentTypes(provider) {
  const types = [];
  if (provider.price > 0) {
    types.push("paid");
  }
  if (provider.credits > 0) {
    types.push("credits");
  }
  if (types.length === 0) {
    types.push("free");
  }
  return types;
}

function creditText(credits) {
  return credits + (credits === 1 ? " Skill Credit" : " Skill Credits");
}

// the price line on a card
function priceText(provider) {
  if (provider.price > 0 && provider.credits > 0) {
    return provider.price + " JOD or " + creditText(provider.credits) + " per hour";
  }
  if (provider.price > 0) {
    return provider.price + " JOD per hour";
  }
  if (provider.credits > 0) {
    return creditText(provider.credits) + " per hour";
  }
  return "Free (volunteer)";
}

function categoryText(provider) {
  return provider.categories.map(function (key) {
    return CATEGORIES[key];
  }).join(", ");
}

// names of the days the provider is free
function availableDayLabels(provider) {
  return DAYS.filter(function (day) {
    return provider.available[day.key] !== undefined;
  }).map(function (day) {
    return day.label;
  });
}

function firstName(provider) {
  return provider.name.split(" ")[0];
}

// saved providers, kept in localStorage
const FAVOURITES_KEY = "csh-favourites";

// try/catch because storage can be blocked in some browsers
function getFavourites() {
  try {
    const saved = localStorage.getItem(FAVOURITES_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    return [];
  }
}

function isFavourite(id) {
  return getFavourites().includes(id);
}

// save it if its not saved, remove it if it is
function toggleFavourite(id) {
  let favourites = getFavourites();
  if (favourites.includes(id)) {
    favourites = favourites.filter(function (savedId) {
      return savedId !== id;
    });
  } else {
    favourites.push(id);
  }
  try {
    localStorage.setItem(FAVOURITES_KEY, JSON.stringify(favourites));
  } catch (error) {
  }
  return favourites.includes(id);
}

// builds one card. score is the match % (null = no badge)
function createProviderCard(provider, score) {
  const item = document.createElement("li");

  let badges = "";
  if (score !== null) {
    badges += '<span class="badge badge-match">' + score + "% Match</span> ";
  }
  if (provider.learningOnly) {
    badges += '<span class="badge badge-learning">Learning only</span>';
  }

  const courses = provider.courses.length > 0 ? " (" + provider.courses.join(", ") + ")" : "";

  item.innerHTML =
    '<article class="card">' +
      '<div class="card-head">' +
        '<img class="avatar" src="' + provider.avatar + '" alt="Avatar of ' + provider.name + '" width="64" height="64">' +
        "<div><h3>" + provider.name + "</h3>" + badges + "</div>" +
      "</div>" +
      "<p>" + provider.skill + courses + "</p>" +
      '<ul class="card-meta">' +
        "<li>Category: " + categoryText(provider) + "</li>" +
        "<li>Mode: " + modeText(provider.mode) + "</li>" +
        "<li>Available: " + availableDayLabels(provider).join(", ") + "</li>" +
        "<li>Price: " + priceText(provider) + "</li>" +
        "<li>Rating: " + provider.rating + " out of 5</li>" +
      "</ul>" +
      '<div class="card-actions">' +
        '<a class="btn btn-outline" href="details.html?id=' + provider.id + '">View ' + firstName(provider) + "'s profile</a>" +
        '<button class="btn-save" type="button"></button>' +
      "</div>" +
    "</article>";

  // save button text follows the saved state
  const saveButton = item.querySelector(".btn-save");

  function showSavedState(saved) {
    saveButton.textContent = saved ? "Saved" : "Save";
    saveButton.setAttribute("aria-pressed", String(saved));
    saveButton.setAttribute("aria-label", (saved ? "Remove " : "Save ") + provider.name + (saved ? " from saved providers" : " to saved providers"));
  }

  showSavedState(isFavourite(provider.id));
  saveButton.addEventListener("click", function () {
    showSavedState(toggleFavourite(provider.id));
  });

  return item;
}

// form helpers. the message goes in the <p> under the field (field id + "-error")
function showError(field, message) {
  const box = document.querySelector("#" + field.id + "-error");
  box.textContent = message;
  field.setAttribute("aria-invalid", "true");
  return false;
}

function clearError(field) {
  const box = document.querySelector("#" + field.id + "-error");
  box.textContent = "";
  field.removeAttribute("aria-invalid");
  return true;
}

// check when the user leaves the field, and while typing if its already wrong
function watchField(field, check) {
  field.addEventListener("change", check);
  field.addEventListener("input", function () {
    if (field.getAttribute("aria-invalid") === "true") {
      check();
    }
  });
}

// remove the msg under the button when nothing is wrong anymore
function clearStatusWhenFixed(form, status) {
  form.addEventListener("input", function () {
    if (form.querySelector('[aria-invalid="true"]') === null) {
      status.textContent = "";
    }
  });
}

// simple email check: text@text.text
function isEmail(text) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);
}
