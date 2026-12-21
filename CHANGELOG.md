# Changelog

Versions follow [semantic versioning](https://semver.org/). A change to a notice's "Your library" block (the lines
a library edits) is a major version: it can break a copy a library has already customised.

## 1.0.1 (2026-12-21)

Tested on Koha 26.11.00: 159 of 159 checks passed. The notices themselves have not changed.

- **Known fault in Koha 26.11:** an overdue notice that also restricts the patron leaves out the line "Your library
  account is restricted", because Koha now writes the notice before it adds the restriction
  ([bug 44595](https://bugs.koha-community.org/bugzilla3/show_bug.cgi?id=44595)). 9 of the 159 checks accept this on
  26.11 and later only; TESTED.md names them.
- Overdue triggers: Koha 26.11 has them at *Administration → Circulation triggers*. The README and the notices' notes
  name both places, and the tests set them as circulation rules.
- The check-in test uses a real staff account, because Koha 26.11 records who made each check-in.

## 1.0.0 (2026-11-25)

First release: 18 notices, 159 of 159 checks passed on Koha 26.05.02. The emails were checked in Gmail; Outlook is
not checked yet.

- CHECKOUT, CHECKIN (email HTML, email text, SMS) and ISSUESLIP (80 mm receipt printer), each run through a real
  Koha checkout, check-in or slip print by `tools/render.mjs`.
- PREDUE, DUE (email HTML, email text, SMS) and ODUE, ODUE2, ODUE3 (also print), each produced by Koha's own
  advance_notices.pl or overdue_notices.pl. Overdues are tested with no fine, with a fine and with a restricted account.
- HOLD, HOLD_REMINDER (email HTML, email text, SMS, print) and AUTO_RENEWALS (email HTML, email text, SMS). Waiting
  holds are made with Koha's own code; the reminder and the renewals come from Koha's own cron scripts, run inside the
  rolled-back transaction. AUTO_RENEWALS is tested in 13 situations: 3 renewed, 9 not renewed, 1 unknown reason.
- PREDUEDGST, DUEDGST, HOLDDGST and AUTO_RENEWALS_DGST (email HTML, email text, SMS), for patrons who chose "Digests
  only", each produced by Koha's own digest code with one item and with several.
- WELCOME (email HTML, email text, print), MEMBERSHIP_EXPIRY (also SMS) and PASSWORD_RESET (email HTML, email text),
  through Koha's patron import, membership_expiry.pl and password recovery; nothing is sent and no key is kept.
- `tools/install.mjs`: dry run, install with a backup, restore; `tools/e2e-install.mjs` proves it on a test Koha.
- `tools/branding.mjs` and `tools/tokens.mjs`: one tested way to put a library's values into a template (TOKENS.md).
- VARIABLES.md and variables.json: the values each notice can print, proved by `tools/variables.mjs`.
- Previews drawn from what Koha produced (phone, desktop, SMS, print), checked for width, contrast and missing images.
- `tools/test-live.sh` writes the run log attached to each release; `tools/release.sh` refuses a release without a
  passing log for the notices being released.
