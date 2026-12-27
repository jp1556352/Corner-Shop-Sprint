// Classic script on file:// and CommonJS in Node. See gameEngine.mjs for browser modules.
(function () {
  "use strict";
  const DAILY_EVENTS = ["Sunny Day", "Rainy Day", "Payday", "Supplier Price Bump"];
  const RESTOCK_COST_MULTIPLIER = 1.5;
  const STARTER_ITEMS = [
    { id: "drinks", name: "Drinks", cost: 1, stock: 10, price: 2, demand: 8 },
    { id: "snacks", name: "Snacks", cost: 1.5, stock: 10, price: 3, demand: 7 },
    { id: "essentials", name: "Everyday Essentials", cost: 2, stock: 10, price: 4, demand: 6 },
  ];
  const money = (value) => Math.round(value * 100) / 100;
  function rollEvent(rng) {
    return DAILY_EVENTS[Math.floor(rng() * DAILY_EVENTS.length)];
  }

  function createInitialState(rng = Math.random) {
    return {
      day: 1,
      phase: "morning",
      cash: 100,
      dailyEvent: rollEvent(rng),
      items: STARTER_ITEMS.map(({ id, name, cost, stock, price }) => ({
        id,
        name,
        cost,
        stock,
        price,
        soldToday: 0,
      })),
      totals: { revenue: 0, profit: 0 },
    };
  }

  function getRestockUnitCost(state, item) {
    return state.dailyEvent === "Supplier Price Bump"
      ? money(item.cost * RESTOCK_COST_MULTIPLIER)
      : item.cost;
  }

  function buyStock(state, itemId, qty) {
    const item = state.items.find((item) => item.id === itemId);
    if (state.phase !== "morning" || !item || !Number.isSafeInteger(qty) || qty <= 0) return state;
    const bill = money(qty * getRestockUnitCost(state, item));
    if (bill > state.cash) return state;
    item.stock += qty;
    state.cash = money(state.cash - bill);
    state.totals.profit = money(state.totals.profit - bill);
    return state;
  }

  function setPrice(state, itemId, price) {
    const item = state.items.find((item) => item.id === itemId);
    if (state.phase === "morning" && item && Number.isFinite(price)) {
      item.price = money(Math.max(0, Math.min(price, 999.99)));
    }
    return state;
  }

  function demandFactor(event, id) {
    if (event === "Payday") return 1.4;
    if (event === "Sunny Day" && id === "drinks") return 1.5;
    if (event === "Rainy Day") return id === "snacks" ? 1.5 : 0.75;
    return 1;
  }

  function startDayPhase(state, rng = Math.random) {
    if (state.phase !== "morning") return state;
    state.phase = "day";
    for (const item of state.items) {
      const starter = STARTER_ITEMS.find((entry) => entry.id === item.id);
      const traffic = starter.demand * demandFactor(state.dailyEvent, item.id) * (0.8 + rng() * 0.4);
      // Each 50% markup above the shelf's reference price halves demand.
      const demand = Math.round(traffic * Math.max(0, 2 - item.price / starter.price));
      item.soldToday = Math.min(item.stock, demand);
      item.stock -= item.soldToday;
      const sales = money(item.price * item.soldToday);
      state.cash = money(state.cash + sales);
      state.totals.revenue = money(state.totals.revenue + sales);
      state.totals.profit = money(state.totals.profit + sales);
    }
    state.phase = state.day === 7 ? "week_complete" : "end_of_day";
    return state;
  }

  function advanceDay(state, rng = Math.random) {
    if (state.phase !== "end_of_day") return state;
    if (state.day === 7) {
      state.phase = "week_complete";
      return state;
    }
    state.day++;
    state.phase = "morning";
    state.dailyEvent = rollEvent(rng);
    for (const item of state.items) item.soldToday = 0;
    return state;
  }

  const engine = {
    createInitialState,
    resetGame: createInitialState,
    buyStock,
    setPrice,
    startDayPhase,
    advanceDay,
    getRestockUnitCost,
    DAILY_EVENTS,
    RESTOCK_COST_MULTIPLIER,
  };
  if (typeof window !== "undefined") window.CornerShopEngine = engine;
  // Explicit assignments also expose named imports to Node's ESM loader.
  if (typeof module !== "undefined" && module.exports) {
    module.exports.createInitialState = createInitialState;
    module.exports.resetGame = createInitialState;
    module.exports.buyStock = buyStock;
    module.exports.setPrice = setPrice;
    module.exports.startDayPhase = startDayPhase;
    module.exports.advanceDay = advanceDay;
    module.exports.getRestockUnitCost = getRestockUnitCost;
    module.exports.DAILY_EVENTS = DAILY_EVENTS;
    module.exports.RESTOCK_COST_MULTIPLIER = RESTOCK_COST_MULTIPLIER;
  }
})();
