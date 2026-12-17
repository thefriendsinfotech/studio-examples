# Can two guests book the same cabin?

A booking calendar can show the right answer and still let two people reserve the same room. The calendar describes what was available when someone looked. A second guest can confirm a stay while the first is still choosing breakfast.

Here is a short test you can run before signing off a booking project. It uses fictional rooms and prices from our [Pine Latitude interface concept](https://thefriendsinfotech.com/portfolio/collection/10-PineLatitude.html). The public concept demonstrates the guest journey. For the database checks below, use a local copy of [Order Desk Lab](https://github.com/thefriendsinfotech/order-desk-lab) with test data.

## Start with a price you can verify by hand

Choose Lake Lodge for two nights. The nightly rate is $240. One breakfast basket costs $28 per stay. The correct total is $508. If you see $536, the basket has been charged every night. If the review screen and order desk disagree, check whether the same rules are used on both sides.

## Try two bookings before refreshing either screen

Open separate browser sessions. In both, select the same cabin and the same future dates. Stop on the review screen. Confirm in one window, then immediately try to confirm in the other.

| Test | Result to look for |
| --- | --- |
| Same cabin and identical dates | One active reservation. The second guest sees a date conflict. |
| A stay starts one day before the first guest leaves | The overlapping request is rejected. |
| The second guest arrives on checkout day | The dates are compatible if the property allows same-day turnover. |
| Same dates, different cabin | The reservation can proceed if that cabin is free. |
| First reservation cancelled | The dates become available again. |

Look at the order list as well as the confirmation screen. Two success messages and one database record would still leave a guest with a misleading promise.

## What the developer should check

For a system that allows same-day turnover, treat checkout as the first unoccupied date. Two stays overlap if the first arrival comes before the second departure and the first departure comes after the second arrival.

In the local PHP example, the application starts a SQLite write transaction before checking the dates. It checks for a conflicting stay in the same cabin, then writes the reservation and commits. A competing writer has to wait before checking availability again.

A real property might need longer cleaning windows or rooms taken out of service. Write those rules down separately. A lodge that requires a full cleaning day should fail the same-day test above.

## What to include in the handover

Keep a copy of the test dates, the expected total and the number of active reservations after each step. Record how a guest returns to the calendar after a conflict. Ask the property manager to confirm when a cancelled room can be resold.

Our [hospitality project guide](https://thefriendsinfotech.com/agency/hospitality.html) covers the room data, extras and occupancy rules needed to plan a first build.

*Friends Infotech · Engineering field notes · 17 December 2026*
