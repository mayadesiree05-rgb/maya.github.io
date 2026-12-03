(function () {
  var filters = document.getElementById("filters");
  if (!filters) return;
  var buttons = filters.querySelectorAll("[data-filter]");
  var cards = document.querySelectorAll(".card[data-tags]");

  filters.hidden = false;

  function apply(tag) {
    cards.forEach(function (card) {
      var tags = (card.getAttribute("data-tags") || "").split(/\s+/);
      card.hidden = !(tag === "all" || tags.indexOf(tag) !== -1);
    });
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-filter") === tag ? "true" : "false");
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () { apply(b.getAttribute("data-filter")); });
  });

  apply("all");
})();
