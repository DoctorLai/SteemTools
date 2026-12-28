# Privacy Policy

_Last updated: 2026-12-28_

Steem Tools is an open-source browser extension. This document explains what data
the extension handles and where it goes. The source code is available for review in
this repository.

It also covers the separate [tutorial site](#tutorial-site), which uses Google Analytics
and may show Google AdSense ads. The extension itself uses neither.

## What the extension stores

Steem Tools stores your preferences using Chrome's `storage.sync` API so they are
available in both the popup and Full Tab mode. This may include:

- Your Steem account id and any additional ids you add to the _General_ tab.
- Your selected API server and node URLs.
- Steem-JS console snippets you save.
- Wallet form values (amount, memo, recipient list, unit).
- Your private posting/active key — **only if** you explicitly tick _Save Key_.

This data is stored by your browser (and synced to your Google account if Chrome
Sync is enabled). It is **not** sent to the extension author, except in the
[network requests](#network-requests) below.

## Private keys

When you use the wallet, your private key is used **locally** in your browser to sign
the transaction, which is then broadcast to a Steem node of your choice. Your key is
never sent to any third-party server operated by the extension author. If you do not
tick _Save Key_, your key is not persisted at all.

The extension opens [SteemLogin](https://steemlogin.com), a third-party site, with
the account names and amount for a delegation or the witness name for an unvote.
SteemLogin handles any key you enter on its site. The extension does not send it
your saved wallet key.

We strongly recommend using a dedicated posting key rather than your owner or active
key wherever possible.

## Network requests

To display blockchain and account information, the extension calls public APIs,
including:

- Public Steem RPC nodes (configurable in _Setting_), for example
  `https://api.steemit.com`.
- A Steem Tools helper API operated by the author (`api.justyy.workers.dev`, a
  Cloudflare Worker) for market prices and account data. Lookups for delegators,
  downvotes, witnesses and deleted comments include the Steem account id you are
  querying. The market price request does not include account ids.
- Account pictures from `steemitimages.com`, the image server of steemit.com.

On supported Steem front-ends, the content script sends the post author and
permlink to a helper API to display the list of resteems.

If you click _Full Screen_ in the _Steem-Js_ tab, your code opens in the author's online
editor (`steemyy.com`). The address of that page contains the code.

## What the extension does **not** do

- It does not run any third-party analytics or advertising trackers.
- It does not collect personally identifying information beyond the public Steem
  account ids you choose to query.
- It does not sell or share your data.

## Tutorial site

The [tutorial](https://doctorlai.github.io/SteemTools/) is a static page on GitHub
Pages, separate from the extension. GitHub handles requests under its
[privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
The page also loads Google Analytics, and Google AdSense while ads are turned on.
Both receive your IP address, browser details, and the page address:

- **Google Analytics** uses cookies to count visits. Opt out with the
  [Google Analytics opt-out add-on](https://tools.google.com/dlpage/gaoptout).
- **Google AdSense** shows ads. Third-party vendors, including Google, use cookies
  to serve ads based on your prior visits to this and other websites. Google's
  advertising cookies enable it and its partners to serve ads based on those visits.
  Opt out of personalized advertising in
  [Google Ads Settings](https://adssettings.google.com/), or opt out of some
  third-party vendors' use of these cookies at
  [www.aboutads.info](https://www.aboutads.info/choices/).

See
[how Google uses information from sites that use its services](https://policies.google.com/technologies/partner-sites).

## Questions

If you have any questions about this policy, please open an issue on the
[GitHub repository](https://github.com/DoctorLai/SteemTools/issues) or contact the
maintainer at dr.zhihua.lai@gmail.com.
