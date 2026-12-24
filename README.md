# Ladies Kikoba

Records for the Ladies Kikoba savings group: monthly contributions, loans, Jamii and month-end reports.

**Live app:** https://nathankagoro.github.io/Ladies-kikoba/

## What it covers
- **Members** with opening balances: annual contribution, hisa, Jamii, fines paid, interest paid
- **Monthly records**: hisa (200k to 2M), Jamii (50k), loan and emergency repayments. Fines fill in automatically: 20k for no hisa, 10% of any instalment not paid
- **Loans**: 10% a year on a reducing balance, up to 70M, and no more than 3 times a member's contributions. A new loan can clear her existing one
- **Emergency loans**: up to 2M, 2% flat, repaid over 3 months
- **Existing and past loans**: current loans carried in from before tracking started, and closed loans kept for history
- **Jamii**: rambi rambi of 3M (parent or child), 2M (parent-in-law), 5M (member). Any shortfall comes from the main fund
- **Bank & expenses**: bank interest, charges and spending, so the system bank balance can be checked against the statement
- **Month-end report**: on screen, as a PDF (Save as PDF) and as an Excel file

## Where the data lives
This repository holds only the app's code. No member data is stored here.
- Without a database, records stay in the browser of the device that entered them.
- With the database connected (below), records live in the group's private Neon database. The treasurer and other admins see everything; each member can only read her own statement. The rules that enforce this are in `neon/schema.sql`.
- Keep backup files private. Never commit them to this repository.

## Logins
Connected to the Neon project **ladies-kikoba** (Frankfurt), with Neon Auth for logins and the Neon Data API for reads and saves. The tables and access rules in `neon/schema.sql` are applied there.

The treasurer opens the app, chooses **Treasurer: set up the group**, creates her login, then loads the group's records (or adds members). Each member gets a join code from her profile page, which she uses once with her phone number to set her password. After 10 wrong codes for a phone number, that number is locked for 24 hours.

Neon setting this relies on: **Auth > Email verification** must stay off, because logins use a phone number and password rather than a real email address.
