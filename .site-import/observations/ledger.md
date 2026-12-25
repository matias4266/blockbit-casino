# Import observation ledger (thrill.com)

Source access: the capture location and the review browser are both region-restricted by the source site.
The capture shows a blocking "Thrill isn't available in your region" notice; the review browser gets a skeleton
page on /casino and blank pages on the other four routes. Source interactions could therefore not be observed.

| Route (preview) | Source | Viewport | Check | Result | Status | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| / | /casino | 1280x1800, 393x852 | All sections visible, wheel scroll to bottom | Lobby, game rows, footer visible; no broken images (318) | pass | screenshots/local_*_home_{top,mid,bottom}.png |
| /promo/holiday-thrills/slot-surprise | same | both | Sections + scroll | Visible to bottom, 6 images load | pass | screenshots/local_*_slot-surprise_* |
| /promo/holiday-thrills/merry-missions | same | both | Sections + scroll | Visible to bottom, 12 images load | pass | screenshots/local_*_merry-missions_* |
| /promo/holiday-thrills | same | both | Sections + scroll | Visible to bottom; 41 source media files could not be downloaded at capture | pass (media partial) | screenshots/local_*_promo_holiday-thrills_* |
| /casino/category/engine-games | same | both | Sections + scroll | Grid and footer visible, 127 images load | pass | screenshots/local_*_engine-games_* |
| all | all | both | Region notice popup | Removed with its backdrops and scroll lock: it has no dismiss control and covered every page | repaired | - |
| all | all | 949-1330px wide | Expanded side menu covered content | Content and header offset by expanded menu width (normal-flow placement; collapsed menu state was not captured) | repaired | screenshots/local_desktop_* |
| all | all | both | Internal links | Kept on preview origin with source paths; /casino redirects to / | pass (destinations for unimported paths show the not-found page) | - |
| all | all | phone | Bottom bar MENU, CHAT/SUPPORT | Source open state not observable | blocked | - |
| all | all | desktop | Side menu collapse, search, notifications, Log in / Sign up | Source open state not observable; controls inert | blocked | - |
| /, engine-games | | both | Sort, Filter, Random, carousel arrows, promo carousel dots | Inert; rows still scroll sideways natively | blocked | - |
| slot-surprise | | both | Schedule rows (Dec 1-25 accordion) | Inert; open state not captured | blocked | - |
| / | | both | Bets table (All bets / High rollers / Races) and game-provider rows | Captured as loading placeholders | failed (source data not loaded at capture) | screenshots/local_desktop_home_bottom.png |
