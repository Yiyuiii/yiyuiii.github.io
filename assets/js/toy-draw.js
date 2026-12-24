(() => {
  "use strict";

  const draw = document.querySelector("[data-game-draw]");
  const next = draw.querySelector("[data-game-next]");
  const play = draw.querySelector("[data-game-play]");
  const label = draw.querySelector("[data-draw-label]");
  const games = [];
  for (const id of ["database", "quick-challenges", "logic-puzzles"]) {
    const group = document.getElementById(id);
    for (const toy of group.querySelectorAll("[data-toy-disclosure]")) {
      games.push({
        href: "#" + toy.id,
        source: group.querySelector(".toy-group__title").textContent,
        title: toy.querySelector(".toy-entry__title").textContent,
        description: toy.querySelector(".toy-entry__description").textContent,
      });
    }
  }
  for (const link of document.getElementById("guest-games").content.querySelectorAll("a")) {
    games.push({
      href: link.href,
      source: link.dataset.source,
      title: link.textContent,
      description: link.dataset.description,
    });
  }

  // Sample without replacement. At a round boundary, put the previous
  // game last and exclude only that slot from the first draw.
  let deck = [];
  let previous;
  function pick() {
    let size = deck.length;
    if (!size) {
      deck = games.filter(game => game !== previous);
      size = deck.length;
      if (previous) deck.push(previous);
    }
    const sample = new Uint32Array(1);
    const range = 2 ** 32;
    try {
      do crypto.getRandomValues(sample); while (sample[0] >= range - range % size);
    } catch {
      next.hidden = true;
      return;
    }
    const game = deck.splice(sample[0] % size, 1)[0];
    previous = game;
    const local = game.href.startsWith("#");
    label.textContent = label.dataset.drawLabel;
    draw.querySelector("[data-draw-source]").textContent = game.source;
    draw.querySelector("[data-draw-title]").textContent = game.title;
    draw.querySelector("[data-draw-description]").textContent = game.description;
    play.href = game.href;
    play.textContent = local ? play.dataset.local : play.dataset.visit + " ↗";
    play.setAttribute("aria-label", local
      ? [play.dataset.local, game.title].join(" · ")
      : [play.dataset.visit, game.title, play.dataset.tab].join(" · "));
    if (local) {
      play.removeAttribute("target");
      play.removeAttribute("rel");
    } else {
      play.target = "_blank";
      play.rel = "external noopener noreferrer";
    }
    next.hidden = false;
  }

  // A second click on the same fragment does not fire hashchange.
  play.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const href = play.getAttribute("href");
    if (href.startsWith("#")) document.getElementById(href.slice(1)).open = true;
  });
  next.addEventListener("click", pick);
  pick();
})();
