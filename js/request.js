// which provider (request.html?id=3)
const requestId = Number(new URLSearchParams(window.location.search).get("id"));
const requestProvider = findProvider(requestId);

const bookingForm = document.querySelector("#booking-form");
const formStatus = document.querySelector("#form-status");
const confirmation = document.querySelector("#confirmation");
const integrityBox = document.querySelector("#integrity-box");

const nameField = document.querySelector("#name");
const emailField = document.querySelector("#email");
const idField = document.querySelector("#student-id");
const dateField = document.querySelector("#date");
const timeField = document.querySelector("#time");
const durationField = document.querySelector("#duration");
const sessionsField = document.querySelector("#sessions");
const groupField = document.querySelector("#group");
const modeField = document.querySelector("#mode");
const goalField = document.querySelector("#goal");
const pledgeField = document.querySelector("#pledge");

// integrity guard: a request with these words is stopped
const BANNED_PHRASES = [
  "do my assignment",
  "do my homework",
  "do my project",
  "solve my assignment",
  "solve my homework",
  "write my report",
  "write my essay",
  "take my exam",
  "take my quiz",
  "exam answers",
  "quiz answers"
];

// booking rules
const MAX_DAYS_AHEAD = 30;
const DISCOUNT_SESSIONS = 4;
const DISCOUNT_RATE = 0.1;

if (requestProvider === undefined) {
  document.querySelector("#request-title").textContent = "Choose a provider first";
  document.querySelector("#no-provider").hidden = false;
} else {
  setUpPage(requestProvider);
}

// put the provider info in the page
function setUpPage(provider) {
  const name = firstName(provider);
  document.title = "Campus Skills Hub | Request a session with " + provider.name;
  document.querySelector("#request-title").textContent = "Request a session with " + provider.name;
  document.querySelector("#request-lead").textContent = provider.skill + ". " + modeText(provider.mode) + ". " + priceText(provider) + ".";
  document.querySelector("#back-link").href = "details.html?id=" + provider.id;
  document.querySelector("#back-link").textContent = "Back to " + name + "'s profile";
  document.querySelector("#date-hint").textContent = "Today or later, up to " + MAX_DAYS_AHEAD + " days ahead. " + name + " is free on " + availableDayLabels(provider).join(", ") + ".";

  // date picker only allows today up to +30 days (checked again in validateDate)
  const today = startOfToday();
  const lastDay = new Date(today);
  lastDay.setDate(lastDay.getDate() + MAX_DAYS_AHEAD);
  dateField.min = toDateValue(today);
  dateField.max = toDateValue(lastDay);

  // mode and payment options depend on the provider
  if (provider.mode !== "inperson") {
    modeField.add(new Option("Online", "online"));
  }
  if (provider.mode !== "online") {
    modeField.add(new Option("In person, on campus", "inperson"));
  }

  const paymentOptions = document.querySelector("#payment-options");
  const types = paymentTypes(provider);
  if (types.includes("free")) {
    paymentOptions.innerHTML = "<p>" + name + " is a volunteer. Sessions are free.</p>";
  } else {
    let html = "";
    if (types.includes("paid")) {
      html += '<label class="choice"><input type="radio" name="payment" value="jod" checked> Jordanian dinars (JOD)</label>';
    }
    if (types.includes("credits")) {
      html += '<label class="choice"><input type="radio" name="payment" value="credits"' + (types.includes("paid") ? "" : " checked") + "> Skill Credits</label>";
    }
    paymentOptions.innerHTML = html;
  }

  document.querySelector("#request-content").hidden = false;
  updateEstimate();
}

// date helpers
function startOfToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function toDateValue(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return date.getFullYear() + "-" + month + "-" + day;
}

function parseDateValue(value) {
  const parts = value.split("-");
  if (parts.length !== 3) {
    return null;
  }
  return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
}

function dayLabel(dayKey) {
  const found = DAYS.find(function (day) {
    return day.key === dayKey;
  });
  return found ? found.label : "Friday";
}

// times the provider is free that day and not booked
function freeTimes(provider, dayKey) {
  const parts = provider.available[dayKey] || [];
  let times = [];
  parts.forEach(function (part) {
    times = times.concat(TIME_SLOTS[part]);
  });
  return times.filter(function (time) {
    return !provider.booked.includes(dayKey + " " + time);
  });
}

// cost = price x sessions x hours. 10% off for 4+ sessions, then split by the group
function calculateCost(rate, sessions, minutes, groupSize) {
  const subtotal = rate * sessions * (minutes / 60);
  const discount = sessions >= DISCOUNT_SESSIONS ? subtotal * DISCOUNT_RATE : 0;
  const total = subtotal - discount;
  return {
    subtotal: subtotal,
    discount: discount,
    total: total,
    each: total / groupSize
  };
}

