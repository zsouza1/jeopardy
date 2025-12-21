let activeCard = null;

function openCard(card) {
  if (card.classList.contains("used")) return;
  if (activeCard && activeCard !== card) return;

  card.classList.add("flipped", "zoomed");
  document.getElementById("overlay").classList.add("active");
  activeCard = card;
}

document.getElementById("overlay").onclick = () => {
  if (!activeCard) return;

  activeCard.classList.remove("zoomed", "flipped");
  activeCard.classList.add("used");

  const back = activeCard.querySelector(".card-back");
  if (back) back.classList.remove("show-answer");

  document.getElementById("overlay").classList.remove("active");
  activeCard = null;
};

function revealAnswer(event, back) {
  event.stopPropagation();
  back.classList.add("show-answer");
}
