# Release window

How much time is left for deployment once checks and rollback have been reserved?

Open index.html in a browser. Change a number to recalculate, keep scenarios, then restore an earlier set of inputs. All data stays in memory until you refresh.

## Calculation

Window minus deployment, verification and rollback. A negative margin is displayed as an overrun.

## Test

Run `node test.cjs` with Node.js 20 or later. No dependencies.

Built by [Friends Infotech](https://thefriendsinfotech.com/agency/).