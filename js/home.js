const featuredList = document.querySelector("#featured-list");

// copy the array first so the original order stays, then sort by rating
const bestRated = providers.slice().sort(function (a, b) {
  if (b.rating !== a.rating) {
    return b.rating - a.rating;
  }
  return b.reviewCount - a.reviewCount;
});

// show the top 3
bestRated.slice(0, 3).forEach(function (provider) {
  featuredList.appendChild(createProviderCard(provider, null));
});
