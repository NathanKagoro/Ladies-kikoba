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

## Data
Everything is stored on the device that runs the meetings (browser localStorage). Download a backup after each meeting.

## Running locally
Static files only. Open `index.html` through any web server, e.g. `python3 -m http.server`.
