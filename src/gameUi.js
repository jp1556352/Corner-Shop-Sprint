(() => {
  "use strict";
  const engine = window.CornerShopEngine;
  const byId = (id) => document.getElementById(id);
  const money = (value) => "£" + value.toFixed(2);
  const effects = {
    "Sunny Day": "Hot weather boosts demand for drinks by 50%.",
    "Rainy Day": "Snacks get 50% more demand. Other items get 25% less.",
    Payday: "Shoppers have cash to spend. All demand rises by 40%.",
    "Supplier Price Bump": "Restocking costs 1.5× the usual unit cost today.",
  };
  let state = engine.createInitialState();
  let openingCash = state.cash;
  const cards = new Map();

  for (const { id, name } of state.items) {
    const card = byId("card").content.firstElementChild.cloneNode(true);
    card.id = id;
    card.querySelector("h2").textContent = name;
    const input = card.querySelector("input");
    input.id = id + "-price";
    card.querySelector("label").htmlFor = input.id;
    input.setAttribute("aria-label", name + " selling price in pounds");
    input.addEventListener("change", () => {
      engine.setPrice(state, id, input.valueAsNumber);
      render();
    });
    for (const button of card.querySelectorAll("[data-step]")) {
      const step = Number(button.dataset.step);
      button.setAttribute("aria-label", (step > 0 ? "Raise " : "Lower ") + name + " price by 25p");
      button.onclick = () => {
        const item = state.items.find((item) => item.id === id);
        engine.setPrice(state, id, item.price + step);
        render();
      };
    }
    for (const button of card.querySelectorAll("[data-qty]")) {
      button.onclick = () => {
        engine.buyStock(state, id, Number(button.dataset.qty));
        render();
      };
    }
    byId("shelves").append(card);
    cards.set(id, card);
    window.ShopArt.product(card.querySelector("canvas"), id);
  }

  function render() {
    const { day, phase, dailyEvent, cash, totals } = state;
    const morning = phase === "morning";
    const finished = phase === "week_complete";
    byId("day").textContent = "Day " + day + " / 7";
    byId("progress").style.setProperty("--elapsed", (day / 7) * 100 + "%");
    byId("phase").textContent = morning ? "Morning" : finished ? "Week complete" : "End of day";
    byId("cash").textContent = money(cash);
    byId("action").textContent = morning ? "Open Shop" : finished ? "Play Again" : "Next Day";
    byId("eventName").textContent = dailyEvent;
    byId("effect").textContent = effects[dailyEvent];
    window.ShopArt.street(byId("street"), dailyEvent);
    for (const item of state.items) {
      const card = cards.get(item.id);
      const cost = engine.getRestockUnitCost(state, item);
      card.querySelector(".cost").textContent = money(item.cost);
      card.querySelector(".restock").textContent = money(cost);
      card.querySelector(".stock").textContent = item.stock;
      card.querySelector(".sold b").textContent = item.soldToday;
      const input = card.querySelector("input");
      input.value = item.price.toFixed(2);
      input.disabled = !morning;
      for (const button of card.querySelectorAll("[data-step]")) {
        button.disabled =
          !morning || (button.dataset.step < 0 ? item.price === 0 : item.price === 999.99);
      }
      for (const button of card.querySelectorAll("[data-qty]")) {
        const qty = Number(button.dataset.qty);
        const bill = money(cost * qty);
        const short = cost * qty > cash;
        button.disabled = !morning || short;
        button.textContent = "+" + qty + " · " + bill;
        button.title = short ? "Insufficient cash" : "Buy " + qty + " " + item.name;
        button.setAttribute("aria-label", "Buy " + qty + " " + item.name + " for " + bill);
      }
    }
    byId("summary").hidden = morning;
    byId("goal").hidden = !morning;
    byId("summaryTitle").textContent = finished
      ? cash > 100
        ? "Week complete! You made a profit."
        : "Week complete. Try to beat £100!"
      : "Day " + day + " results";
    byId("revenue").textContent = money(totals.revenue);
    byId("profit").textContent = money(totals.profit);
    byId("closing").textContent = money(cash);
    const sales = state.items.reduce((sum, item) => sum + item.soldToday * item.price, 0);
    byId("today").textContent =
      "Today: " + money(sales) + " in sales · " + money(openingCash + sales - cash) + " spent";
  }

  byId("action").onclick = () => {
    if (state.phase === "morning") engine.startDayPhase(state);
    else if (state.phase === "end_of_day") engine.advanceDay(state);
    else state = engine.resetGame();
    if (state.phase === "morning") openingCash = state.cash;
    render();
  };
  window.ShopArt.logo(byId("logo"));
  window.ShopArt.coins(byId("coins"));
  render();
})();
