# Weekly long video
Joins 4 or so episodes of one series into one 15-60 min video with an opening card, "Story 1 of 4" cards, ONE outro (Help Us Grow, wide) and a cover.

1. Pick the next line of `plan` in used.json (skip episodes already listed, or not on YouTube). ids are in series/data.js.
2. Source files: her own YouTube Studio (built-in browser on her laptop, channel UCHL971lJxqjgl4MkGsGh3bg, NOT the Turkish channel UCnZGhrkACHpsrUYItSyGgPw). studio.youtube.com/video/ID/edit > three dots beside Save > the link named exactly "Download" (find it by name: "Delete" is right under it, never click that). Each one opens a Save window on her laptop that only she can press. Files land in C:\Users\dell\Downloads under the YouTube title (720p). Stage them, copy to short names.
3. Find where each story ends and its old outro begins: contact sheet every 5 s, then 4 pictures a second round the spot. `end` = last moment of the "See you next time!" scene. Also check for a mid-video promo.
4. Write a job.json like example-job.json. `pic` = [second, centre x, centre y, height] (1280x720 units) for a close-up of an animal with no speech bubble in it (never cut a word, above all not الله). `big` = number (from 0) of the cover's big picture.
5. `python3 build.py job.json --stills`, look at cover and cards; then without --stills (5-8 min; over 10 min in total for long ones: run it in the background and wait). `--keep` reuses the encoded stories.
6. Check: every join, one loudness, length, no old outro left. chapters.txt has the YouTube chapter times.
7. Add an entry to used.json, commit, push.
YouTube only: not for the website, Facebook, Instagram or TikTok (Sara, 2 Jan 2027). No music anywhere. Colours change every week.
