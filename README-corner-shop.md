# Corner Shop Sprint

[Play on GitHub Pages](https://jp1556352.github.io/Corner-Shop-Sprint/corner-shop-sprint.html) · [TradeFloorGames hub](https://jp1556352.github.io/TradeFloorGames/)

Run one shop for seven days. Start with £100 and ten units of each product. Finish with more than £100 to win. The opening stock is already paid for. Unsold items carry over and have no cash value at closing time on day 7.

## Run the game

```sh
git clone https://github.com/jp1556352/Corner-Shop-Sprint.git
cd Corner-Shop-Sprint
```

Open `corner-shop-sprint.html` directly in a browser. The HTML loads the engine, pixel art and UI as deferred classic scripts, so it runs offline. For HTTP testing, run `python -m http.server 8000` in the repo and visit [localhost](http://localhost:8000/corner-shop-sprint.html). There are no packages to install.

For GitHub Pages, use **Settings → Pages → Deploy from a branch**, select **main** and **/ (root)**, then save. The root index forwards to the game. Updates to the files on main publish together.

## Play a week

1. Each morning, read the event. Use **+5** or **+10** to buy a batch. The button shows the full bill. You must be able to afford the entire batch.
2. Adjust each selling price in 25p steps or type a price. The starting prices (£2, £3 and £4) are reference prices. Charging more reduces demand. At double the reference price, nobody buys. A price of £0 gives products away.
3. **Open Shop** resolves the day's sales once. Demand varies by up to 20% before event and price adjustments. Sales stop when a shelf runs out. Check units sold, today's sales and spending, week revenue, week profit and cash.
4. **Next Day** rolls another event and clears the sold counters. Prices and stock carry over. Day 7 ends the week immediately. **Play Again** starts a fresh run. Reloading the page also resets the game.

Week profit is sales revenue minus all restock payments, including purchases still on the shelf. Cash equals £100 plus that profit.

| Daily event | Effect |
| --- | --- |
| Sunny Day | Drinks demand rises 50%. |
| Rainy Day | Snacks demand rises 50%. Drinks and essentials demand fall 25%. |
| Payday | All demand rises 40%. |
| Supplier Price Bump | Restocking costs 1.5× base cost. Selling prices stay under your control. |

## Change the simulation

Edit `STARTER_ITEMS` in [src/gameEngine.js](src/gameEngine.js) to change costs, starter stock, reference prices or baseline daily demand. Keep reference prices positive. The item IDs connect the simulation to the product art and card styles. Edit `DAILY_EVENTS`, `demandFactor` and `RESTOCK_COST_MULTIPLIER` for event selection and effects. Each event is equally likely and can repeat. Keep the matching descriptions in [src/gameUi.js](src/gameUi.js) in sync.

The classic script exposes `window.CornerShopEngine`. In Node, use `require("./src/gameEngine.js")` or named ES imports from the same file. Browser modules served over HTTP can import from `./src/gameEngine.mjs`. State-changing calls mutate and return the supplied state. Assign the fresh state returned by `resetGame()` to restart.

Run `node --test` with Node 20+ to check engine behavior. Pass a function returning a number in [0, 1) to `createInitialState` or `advanceDay` for repeatable events and to `startDayPhase` for repeatable sales.

## TradeFloorGames

The [hub](https://jp1556352.github.io/TradeFloorGames/) links here for a short Light Management session. VentureEmpire is a separate, longer simulation in the same catalogue. This repository owns the shop's engine, interface, artwork, tests and documentation.
