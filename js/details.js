// get the id from the link, like details.html?id=3
const detailsId = Number(new URLSearchParams(window.location.search).get("id"));
const detailsProvider = findProvider(detailsId);

if (detailsProvider === undefined) {
  showNotFound();
} else {
  showProfile(detailsProvider);
}

// wrong or missing id
function showNotFound() {
  document.querySelector("#profile").remove();
  const box = document.querySelector("#not-found");
  box.innerHTML =
    "<h1>Provider not found</h1>" +
    "<p>This link does not match any provider. Please choose one from the list.</p>" +
    '<p><a class="btn" href="browse.html">Browse providers</a></p>';
  box.hidden = false;
}

// fill the page with this provider
function showProfile(provider) {
  const name = firstName(provider);
  document.title = "Campus Skills Hub | " + provider.name + " profile";

  const avatar = document.querySelector("#provider-avatar");
  avatar.src = provider.avatar;
  avatar.alt = "Avatar of " + provider.name;
  document.querySelector("#provider-name").textContent = provider.name;
  document.querySelector("#provider-title").textContent = provider.title;
  document.querySelector("#learning-badge").hidden = !provider.learningOnly;

  document.querySelector("#about-title").textContent = "About " + name;
  document.querySelector("#provider-about").textContent = provider.about;

  const skillsList = document.querySelector("#skills-list");
  provider.skills.forEach(function (skill) {
    const item = document.createElement("li");
    item.textContent = skill;
    skillsList.appendChild(item);
  });

  document.querySelector("#availability-caption").textContent = "Free and busy times for " + name + " this semester";
  const tableBody = document.querySelector("#availability-body");
  // one table row for each day
  DAYS.forEach(function (day) {
    const parts = provider.available[day.key] || [];
    const row = document.createElement("tr");

    const header = document.createElement("th");
    header.scope = "row";
    header.textContent = day.label;
    row.appendChild(header);

    ["morning", "evening"].forEach(function (part) {
      const cell = document.createElement("td");
      if (parts.includes(part)) {
        cell.textContent = "Available";
        cell.className = "free";
      } else {
        cell.textContent = "Not available";
      }
      row.appendChild(cell);
    });

    tableBody.appendChild(row);
  });

  const reviewsList = document.querySelector("#reviews-list");
  // reviews
  provider.reviews.forEach(function (review) {
    const quote = document.createElement("blockquote");
    quote.className = "review";

    const text = document.createElement("p");
    text.textContent = review.text;
    const source = document.createElement("footer");
    source.textContent = review.by + ", rating " + review.rating + " out of 5";

    quote.appendChild(text);
    quote.appendChild(source);
    reviewsList.appendChild(quote);
  });

  // summary box and the link to the request page
  document.querySelector("#summary-category").textContent = "Category: " + categoryText(provider);
  document.querySelector("#summary-mode").textContent = "Mode: " + modeText(provider.mode);
  document.querySelector("#summary-price").textContent = "Price: " + priceText(provider);
  document.querySelector("#summary-rating").textContent = "Rating: " + provider.rating + " out of 5 (" + provider.reviewCount + " reviews)";
  document.querySelector("#request-link").href = "request.html?id=" + provider.id;
  document.querySelector("#integrity-name").textContent = name;

  document.querySelector("#profile").hidden = false;
}
