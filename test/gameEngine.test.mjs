import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import * as engine from "../src/gameEngine.js";
import game from "../src/gameEngine.mjs";

const normal = () => engine.createInitialState(() => 0);
const steady = () => 0.5;
test("CommonJS, named ESM imports and the ESM entry share the same engine", () => {
  const common = createRequire(import.meta.url)("../src/gameEngine.js");
  assert.equal(common.createInitialState, engine.createInitialState);
  assert.equal(game.startDayPhase, common.startDayPhase);
});

test("restocking charges the event price, refuses invalid orders and allows exact cash", () => {
  const state = normal();
  const item = state.items[0];
  state.dailyEvent = "Supplier Price Bump";
  assert.equal(engine.getRestockUnitCost(state, item), item.cost * 1.5);
  state.cash = 7.5;
  const before = structuredClone(state);
  for (const qty of [0, -5, 0.5, Infinity, NaN, 10, "5"]) {
    engine.buyStock(state, item.id, qty);
    assert.deepEqual(state, before);
  }
  engine.buyStock(state, item.id, 5);
  assert.equal(state.cash, 0);
  assert.equal(item.stock, 15);
  engine.buyStock(state, item.id, 5);
  assert.equal(state.cash, 0);
  assert.equal(item.stock, 15);
});

test("empty shelves, zero prices and numeric extremes keep sales finite", () => {
  const state = normal();
  const [drinks, snacks, essentials] = state.items;
  drinks.stock = 0;
  engine.setPrice(state, snacks.id, -3);
  assert.equal(snacks.price, 0);
  engine.setPrice(state, essentials.id, Number.MAX_VALUE);
  for (const value of [NaN, Infinity, -Infinity]) engine.setPrice(state, drinks.id, value);
  engine.startDayPhase(state, steady);
  assert.equal(drinks.soldToday, 0);
  assert.equal(essentials.soldToday, 0);
  assert.equal(state.totals.revenue, 0);
  assert.equal(state.cash, 100);
});

test("events and prices change demand and stock caps actual sales", () => {
  function sales(event, price = 2) {
    const state = normal();
    state.dailyEvent = event;
    state.items.forEach((item) => (item.stock = 30));
    engine.setPrice(state, "drinks", price);
    engine.startDayPhase(state, steady);
    return state.items.map((item) => item.soldToday);
  }
  assert.deepEqual(sales("Sunny Day"), [12, 7, 6]);
  assert.deepEqual(sales("Rainy Day"), [6, 11, 5]);
  assert.deepEqual(sales("Payday"), [11, 10, 8]);
  assert.deepEqual(sales("Supplier Price Bump", 3), [4, 7, 6]);
  const state = normal();
  engine.startDayPhase(state, steady);
  assert.equal(state.items[0].soldToday, 10);
});

test("a week preserves stock, counts sales once per day, stops on day 7 and resets independently", () => {
  const state = normal();
  for (let day = 1; day <= 7; day++) {
    assert.equal(state.day, day);
    assert.equal(state.phase, "morning");
    assert(state.items.every((item) => item.soldToday === 0));
    engine.buyStock(state, "snacks", 5);
    engine.startDayPhase(state, steady);
    assert.equal(state.phase, day === 7 ? "week_complete" : "end_of_day");
    assert.equal(state.cash, 100 + Math.round(state.totals.profit * 100) / 100);
    assert.equal(state.totals.profit, state.totals.revenue - day * 7.5);
    const closed = structuredClone(state);
    engine.startDayPhase(state, steady);
    engine.buyStock(state, "snacks", 10);
    engine.setPrice(state, "snacks", 0);
    assert.deepEqual(state, closed);
    engine.advanceDay(state, () => 0);
    assert.deepEqual(
      state.items.map((item) => item.stock),
      closed.items.map((item) => item.stock),
    );
    assert(state.cash >= 0);
  }
  assert.equal(state.phase, "week_complete");
  assert.equal(state.day, 7);
  assert.deepEqual(
    engine.resetGame(() => 0),
    normal(),
  );
});