function formatAmount(value, unit) {
  if (unit === "credits") {
    return Number(value.toFixed(1)) + " credits";
  }
  return value.toFixed(2) + " JOD";
}

function chosenPayment() {
  const checked = bookingForm.querySelector('input[name="payment"]:checked');
  return checked ? checked.value : "free";
}

// updates the cost box, runs on every input
function updateEstimate() {
  const provider = requestProvider;
  const payment = chosenPayment();
  const rate = payment === "jod" ? provider.price : (payment === "credits" ? provider.credits : 0);
  const unit = payment === "credits" ? "credits" : "jod";

  const sessions = Number(sessionsField.value);
  const minutes = Number(durationField.value);
  const groupSize = Number(groupField.value);
  const inputsOk = Number.isInteger(sessions) && sessions >= 1 && sessions <= 10 &&
    Number.isInteger(groupSize) && groupSize >= 1 && groupSize <= 5;

  const rows = {
    rate: document.querySelector("#est-rate"),
    subtotalLabel: document.querySelector("#est-subtotal-label"),
    subtotal: document.querySelector("#est-subtotal"),
    discount: document.querySelector("#est-discount"),
    total: document.querySelector("#est-total"),
    eachLabel: document.querySelector("#est-each-label"),
    each: document.querySelector("#est-each")
  };

  rows.rate.textContent = payment === "free" ? "Free" : formatAmount(rate, unit);

  if (!inputsOk) {
    rows.subtotalLabel.textContent = "Sessions";
    rows.eachLabel.textContent = "Each student";
    rows.subtotal.textContent = rows.discount.textContent = rows.total.textContent = rows.each.textContent = "-";
    return null;
  }

  const cost = calculateCost(rate, sessions, minutes, groupSize);
  rows.subtotalLabel.textContent = sessions + (sessions === 1 ? " session of " : " sessions of ") + minutes + " minutes";
  rows.subtotal.textContent = formatAmount(cost.subtotal, unit);
  rows.discount.textContent = cost.discount > 0 ? "-" + formatAmount(cost.discount, unit) : "None";
  rows.total.textContent = formatAmount(cost.total, unit);
  rows.eachLabel.textContent = groupSize === 1 ? "You pay" : "Each student (circle of " + groupSize + ")";
  rows.each.textContent = formatAmount(cost.each, unit);

  return { cost: cost, unit: unit, sessions: sessions, minutes: minutes, groupSize: groupSize, payment: payment };
}

// validation: one function per field, returns true when its ok
function validateName() {
  if (nameField.value.trim().length < 3) {
    return showError(nameField, "Enter your full name (at least 3 letters).");
  }
  return clearError(nameField);
}

function validateEmail() {
  const value = emailField.value.trim().toLowerCase();
  if (value === "") {
    return showError(emailField, "Enter your university email.");
  }
  if (!isEmail(value)) {
    return showError(emailField, "This does not look like an email address.");
  }
  if (!value.endsWith(".edu.jo")) {
    return showError(emailField, "Use your university email. It should end with .edu.jo");
  }
  return clearError(emailField);
}

function validateStudentId() {
  if (!/^[0-9]{10}$/.test(idField.value.trim())) {
    return showError(idField, "The student ID must be exactly 10 digits, numbers only.");
  }
  return clearError(idField);
}

// not in the past, max 30 days ahead, and the provider must be free that day
function validateDate() {
  const date = parseDateValue(dateField.value);
  if (date === null) {
    return showError(dateField, "Choose a date.");
  }

  const dayMs = 24 * 60 * 60 * 1000;
  const daysAhead = Math.round((date - startOfToday()) / dayMs);
  if (daysAhead < 0) {
    return showError(dateField, "This date is in the past. Choose today or a later date.");
  }
  if (daysAhead > MAX_DAYS_AHEAD) {
    return showError(dateField, "You can book up to " + MAX_DAYS_AHEAD + " days ahead only.");
  }

  const dayKey = DAY_KEYS[date.getDay()];
  if (requestProvider.available[dayKey] === undefined) {
    return showError(dateField, firstName(requestProvider) + " is not free on " + dayLabel(dayKey) + ". Free days: " + availableDayLabels(requestProvider).join(", ") + ".");
  }
  return clearError(dateField);
}

// the time must be free and not already booked
function validateTime() {
  const time = timeField.value;
  if (time === "") {
    return showError(timeField, "Choose a start time.");
  }

  const date = parseDateValue(dateField.value);
  if (date === null) {
    return clearError(timeField);
  }

  const dayKey = DAY_KEYS[date.getDay()];
  const free = freeTimes(requestProvider, dayKey);
  if (free.length === 0) {
    return clearError(timeField);
  }

  const suggestion = " Free times on " + dayLabel(dayKey) + ": " + free.join(", ") + ".";
  if (requestProvider.booked.includes(dayKey + " " + time)) {
    return showError(timeField, "This time is already booked." + suggestion);
  }
  if (!free.includes(time)) {
    return showError(timeField, firstName(requestProvider) + " is not free at " + time + " on " + dayLabel(dayKey) + "." + suggestion);
  }
  return clearError(timeField);
}

