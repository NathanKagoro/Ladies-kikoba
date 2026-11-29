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
- With Supabase connected (below), records live in the group's private database. The treasurer and other admins see everything; each member can only read her own statement. The rules that enforce this are in `supabase/schema.sql`.
- Keep backup files private. Never commit them to this repository.

## Switching on logins
1. Create a free project at supabase.com.
2. In **SQL Editor**, paste `supabase/schema.sql` and run it.
3. In **Authentication > Sign In / Providers > Email**, turn **off** "Confirm email" (logins use a phone number and password).
4. In **Project Settings > API**, copy the Project URL and the anon public key into `config.js`, then push.

The treasurer then opens the app, chooses **Treasurer: set up the group**, and adds the members and their balances (or loads a backup file). Each member gets a join code from her profile page, which she uses once with her phone number to set her password.
