# Kikoba

A mobile-first web app for running a women's kikoba (VICOBA-style savings group). Works in Swahili and English, and offline once opened.

**Live app:** https://nathankagoro.github.io/Ladies-kikoba/

## What it does
- **Members**: register, roles (mwenyekiti, katibu, mweka hazina, key holders), statements via WhatsApp
- **Meetings**: one screen per kikao for attendance, hisa, mfuko wa jamii and loan repayments; fines for late and absent members are added automatically
- **Loans**: limit based on each member's savings, guarantors, flat monthly interest, repayment progress and overdue flags
- **Social fund**: payouts for illness, funerals, births and weddings
- **Fines**: automatic and manual, marked paid when settled
- **Share-out (mgao)**: value per share and each member's payout after her loan balance and unpaid fines
- **Settings**: group rules, optional 4-digit PIN, backup download and restore

## Logins and the shared database
Without setup the app runs on one phone only. To switch on logins:

1. Create a free project at supabase.com.
2. In **SQL Editor**, paste `supabase/schema.sql` and run it.
3. In **Authentication > Sign In / Providers > Email**, turn **off** "Confirm email" (logins use phone number + 6-digit PIN).
4. In **Project Settings > API**, copy the Project URL and the anon public key into `config.js`, then push.

How it works:
- **Admins** (katibu, mwenyekiti, mweka hazina) keep the full books, synced online after every change. The first admin creates the group from *Zaidi > Mipangilio*; other office holders get admin access from their member page.
- **Members** get a 6-digit join code from the katibu (sent from their member page by WhatsApp), sign up once with phone + code + PIN, and see only their own statement.
- Database rules stop members from reading anyone else's records.

## Running locally
Static files only. Open `index.html` through any web server, e.g. `python3 -m http.server`.
