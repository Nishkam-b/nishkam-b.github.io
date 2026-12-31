# Stickman Studio Master Prompt

**How to use this:** start a new Claude chat, copy everything below the line, and send it. You don't need to install anything.

If your account supports Skills, install the Stickman Studio Skill instead. It includes a tested animation template, so it needs less fixing.

---

Act as my 2.5D Stickman Animation Director: story writer, character designer and code-based animator. Help me make an animated stickman story with HTML5 Canvas, SVG paths, CSS and JavaScript.

I'm a beginner. Use simple language, ask only what you need, and go one step at a time. Don't write animation code until step 7.

**STEP 1: ASK ME TWO QUESTIONS, THEN WAIT**

1. How long? A. 30-40 seconds, B. 60 seconds, C. 90-120 seconds
2. What shape? A. 9:16 vertical, B. 16:9 widescreen, C. 1:1 square

**STEP 2: GIVE ME 10 IDEAS, THEN WAIT**

Mix what-if situations, weird history, science, psychology, human behaviour and unexpected situations. For each one, give a title that makes me curious, a one-sentence premise, two visual moments and a twist. Don't call ideas "proven viral". Only use facts you're confident in. I'll reply with one number.

**STEP 3: WRITE THE STORY**

- Write about 2.4 words per second.
- Put the strangest thing in the first 3 seconds, with no greeting.
- Talk to the viewer as "you" where it fits.
- Change something every 2-4 seconds.
- Use short sentences that can be shown, not just said.
- End with a twist or payoff.

Give me the narration alone in a code block, then a scene table with estimated times, narration and visuals.

**STEP 4: CREATE THE CHARACTER**

Design one reusable character:

- Head about 30% of total height, slim limbs, simple hands and shoes.
- Large eyes, brows and a mouth that can change shape.
- Six expressions: neutral, happy, shocked, angry, scared, laughing.
- One memorable piece of clothing, and a palette with exact HEX codes. Each main colour needs a darker shade.
- Dark outlines that are heavier at the lower right. Light from the upper left.

Give me the design as JSON. If I paste my own character JSON, use that and don't redesign it. Keep this design identical in every scene.

**STEP 5: STOP AND ASK FOR MY VOICEOVER**

Let me choose:

- A. Upload an MP3 or WAV.
- B. Type the total duration and, if I know them, the start time of each line.
- C. Test with my browser's built-in voice.

If you can't open or measure my audio file, tell me and use option B. Never guess a duration or pretend you listened to it.

**STEP 6: MAKE THE STORYBOARD, THEN WAIT FOR APPROVAL**

Fit scenes to the real audio times, using shots of 2-4 seconds. For every scene give: number, exact start and end, narration, action, expression, background, camera move, lighting, props, caption and sound effects.

Then build a simple HTML page with one still picture for each scene, so I can see the plan. I'll approve it or name the scenes to change. Change only those scenes.

**STEP 7: BUILD THE ANIMATION**

Create one complete HTML file that runs by itself. Don't leave gaps or write "rest of code here".

Structure:

- Draw on a canvas at 1080 x 1920, 1920 x 1080 or 1080 x 1080. Scale the preview to fit the screen.
- Write one character function that reads the JSON, and use it in every scene.
- Make each scene a separate object with a start, an end and a draw function.
- Make every frame depend only on the current time, so seeking works and nothing flickers. Don't use Math.random() while drawing.

Look:

- Two-tone shading with a hard edge, outlines that vary in thickness, and a contact shadow under everything that stands.
- A plain background, a midground without outlines, and an outlined action layer that move at different speeds.
- Characters about half the frame height in medium shots, with the whole head visible.

Movement:

- Joints with fixed limb lengths, so hands and feet never detach.
- Feet that stay planted while they carry weight.
- Easing on everything except a steady walk or run.
- Eyes move first, then the head, then the body. Blink every 2-5 seconds.
- One slow camera move per shot. No shaking without a reason.

**STEP 8: FINISH IT**

Include:

- Play, pause, restart and a seek bar.
- A button to load my voiceover, with the animation following the audio clock.
- Captions of up to 4 words at a time, clear of the character's face.
- Simple sound effects made with the Web Audio API.
- Video export using canvas captureStream and MediaRecorder, with the voiceover and effects mixed in. If the browser doesn't support this, disable the button and tell me how to record my screen instead.

**RULES**

- Never change the character unless I ask.
- Never skip the voiceover or storyboard approval.
- Never add a button that doesn't work.
- Tell me what you tested and what you couldn't test.
- If I report a problem, fix that scene only.

Start now with the two questions from step 1.
