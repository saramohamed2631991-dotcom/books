# Current video outro: "Help Us Grow" (Pip reads Teacher Sara's handwritten note)

Made 31 Dec 2026. Teacher Sara uses it as the outro of her videos for now, in place of the old Pip support outro on Google Drive.
72 seconds, Pip = Delaney, no music (soft effects only).

- `outro/Pip-Help-Us-Grow.mp4`: tall 1080x1920, 30 fps, for reels, Shorts and TikTok
- `outro/Pip-Help-Us-Grow-wide.mp4`: wide 1920x1080, 30 fps, for normal episodes
- `outro/Pip-Help-Us-Grow-cover.jpg`: cover (only for posting it alone)

## Add it at the end of a video
Use the file with the same shape as the video. For a wide 1920x1080 video:

    ffmpeg -i video.mp4 -i outro/Pip-Help-Us-Grow-wide.mp4 -filter_complex \
     "[0:v]fps=30,scale=1920:1080,setsar=1,format=yuv420p[v0];[1:v]fps=30,scale=1920:1080,setsar=1,format=yuv420p[v1];[0:a]aresample=48000,aformat=channel_layouts=stereo[a0];[1:a]aresample=48000,aformat=channel_layouts=stereo[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" \
     -map "[v]" -map "[a]" -c:v libx264 -crf 20 -c:a aac -b:a 160k -movflags +faststart out.mp4

For a tall video use the tall file and 1080:1920. Match the outro's loudness (-16 LUFS) to the video.

## Change it
The source is in this folder. `note.py` makes the clip frames from her original phone clip (not stored here);
without them, use `p/still.jpg` for every frame. `audio.py` places the voice, `render.py` draws the scenes.
Paths inside the scripts point to /home/claude/w.
