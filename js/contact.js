const contactForm = document.querySelector("#contact-form");
const contactStatus = document.querySelector("#contact-status");
const contactSuccess = document.querySelector("#contact-success");

const contactName = document.querySelector("#contact-name");
const contactEmail = document.querySelector("#contact-email");
const reasonField = document.querySelector("#reason");
const skillField = document.querySelector("#skill");
const offerField = document.querySelector("#offer");
const messageField = document.querySelector("#message");
const providerFields = document.querySelector("#provider-fields");

// checks, same idea as the request form
function checkContactName() {
  if (contactName.value.trim().length < 3) {
    return showError(contactName, "Enter your full name (at least 3 letters).");
  }
  return clearError(contactName);
}

function checkContactEmail() {
  if (!isEmail(contactEmail.value.trim())) {
    return showError(contactEmail, "Enter a valid email address, for example name@university.edu.jo");
  }
  return clearError(contactEmail);
}

function checkReason() {
  if (reasonField.value === "") {
    return showError(reasonField, "Choose what you want to do.");
  }
  return clearError(reasonField);
}

// skill and offer are only needed for "become a provider"
function checkSkill() {
  if (reasonField.value === "provider" && skillField.value.trim().length < 3) {
    return showError(skillField, "Tell us which skill or course you can teach.");
  }
  return clearError(skillField);
}

function checkOffer() {
  if (reasonField.value === "provider" && offerField.value === "") {
    return showError(offerField, "Choose how you want to offer your skill.");
  }
  return clearError(offerField);
}

function checkMessage() {
  const length = messageField.value.trim().length;
  if (length < 10) {
    return showError(messageField, "Write a message of at least 10 characters (" + length + " so far).");
  }
  return clearError(messageField);
}

const contactChecks = [
  [contactName, checkContactName],
  [contactEmail, checkContactEmail],
  [reasonField, checkReason],
  [skillField, checkSkill],
  [offerField, checkOffer],
  [messageField, checkMessage]
];

contactChecks.forEach(function (check) {
  watchField(check[0], check[1]);
});
clearStatusWhenFixed(contactForm, contactStatus);

// show the provider fields only when needed
function showProviderFields() {
  const isProvider = reasonField.value === "provider";
  providerFields.hidden = !isProvider;
  if (!isProvider) {
    clearError(skillField);
    clearError(offerField);
  }
}

reasonField.addEventListener("change", showProviderFields);

// nothing is sent, we just show the success message
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const invalidFields = [];
  contactChecks.forEach(function (check) {
    if (!check[1]()) {
      invalidFields.push(check[0]);
    }
  });

  if (invalidFields.length > 0) {
    contactStatus.textContent = invalidFields.length === 1
      ? "Please fix the field marked above."
      : "Please fix the " + invalidFields.length + " fields marked above.";
    invalidFields[0].focus();
    return;
  }

  contactStatus.textContent = "";
  document.querySelector("#success-text").textContent = reasonField.value === "provider"
    ? "Thank you, " + contactName.value.trim() + ". Your request to teach " + skillField.value.trim() + " has been recorded."
    : "Thank you, " + contactName.value.trim() + ". Your message has been recorded.";

  contactForm.hidden = true;
  contactSuccess.hidden = false;
  contactSuccess.focus();
});

document.querySelector("#new-message").addEventListener("click", function () {
  contactForm.reset();
  contactChecks.forEach(function (check) {
    clearError(check[0]);
  });
  showProviderFields();
  contactSuccess.hidden = true;
  contactForm.hidden = false;
  contactName.focus();
});

// contact.html?reason=provider opens the provider form
if (new URLSearchParams(window.location.search).get("reason") === "provider") {
  reasonField.value = "provider";
}
showProviderFields();
