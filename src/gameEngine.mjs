import * as core from "./gameEngine.js";
const engine = core.default ?? globalThis.CornerShopEngine;
export const {
  createInitialState,
  resetGame,
  buyStock,
  setPrice,
  startDayPhase,
  advanceDay,
  getRestockUnitCost,
  DAILY_EVENTS,
  RESTOCK_COST_MULTIPLIER,
} = engine;
export default engine;
