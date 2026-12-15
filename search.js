const searchToggle = document.querySelector(".search-toggle");
const searchForm = document.querySelector("#site-search");
const searchInput = document.querySelector("#site-search-input");
const searchResults = document.querySelector("#search-results");
const searchableItems = Array.from(document.querySelectorAll("main > section:not(#projects), #projects .card"));

function closeSearch() {
  searchForm.hidden = true;
  searchResults.hidden = true;
  searchInput.value = "";
  searchResults.replaceChildren();
  searchToggle.setAttribute("aria-expanded", "false");
}

searchToggle.addEventListener("click", function () {
  const isExpanded = searchToggle.getAttribute("aria-expanded") === "true";
  if (isExpanded) {
    closeSearch();
    return;
  }

  searchForm.hidden = false;
  searchToggle.setAttribute("aria-expanded", "true");
  searchInput.focus();
});

searchInput.addEventListener("input", function () {
  const query = searchInput.value.trim().toLocaleLowerCase();
  searchResults.replaceChildren();

  if (!query) {
    searchResults.hidden = true;
    return;
  }

  const matches = searchableItems
    .filter(function (item) {
      return item.textContent.toLocaleLowerCase().includes(query);
    })
    .slice(0, 6);

  if (matches.length === 0) {
    const emptyResult = document.createElement("li");
    emptyResult.className = "search-empty";
    emptyResult.textContent = "No matching content found.";
    searchResults.append(emptyResult);
  } else {
    matches.forEach(function (item) {
      const heading = item.querySelector("h1, h2, h3");
      const link = item.matches(".card") ? item.querySelector("a[href]") : null;
      const resultLink = document.createElement("a");
      const title = document.createElement("strong");
      const summary = document.createElement("span");
      const resultItem = document.createElement("li");
      const content = item.textContent.replace(/\s+/g, " ").trim();
      const description = item.querySelector(".focus, .tagline");

      resultLink.href = link ? link.href : item.id ? "#" + item.id : "#top";
      title.textContent = heading ? heading.textContent : "Home";
      summary.textContent = description ? description.textContent : content.slice(0, 120);
      resultLink.append(title, summary);
      resultItem.append(resultLink);
      searchResults.append(resultItem);
    });
  }

  searchResults.hidden = false;
});

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const firstResult = searchResults.querySelector("a");
  if (firstResult) firstResult.click();
});

searchResults.addEventListener("click", function (event) {
  if (event.target.closest("a")) closeSearch();
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !searchForm.hidden) {
    closeSearch();
    searchToggle.focus();
  }
});
