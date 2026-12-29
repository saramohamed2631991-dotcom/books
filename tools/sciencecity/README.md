Fatima's Science City (books/sciencecity/): Iraqi grade 4 science, 13 places, 26 lessons, 171 questions.
Copy to /home/claude/city (repo at /home/claude/books), run setup.sh's npm lines, put voices in raw/, then `python3 mk.py`.
Lessons: c1-c3.txt (P explanation, V picture, w/n/c/s/o/m questions, G glossary for the jumping challenge).
Voices: tts.py makes boxes.json for Speechma (Mehdi); cut_lines.py cuts them. game.js/shell.html are the Fun Park engine that mk.py patches.
Tests: t1 pictures, t2 plays all lessons (t2.py 390x844 = wrong answers at that size), t3 jumping, collecting, buying, certificate. hear.py checks voices.
