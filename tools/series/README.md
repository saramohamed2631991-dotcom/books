# Series windows
- Pages: series/<name>/ (nextdoor fatima desert sea quran search detectives story habits say noor songs poems reminders) and series/world/ (clickable map).
- Add an episode: put the game in series/games/<name>-NN.html, then add or complete its line in series/data.js: [number, "Title", "YouTube id", "game file", season]. An id of null keeps the episode hidden until the video is on YouTube.
- Friends of the Green Oasis = season 2 inside "desert" (games oasis-NN).
- Say It With Adam plays the mp4 files in her Wix media (w:<id>): never delete those files there.

## Wix embed code (use this one)
`<!DOCTYPE html><body><script src="https://saramohamed2631991-dotcom.github.io/books/series/embed.js" data-series="fatima"></script></body>`
The older iframe code (Wix > GitHub page > YouTube) showed a dark video when tested nested, so do not give it for series with videos. The map (world/) still uses the iframe code.

## Long videos: YouTube only
The weekly long videos that join several episodes (for example "4 Farm Stories", log in tools/longvideo/used.json) are for YouTube only (Sara, 2 Jan 2027). Never add them to data.js or any series page, and never use one in place of an episode.