function validateSessions() {
  const value = Number(sessionsField.value);
  if (!Number.isInteger(value) || value < 1 || value > 10) {
    return showError(sessionsField, "Enter a whole number of sessions from 1 to 10.");
  }
  return clearError(sessionsField);
}

function validateGroup() {
  const value = Number(groupField.value);
  if (!Number.isInteger(value) || value < 1 || value > 5) {
    return showError(groupField, "A Study Circle has 1 to 5 students.");
  }
  return clearError(groupField);
}

// gives back the banned phrase if there is one
function findBannedPhrase(text) {
  const lowerText = text.toLowerCase();
  return BANNED_PHRASES.find(function (phrase) {
    return lowerText.includes(phrase);
  });
}

// goal needs 20+ characters and no banned phrase
function validateGoal() {
  const goal = goalField.value.trim();
  const banned = findBannedPhrase(goal);

  integrityBox.hidden = banned === undefined;

  if (banned !== undefined) {
    return showError(goalField, 'Your request contains "' + banned + '". Sessions are for learning only, so this request cannot be sent.');
  }
  if (goal.length < 20) {
    return showError(goalField, "Describe your learning goal in at least 20 characters (" + goal.length + " so far).");
  }
  return clearError(goalField);
}

function validatePledge() {
  if (!pledgeField.checked) {
    return showError(pledgeField, "Tick the box to accept the integrity pledge.");
  }
  return clearError(pledgeField);
}

// each field with its check function
const checks = [
  [nameField, validateName],
  [emailField, validateEmail],
  [idField, validateStudentId],
  [dateField, validateDate],
  [timeField, validateTime],
  [sessionsField, validateSessions],
  [groupField, validateGroup],
  [goalField, validateGoal],
  [pledgeField, validatePledge]
];

checks.forEach(function (check) {
  watchField(check[0], check[1]);
});
clearStatusWhenFixed(bookingForm, formStatus);

// check banned words while typing, so the policy box shows before the next click
goalField.addEventListener("input", function () {
  if (findBannedPhrase(goalField.value) !== undefined) {
    validateGoal();
  }
});

dateField.addEventListener("change", function () {
  if (timeField.value !== "") {
    validateTime();
  }
});

bookingForm.addEventListener("input", updateEstimate);

// on send: stop the real submit and run all the checks
bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const invalidFields = [];
  checks.forEach(function (check) {
    if (!check[1]()) {
      invalidFields.push(check[0]);
    }
  });

  if (invalidFields.length > 0) {
    formStatus.textContent = invalidFields.length === 1
      ? "Please fix the field marked above."
      : "Please fix the " + invalidFields.length + " fields marked above.";
    invalidFields[0].focus();
    return;
  }

  formStatus.textContent = "";
  showConfirmation();
});

// simulated confirmation with a reference number. nothing is sent
function showConfirmation() {
  const estimate = updateEstimate();
  const year = new Date().getFullYear();
  const number = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
  const date = parseDateValue(dateField.value);

  document.querySelector("#confirm-reference").textContent = "CSH-" + year + "-" + number;

  const lines = [
    "Learner: " + nameField.value.trim(),
    "Provider: " + requestProvider.name,
    "First session: " + dayLabel(DAY_KEYS[date.getDay()]) + " " + dateField.value + " at " + timeField.value,
    estimate.sessions + (estimate.sessions === 1 ? " session of " : " sessions of ") + estimate.minutes + " minutes, " + modeField.options[modeField.selectedIndex].text.toLowerCase(),
    "Total: " + (estimate.payment === "free" ? "Free" : formatAmount(estimate.cost.total, estimate.unit)) +
      (estimate.groupSize > 1 && estimate.payment !== "free" ? " (" + formatAmount(estimate.cost.each, estimate.unit) + " each for " + estimate.groupSize + " students)" : "")
  ];

  const summary = document.querySelector("#confirm-summary");
  summary.innerHTML = "";
  lines.forEach(function (line) {
    const item = document.createElement("li");
    item.textContent = line;
    summary.appendChild(item);
  });

  bookingForm.hidden = true;
  confirmation.hidden = false;
  confirmation.focus();
}

// start a new request
document.querySelector("#new-request").addEventListener("click", function () {
  bookingForm.reset();
  checks.forEach(function (check) {
    clearError(check[0]);
  });
  integrityBox.hidden = true;
  confirmation.hidden = true;
  bookingForm.hidden = false;
  updateEstimate();
  nameField.focus();
});
