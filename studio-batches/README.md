# Studio batches

How many batches will your image variants need, and how long will parallel processing take?

Open index.html in a browser. Change a number to recalculate, keep scenarios, then restore an earlier set of inputs. All data stays in memory until you refresh.

## Calculation

Multiply images by formats, divide by the number of workers and round up to whole batches. Multiply by seconds per file. No overhead is included.

## Test

Run `node test.cjs` with Node.js 20 or later. No dependencies.

Built by [Friends Infotech](https://thefriendsinfotech.com/agency/).