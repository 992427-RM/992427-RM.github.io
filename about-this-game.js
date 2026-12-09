const isRocketLeague = new URLSearchParams(window.location.search).get("game") === "rocket-league";

document.querySelector("#rocket-league-details").hidden = !isRocketLeague;
document.querySelector("#game-details-fallback").hidden = isRocketLeague;
