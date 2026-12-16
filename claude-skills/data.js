// Claude Skills Library by Nishtek: the data.
// Star counts were read from GitHub on 16 Dec 2026. To add an item, copy a line below.
// R(repo, stars, kind, category, level, description, extra)
//   kind      's' = skill you install into Claude Code, 't' = tool or app, 'l' = list or directory
//   level     0 Basic (download and click), 1 Beginner (one command), 2 Intermediate (some setup), 3 Advanced (developers)
//   extra     { n: display name, i: install command, need: what it needs, note: short caveat }
(function () {
  const items = [];
  const R = (r, s, k, c, l, d, x) => items.push(Object.assign({ r, s, k, c, l, d }, x || {}));

  /* ---------- Claude skills: editing real footage ---------- */
  R('browser-use/video-use', 32411, 's', 'edit', 1, 'Give it raw takes and it returns one finished edit: filler words and dead space cut, colour graded, subtitles burned in.', { n: 'video-use', need: 'ElevenLabs API key for transcription' });
  R('kajisho5/ffmpeg-skill', 17074, 's', 'edit', 1, 'A local video editor for Claude: 41 FFmpeg tools for cuts, captions, reframing, loudness and platform exports. Footage never leaves your computer.', { n: 'ffmpeg-skill', need: 'FFmpeg. No cloud, no API keys' });
  R('nateherkai/herk-edit-kit', 3622, 's', 'edit', 1, '15 skills for videos, reels and Shorts: transcript-driven cuts, storytelling, 406 motion-graphics cards and HyperFrames templates.', { n: 'Herk Edit Kit' });
  R('Vibha-Ramprakash/claude-video-effects', 1557, 's', 'edit', 1, '56 effects for talking-head clips. Drop in a clip and type /effects orbit. Face tracking and layers that sit behind your head.', { n: 'Claude Video Effects' });
  R('kurbaitaev/ghost-editor', 1395, 's', 'edit', 1, 'Raw talking-head take in, finished reel out, in 21 styles with captions and motion graphics.', { n: 'Ghost Editor' });
  R('ChatCut-Inc/agent-plugin', 1194, 's', 'edit', 1, 'Edit your own footage by chatting: captions, silence and filler removal, motion graphics, and an editable timeline to export.', { n: 'ChatCut plugin', need: 'ChatCut account' });
  R('JimLiu/baocut', 1988, 's', 'edit', 1, 'A video agent with an editable timeline: transcribe, subtitle, translate, dub, cut and animate.', { n: 'BaoCut', need: 'macOS' });
  R('veedstudio/open-edit', 1885, 's', 'edit', 2, 'An agent-driven editing pipeline: subtitles, motion graphics, slides, then edit and render.', { n: 'open-edit', need: 'macOS' });
  R('artemnovitckii/claude-editing-skills', 161, 's', 'edit', 1, 'Eleven reel formats for talking-head clips: trial reels, explainer, split screen, ranking list, storytelling and five photo styles.', { n: 'Claude editing skills', i: '/plugin marketplace add artemnovitckii/claude-editing-skills\n/plugin install editing-skills@claude-editing-skills' });
  R('louisedesadeleer/cut-video', 129, 's', 'edit', 1, 'Tightens long recordings: removes silences, ums and dead air but keeps laughs and deliberate pauses.', { n: 'Cut Video', i: 'git clone https://github.com/louisedesadeleer/cut-video.git ~/.claude/skills/cut-video', note: 'Fastest on Apple Silicon' });
  R('louisedesadeleer/add-zooms', 15, 's', 'edit', 1, 'Adds punch zooms and Ken Burns pushes to flat talking-head clips, timed from the transcript.', { n: 'Add Zooms' });
  R('louisedesadeleer/b-roll-finder', 185, 's', 'edit', 2, 'Reads your transcript, finds b-roll for each beat and places every cutaway on the exact word.', { n: 'B-Roll Finder', need: 'yt-dlp, FFmpeg, ImageMagick' });

  /* ---------- Claude skills: clipping ---------- */
  R('op7418/Youtube-clipper-skill', 2447, 's', 'clip', 1, 'Downloads a YouTube video, splits it into chapters by meaning, clips the parts you pick and handles subtitles.', { n: 'YouTube Clipper', need: 'yt-dlp, FFmpeg' });
  R('louisedesadeleer/clipify', 728, 's', 'clip', 1, 'Finds the funny moments in a long video, cuts them, reframes to 9:16 with face tracking and burns in captions.', { n: 'Clipify', i: 'git clone https://github.com/louisedesadeleer/clipify.git ~/.claude/skills/clipify' });
  R('opus-pro/opus-skills', 44, 's', 'clip', 1, 'The official OpusClip skill: clip long videos and post them to social from Claude.', { n: 'OpusClip skill', need: 'Paid OpusClip API key' });

  /* ---------- Claude skills: motion graphics ---------- */
  R('heygen-com/hyperframes', 107383, 's', 'motion', 1, 'Write HTML, render MP4. Edit your own footage or build promos, captions, kinetic type and charts as an editable project.', { n: 'HyperFrames', i: 'claude plugin marketplace add heygen-com/hyperframes\nclaude plugin install hyperframes@hyperframes' });
  R('remotion-dev/skills', 9497, 's', 'motion', 1, 'The official Remotion skills. They teach Claude to build, preview, caption and render React videos correctly.', { n: 'Remotion Agent Skills', i: 'npx skills add remotion-dev/skills', note: 'Remotion needs a company licence for larger teams' });
  R('Vincentwei1021/video-shotcraft', 27332, 's', 'motion', 2, 'Cinematic product promos with Remotion: 124 shot recipe cards, beat sync and sound design.', { n: 'video-shotcraft', i: 'npx skills add Vincentwei1021/video-shotcraft' });
  R('latent-spaces/brag', 24303, 's', 'motion', 1, 'Turns the project you just built into a short launch video with one command.', { n: 'brag' });
  R('openfilm/openfilm', 10784, 's', 'motion', 1, 'Turns a coding agent into a video agent, with editors so you can change anything it makes.', { n: 'OpenFilm' });
  R('alchaincyf/huashu-motion', 3725, 's', 'motion', 2, 'Launch films made by your agent, with music it composes. Point at a frame to change it.', { n: 'Huashu Motion', note: 'Docs mostly in Chinese' });
  R('iart-ai/motion-skills', 3187, 's', 'motion', 2, '56 skills in 19 packs: kinetic typography, data charts, explainers, Reels, map animation, WebGL and Manim.', { n: 'Motion Skills (iart.ai)' });
  R('Tejashmakwana/motionmaxxing', 2259, 's', 'motion', 2, 'A polish pass for motion graphics, so agent-made videos look like a motion designer made them.', { n: 'motionmaxxing' });
  R('haidrrrry/claude-remotion-skill', 1842, 's', 'motion', 1, 'Motion-graphics videos with Remotion from one prompt: b-roll, captions and sound design.', { n: 'Claude Remotion skill' });
  R('charlie947/motion-graphics-skills', 1037, 's', 'motion', 1, '13 skills for launch-grade motion graphics where every frame is code. Start with its brand-intake skill.', { n: 'Motion Graphics Skill Pack', i: 'npx skills add charlie947/motion-graphics-skills' });
  R('wshuyi/remotion-video-skill', 496, 's', 'motion', 2, 'Builds Remotion videos from a plain-language brief, with free Edge TTS voiceover.', { n: 'remotion-video-skill', i: 'git clone https://github.com/wshuyi/remotion-video-skill.git ~/.claude/skills/remotion-video\npip install edge-tts' });

  /* ---------- Claude skills: explainers, documentary, faceless ---------- */
  R('lemomo-ai/lemo-opuscar', 30119, 's', 'explain', 1, '99 film styles made entirely in code, each with a style prompt and a demo film. Use one or make your own.', { n: 'Lemo Opuscar' });
  R('doorlessai/stickman-video-director', 12004, 's', 'explain', 1, 'Any script becomes an animated stickman video for faceless YouTube and Shorts: 20+ styles with voiceover, captions and sound effects.', { n: 'Stickman Video Director' });
  R('Vincentwei1021/anything2explainer', 4119, 's', 'explain', 1, 'Topic in, narrated explainer out: motion graphics on a black canvas with voiceover, subtitles and a chapter bar.', { n: 'anything2explainer' });
  R('digitalsamba/agent-video-toolkit', 3044, 's', 'explain', 2, 'Script, AI voiceover, music, clips and render with open-source models that cost cents.', { n: 'Agent Video Toolkit' });
  R('Vincentwei1021/video-talkcraft', 2857, 's', 'explain', 2, 'Voiceover-driven explainers synced word by word, with 109 motion recipes and a camera that never sits still.', { n: 'video-talkcraft' });
  R('doorlessai/explainer-video', 2049, 's', 'explain', 2, 'Recreates the look of 100+ animation and 3D explainer channels in Three.js and Canvas code.', { n: 'Explainer Video' });
  R('Moh4696/cinematic-skill', 1949, 's', 'explain', 2, 'Narrated cinematic films and documentaries built entirely from code.', { n: 'Cinematic skill' });
  R('Agents365-ai/video-podcast-maker', 1752, 's', 'explain', 2, 'Turns a topic into a narrated explainer video with subtitles.', { n: 'Video Podcast Maker' });
  R('HeyChengC/wallstreet-explainer', 1563, 's', 'explain', 2, 'Finance and tech explainer shorts: finds footage, takes screenshots, adds voice, renders and mixes.', { n: 'Wall Street Explainer', note: 'Docs in Chinese' });

  /* ---------- Claude skills: animation ---------- */
  R('alchaincyf/huashu-art-motion', 8774, 's', 'anim', 2, 'Art animation in code: 35 art styles and 9 ways to narrate.', { n: 'Huashu Art Motion', note: 'Docs mostly in Chinese' });
  R('HarleyCoops/Math-To-Manim', 3288, 's', 'anim', 2, 'Maths and physics animations and study notes from text and images.', { n: 'Math-To-Manim', need: 'Manim' });
  R('alexgreensh/anidoodle', 3204, 's', 'anim', 1, 'Hand-drawn style art and animation written as code: loops, illustrations and launch videos, identical on every render.', { n: 'anidoodle' });
  R('adithya-s-k/manim_skill', 1448, 's', 'anim', 2, 'Manim best practices for 3Blue1Brown-style animation.', { n: 'Manim skill', i: 'npx skills add adithya-s-k/manim_skill', need: 'Manim' });
  R('Yusuke710/manim-skill', 245, 's', 'anim', 2, 'Plans, writes, renders and improves Manim scenes.', { n: 'manim-skill (Yusuke710)', need: 'Manim' });

  /* ---------- Claude skills: analyse and research ---------- */
  R('JuneYaooo/rea-video', 19463, 's', 'analyse', 1, 'Reverse-engineers any video shot by shot: filmed, AI-generated or coded, and how to remake it.', { n: 'rea-video' });
  R('HUANGCHIHHUNGLeo/claude-real-video', 2440, 's', 'analyse', 1, 'Lets Claude actually watch a video: scene-aware frames plus the transcript, from a link or a file.', { n: 'claude-real-video' });
  R('PopostAI/popost', 1644, 's', 'analyse', 2, 'Turns a link to a viral video or post into an editable project you can remake, with 200+ templates.', { n: 'Popost' });
  R('TubeLabHQ/youtube-research-skills', 1469, 's', 'analyse', 1, 'YouTube research: outlier videos, niches, competitors, comment mining, title formulas and thumbnail ideas.', { n: 'YouTube Research Skills', need: 'TubeLab account' });
  R('eternityspring/reelbench-skills', 1288, 's', 'analyse', 2, 'Shot analysis and tooling skills for studying AI video.', { n: 'Reelbench skills' });

  /* ---------- Claude skills: AI generation ---------- */
  R('scenario-labs/skills', 5114, 's', 'gen', 2, 'Images, video, audio and 3D from any agent. Picks a model, prices the job first and keeps characters consistent.', { n: 'Scenario skills', need: 'Scenario account' });
  R('higgsfield-ai/skills', 2203, 's', 'gen', 1, 'Image, video, 3D and audio generation through Higgsfield.', { n: 'Higgsfield skills', need: 'Higgsfield account' });
  R('pexoai/pexo-skills', 843, 's', 'gen', 1, 'A set of skills for making images, audio and video.', { n: 'Pexo skills' });

  /* ---------- Lists, installers, official ---------- */
  R('anthropics/skills', 208528, 'l', 'lists', 1, 'Anthropic’s public skills repository, including the skill-creator skill for writing your own.', { n: 'Anthropic skills', i: '/plugin marketplace add anthropics/skills' });
  R('ComposioHQ/awesome-claude-skills', 81727, 'l', 'lists', 0, 'A large curated list of Claude skills, resources and tools.', { n: 'Awesome Claude Skills (Composio)' });
  R('hesreallyhim/awesome-claude-code', 60122, 'l', 'lists', 0, 'Hand-picked skills, agents, plugins and tooling for Claude Code.', { n: 'Awesome Claude Code' });
  R('vercel-labs/skills', 43856, 'l', 'lists', 1, 'The npx skills tool. One command installs skills from any GitHub repository.', { n: 'npx skills', i: 'npx skills add owner/repo', need: 'Node.js' });
  R('travisvn/awesome-claude-skills', 16112, 'l', 'lists', 0, 'A light, fast-to-scan directory of Claude skills.', { n: 'Awesome Claude Skills (travisvn)' });
  R('zhuyansen/awesome-claude-video-skills', 3903, 'l', 'lists', 0, '180 video skills and toolkits for coding agents, grouped by type and security-graded.', { n: 'Awesome Claude Video Skills' });

  /* ---------- Tools: timeline editors ---------- */
  R('OpenCut-app/OpenCut', 100532, 't', 'editor', 0, 'The open-source CapCut alternative.', { n: 'OpenCut' });
  R('mifi/lossless-cut', 47142, 't', 'editor', 0, 'Trim, cut and join video without re-encoding, so quality stays the same and exports take seconds.', { n: 'LosslessCut' });
  R('jub0t/Concat', 27608, 't', 'editor', 0, 'An offline, open-source CapCut alternative that AI agents can drive.', { n: 'Concat' });
  R('storytold/filmcraft', 19973, 't', 'editor', 0, 'A nonlinear video editor written from scratch in Rust.', { n: 'FilmCraft' });
  R('mltframework/shotcut', 15958, 't', 'editor', 0, 'A free cross-platform video editor that has been around since 2012.', { n: 'Shotcut' });
  R('palmier-io/palmier-pro', 14860, 't', 'editor', 0, 'A macOS video editor built for working with AI.', { n: 'Palmier Pro', need: 'macOS' });
  R('olive-editor/olive', 9171, 't', 'editor', 0, 'A free nonlinear video editor.', { n: 'Olive' });
  R('OpenShot/openshot-qt', 6946, 't', 'editor', 0, 'A simple, award-winning editor for Linux, Mac and Windows.', { n: 'OpenShot' });
  R('KDE/kdenlive', 6320, 't', 'editor', 0, 'A full-featured free editor from the KDE project.', { n: 'Kdenlive' });
  R('0xsline/OpenChatCut', 3646, 't', 'editor', 1, 'Edit by conversation on a real multi-track timeline. Local-first, with Remotion rendering.', { n: 'OpenChatCut' });
  R('walterlow/freecut', 2406, 't', 'editor', 0, 'A multi-track editor that runs entirely in your browser. Nothing to install.', { n: 'FreeCut' });
  R('trykimu/videoeditor', 2325, 't', 'editor', 1, 'A browser video editor with an AI copilot.', { n: 'Kimu' });
  R('ozmartian/vidcutter', 2003, 't', 'editor', 0, 'A simple cutter and joiner for quick trims.', { n: 'VidCutter' });
  R('bugbakery/audapolis', 1916, 't', 'editor', 0, 'Edit spoken-word audio and video by editing the transcript.', { n: 'audapolis' });
  R('pireel/pireel', 1581, 't', 'editor', 1, 'An AI video editor with captions, cuts and b-roll that exports to Premiere and DaVinci.', { n: 'Pireel' });
  R('wassgha/rescript', 1160, 't', 'editor', 0, 'A transcript-based video and audio editor that lives in the browser.', { n: 'rescript' });

  /* ---------- Tools: cutting and automation ---------- */
  R('WyattBlue/auto-editor', 6454, 't', 'edit', 1, 'Cuts the silent parts out of a video automatically with one command.', { n: 'auto-editor', i: 'pip install auto-editor' });
  R('mli/autocut', 7884, 't', 'edit', 2, 'Cut video with a text editor: it transcribes, you delete lines, it cuts.', { n: 'autocut' });
  R('Breakthrough/PySceneDetect', 5836, 't', 'edit', 2, 'Detects every scene cut in a video and splits it into clips.', { n: 'PySceneDetect', i: 'pip install scenedetect[opencv]' });
  R('FireRedTeam/FireRed-OpenStoryline', 3829, 't', 'edit', 2, 'An editing agent you direct in plain language, with reusable style skills.', { n: 'FireRed OpenStoryline' });

  /* ---------- Tools: clipping to shorts ---------- */
  R('zhouxiaoka/autoclip', 24282, 't', 'clip', 1, 'A local desktop app that turns podcasts, interviews and courses into shorts with subtitles, covers and captions.', { n: 'AutoClip' });
  R('mutonby/openshorts', 10609, 't', 'clip', 2, 'Long videos into 9:16 shorts with moment detection, face tracking, subtitles and dubbing. Free to self-host.', { n: 'OpenShorts', need: 'Docker' });
  R('Anil-matcha/AI-Youtube-Shorts-Generator', 6811, 't', 'clip', 2, 'Long YouTube videos into vertical shorts with highlight detection, Whisper and auto crop.', { n: 'AI YouTube Shorts Generator' });
  R('modelscope/FunClip', 6702, 't', 'clip', 2, 'Transcribes a video, then clips it by the lines you choose, with subtitles.', { n: 'FunClip' });
  R('haziqahmedqasmi/PeakCut', 2341, 't', 'clip', 2, 'Clips long videos and live streams into captioned 9:16 shorts. Self-hosted with your own AI key.', { n: 'PeakCut' });

  /* ---------- Tools: captions and subtitles ---------- */
  R('openai/whisper', 114862, 't', 'cap', 2, 'The speech-to-text model most caption tools are built on. Handles Hindi and many other languages.', { n: 'Whisper', i: 'pip install -U openai-whisper' });
  R('ggml-org/whisper.cpp', 56150, 't', 'cap', 2, 'Whisper rewritten in C++, fast on laptops without a graphics card.', { n: 'whisper.cpp' });
  R('SYSTRAN/faster-whisper', 27550, 't', 'cap', 2, 'A much faster Whisper with lower memory use.', { n: 'faster-whisper', i: 'pip install faster-whisper' });
  R('m-bain/whisperX', 26850, 't', 'cap', 2, 'Whisper with accurate word-level timestamps and speaker labels, which word-by-word captions need.', { n: 'WhisperX', i: 'pip install whisperx' });
  R('chidiwilliams/buzz', 23504, 't', 'cap', 0, 'A desktop app that transcribes and translates audio offline using Whisper.', { n: 'Buzz' });
  R('WEIFENG2333/VideoCaptioner', 16804, 't', 'cap', 1, 'Generates, splits, corrects and translates subtitles with an LLM, in one app.', { n: 'VideoCaptioner' });
  R('SubtitleEdit/subtitleedit', 15355, 't', 'cap', 0, 'The classic subtitle editor: fix timing, text and formats.', { n: 'Subtitle Edit' });
  R('YaoFANGUK/video-subtitle-extractor', 9805, 't', 'cap', 1, 'Reads burned-in subtitles off a video and saves them as an SRT file.', { n: 'Video Subtitle Extractor' });
  R('smacke/ffsubsync', 7998, 't', 'cap', 1, 'Fixes subtitles that are out of sync with the video, automatically.', { n: 'ffsubsync', i: 'pip install ffsubsync' });
  R('tmoroney/auto-subs', 4696, 't', 'cap', 1, 'On-device subtitles that connect straight into DaVinci Resolve, Premiere and After Effects.', { n: 'AutoSubs' });
  R('Purfview/whisper-standalone-win', 3274, 't', 'cap', 1, 'Whisper as a ready-to-run Windows program, for people who do not want to set up Python.', { n: 'Whisper Standalone (Windows)', need: 'Windows' });
  R('pluja/anysub', 3118, 't', 'cap', 2, 'A self-hosted web app that turns audio and video into subtitles.', { n: 'anysub', need: 'Docker' });
  R('linto-ai/whisper-timestamped', 2866, 't', 'cap', 2, 'Whisper with word-level timestamps and confidence scores.', { n: 'whisper-timestamped' });
  R('m1guelpf/auto-subtitle', 2303, 't', 'cap', 1, 'One command that generates subtitles and overlays them on the video.', { n: 'auto-subtitle' });
  R('TypesettingTools/Aegisub', 2096, 't', 'cap', 2, 'An advanced subtitle editor for styled and animated subtitles.', { n: 'Aegisub' });
  R('absadiki/subsai', 1681, 't', 'cap', 2, 'Subtitle generation with a web page, a command and a Python package, on Whisper and its variants.', { n: 'Subs AI' });

  /* ---------- Tools: dubbing and translation ---------- */
  R('jianchang512/pyvideotrans', 20106, 't', 'dub', 1, 'Translates a video into another language and adds the dubbed voice and subtitles.', { n: 'pyVideoTrans' });
  R('Huanshere/VideoLingo', 19647, 't', 'dub', 2, 'Subtitle cutting, translation, alignment and dubbing in one automated flow.', { n: 'VideoLingo' });
  R('krillinai/OpenCreator', 15099, 't', 'dub', 1, 'Video translation and dubbing for 120+ languages, plus downloading and editing. Formerly KrillinAI.', { n: 'OpenCreator' });
  R('ThioJoe/Auto-Synced-Translated-Dubs', 1756, 't', 'dub', 2, 'Translates from a subtitle file and builds a dubbed audio track timed to it.', { n: 'Auto Synced Translated Dubs' });

  /* ---------- Tools: voice and audio ---------- */
  R('coqui-ai/TTS', 46341, 't', 'voice', 2, 'A deep-learning toolkit for text-to-speech.', { n: 'Coqui TTS' });
  R('myshell-ai/OpenVoice', 38448, 't', 'voice', 2, 'Voice cloning from a short sample. Use it only with your own voice or with permission.', { n: 'OpenVoice' });
  R('fishaudio/fish-speech', 34183, 't', 'voice', 2, 'An open-source text-to-speech model.', { n: 'Fish Speech' });
  R('resemble-ai/chatterbox', 28827, 't', 'voice', 2, 'An open-source text-to-speech model from Resemble AI.', { n: 'Chatterbox' });
  R('Anjok07/ultimatevocalremovergui', 28010, 't', 'voice', 0, 'Separates vocals from music with a desktop app.', { n: 'Ultimate Vocal Remover' });
  R('audacity/audacity', 19351, 't', 'voice', 0, 'The free audio editor: clean up, trim and level a voiceover.', { n: 'Audacity' });
  R('SWivid/F5-TTS', 15763, 't', 'voice', 2, 'A text-to-speech model known for natural-sounding speech.', { n: 'F5-TTS' });
  R('abus-aikorea/voice-pro', 13554, 't', 'voice', 1, 'A web page for text-to-speech, voice cloning, Whisper, YouTube download and vocal isolation.', { n: 'Voice-Pro' });
  R('rany2/edge-tts', 12836, 't', 'voice', 1, 'Free neural voiceovers from the command line, with SRT subtitles. No API key.', { n: 'edge-tts', i: 'pip install edge-tts' });
  R('hexgrad/kokoro', 10831, 't', 'voice', 2, 'A small, fast text-to-speech model that runs on ordinary computers.', { n: 'Kokoro' });

  /* ---------- Tools: screen recording ---------- */
  R('obsproject/obs-studio', 81033, 't', 'record', 0, 'The standard free app for screen recording and live streaming.', { n: 'OBS Studio' });
  R('CapSoftware/Cap', 26635, 't', 'record', 0, 'An open-source Loom alternative for good-looking, shareable screen recordings.', { n: 'Cap' });
  R('alyssaxuu/screenity', 19064, 't', 'record', 0, 'A screen recorder for Chrome with annotation and no limits.', { n: 'Screenity' });
  R('getopenscreen/openscreen', 9562, 't', 'record', 0, 'Record your screen and ship a demo with zooms. No watermarks, no subscription.', { n: 'OpenScreen' });
  R('CristianOlivera1/openvid', 3083, 't', 'record', 0, 'Product demos and 3D mockups in seconds, in the browser.', { n: 'openvid' });

  /* ---------- Tools: download and convert ---------- */
  R('yt-dlp/yt-dlp', 215893, 't', 'convert', 1, 'Downloads video and audio from YouTube and thousands of other sites. Many skills use it under the hood.', { n: 'yt-dlp', i: 'pip install -U yt-dlp' });
  R('HandBrake/HandBrake', 25404, 't', 'convert', 0, 'Converts and compresses video into almost any format.', { n: 'HandBrake' });
  R('nexmoe/VidBee', 11340, 't', 'convert', 0, 'Download video and audio from 1000+ sites, transcribe locally, then summarise or translate.', { n: 'VidBee' });
  R('jdepoix/youtube-transcript-api', 8719, 't', 'convert', 2, 'Gets the transcript of a YouTube video without an API key.', { n: 'YouTube Transcript API', i: 'pip install youtube-transcript-api' });

  /* ---------- Tools: enhance and fix ---------- */
  R('xinntao/Real-ESRGAN', 38189, 't', 'enhance', 2, 'Upscales and restores low-quality images and video.', { n: 'Real-ESRGAN' });
  R('danielgatis/rembg', 26208, 't', 'enhance', 1, 'Removes image backgrounds with one command.', { n: 'rembg', i: 'pip install "rembg[cli]"' });
  R('k4yt3x/video2x', 23130, 't', 'enhance', 1, 'Upscales video and adds frames for smoother motion.', { n: 'Video2X' });
  R('YaoFANGUK/video-subtitle-remover', 14155, 't', 'enhance', 1, 'Removes burned-in subtitles and text watermarks from video. Use it only on footage you have the rights to.', { n: 'Video Subtitle Remover' });
  R('gyroflow/gyroflow', 9862, 't', 'enhance', 1, 'Stabilises footage using the gyroscope data from your camera.', { n: 'Gyroflow' });
  R('PeterL1n/RobustVideoMatting', 9716, 't', 'enhance', 3, 'Cuts people out of video without a green screen.', { n: 'Robust Video Matting' });
  R('nadermx/backgroundremover', 8217, 't', 'enhance', 1, 'Removes the background from images and video from the command line.', { n: 'BackgroundRemover', i: 'pip install backgroundremover' });
  R('n00mkrad/flowframes', 2118, 't', 'enhance', 0, 'A Windows app that adds frames to video for smooth slow motion.', { n: 'Flowframes', need: 'Windows' });

  /* ---------- Tools: motion graphics and animation ---------- */
  R('mrdoob/three.js', 121333, 't', 'anim', 3, 'The JavaScript 3D library behind most 3D-in-code videos.', { n: 'three.js' });
  R('3b1b/manim', 97802, 't', 'anim', 2, 'The animation engine behind 3Blue1Brown’s maths videos.', { n: 'Manim (3b1b)' });
  R('remotion-dev/remotion', 79736, 't', 'motion', 2, 'Make videos with React. The engine many Claude video skills render with.', { n: 'Remotion', i: 'npx create-video@latest', note: 'Needs a company licence for larger teams' });
  R('juliangarnier/anime', 75924, 't', 'anim', 3, 'A JavaScript animation engine.', { n: 'Anime.js' });
  R('ManimCommunity/manim', 44218, 't', 'anim', 2, 'The community-maintained Manim, easier to install and better documented.', { n: 'Manim Community', i: 'pip install manim' });
  R('airbnb/lottie-web', 33043, 't', 'anim', 3, 'Plays After Effects animations on the web and in apps.', { n: 'Lottie' });
  R('greensock/GSAP', 32355, 't', 'anim', 3, 'High-performance JavaScript animation, now free including every plugin.', { n: 'GSAP' });
  R('blender/blender', 23745, 't', 'anim', 3, 'The free 3D suite: modelling, animation, rendering and a video sequencer.', { n: 'Blender' });
  R('motion-canvas/motion-canvas', 21161, 't', 'anim', 2, 'Code your animations in TypeScript with a live preview.', { n: 'Motion Canvas' });
  R('nexu-io/openmotion', 20013, 't', 'motion', 1, 'Turns a reference video into editable motion graphics with your brand kit, then exports for Reels and Shorts.', { n: 'OpenMotion' });
  R('theatre-js/theatre', 13323, 't', 'anim', 3, 'A motion design editor for the web with a timeline and keyframes.', { n: 'Theatre.js' });
  R('opentoonz/opentoonz', 8503, 't', 'anim', 2, 'Full-featured 2D animation software.', { n: 'OpenToonz' });
  R('shinyobjectz/raea', 6375, 't', 'motion', 2, 'Videos, motion graphics and 3D written as React, rendered on your own graphics card.', { n: 'RAEA' });
  R('NatronGitHub/Natron', 5845, 't', 'anim', 3, 'Node-based compositing, similar to After Effects and Nuke.', { n: 'Natron' });
  R('synfig/synfig', 2536, 't', 'anim', 2, '2D vector animation software.', { n: 'Synfig Studio' });
  R('pencil2d/pencil', 1962, 't', 'anim', 0, 'An easy tool for hand-drawn 2D animation.', { n: 'Pencil2D' });
  R('b-editor/beutl', 1258, 't', 'motion', 1, 'Motion graphics and compositing where you and an AI agent edit the same timeline.', { n: 'Beutl' });

  /* ---------- Tools: faceless video automation ---------- */
  R('harry0703/MoneyPrinterTurbo', 149324, 't', 'explain', 2, 'Give it a topic and it produces a short video: script, footage, voice, subtitles and music.', { n: 'MoneyPrinterTurbo' });
  R('RayVentura/ShortGPT', 8265, 't', 'explain', 2, 'An experimental framework for automating Shorts and TikTok videos.', { n: 'ShortGPT' });

  /* ---------- Tools: AI generation ---------- */
  R('Comfy-Org/ComfyUI', 151530, 't', 'gen', 3, 'The node-based app for running image and video generation models on your own machine.', { n: 'ComfyUI', need: 'A strong graphics card' });
  R('Wan-Video/Wan2.1', 17653, 't', 'gen', 3, 'An open video generation model.', { n: 'Wan 2.1', need: 'A strong graphics card' });
  R('Tencent-Hunyuan/HunyuanVideo', 12911, 't', 'gen', 3, 'Tencent’s open video generation model.', { n: 'HunyuanVideo', need: 'A strong graphics card' });
  R('Lightricks/LTX-Video', 11714, 't', 'gen', 3, 'A fast open model for text-to-video and image-to-video.', { n: 'LTX-Video', need: 'A strong graphics card' });

  /* ---------- Tools: developer frameworks ---------- */
  R('FFmpeg/FFmpeg', 69589, 't', 'dev', 2, 'The engine under almost every video tool on this page. Install it first.', { n: 'FFmpeg' });
  R('ffmpegwasm/ffmpeg.wasm', 18038, 't', 'dev', 3, 'FFmpeg running inside the browser.', { n: 'ffmpeg.wasm' });
  R('Zulko/moviepy', 15322, 't', 'dev', 2, 'Video editing with Python: cut, join, add titles and effects in a script.', { n: 'MoviePy', i: 'pip install moviepy' });
  R('kkroening/ffmpeg-python', 11031, 't', 'dev', 3, 'Python bindings for FFmpeg with complex filter support.', { n: 'ffmpeg-python' });
  R('mifi/editly', 5680, 't', 'dev', 2, 'Describe a video in a small file and render it from the command line.', { n: 'editly' });
  R('GuanYixuan/pyJianYingDraft', 5293, 't', 'dev', 2, 'Generates CapCut (JianYing) draft projects from Python for automated edits.', { n: 'pyJianYingDraft' });
  R('PyAV-Org/PyAV', 3359, 't', 'dev', 3, 'Direct Python access to FFmpeg’s libraries.', { n: 'PyAV' });
  R('tnfe/FFCreator', 3162, 't', 'dev', 3, 'A fast Node.js library for producing short videos.', { n: 'FFCreator' });
  R('AcademySoftwareFoundation/OpenTimelineIO', 2163, 't', 'dev', 3, 'The open format for moving timelines between editing apps.', { n: 'OpenTimelineIO' });
  R('WebAV-Tech/WebAV', 2108, 't', 'dev', 3, 'A video editing toolkit for the browser built on WebCodecs.', { n: 'WebAV' });
  R('mltframework/mlt', 1894, 't', 'dev', 3, 'The multimedia framework that Shotcut and Kdenlive are built on.', { n: 'MLT' });
  R('openvideodev/react-video-editor', 1855, 't', 'dev', 3, 'A CapCut-style editor built with React and Remotion that you can build on.', { n: 'React Video Editor' });
  R('video-db/Director', 1609, 't', 'dev', 3, 'A framework for building AI video agents.', { n: 'Director' });

  const CATS = {
    edit: 'Editing footage', clip: 'Clipping to shorts', cap: 'Captions and subtitles', motion: 'Motion graphics',
    explain: 'Explainers and faceless', anim: 'Animation and 3D', voice: 'Voice and audio', dub: 'Dubbing and translation',
    record: 'Screen recording', editor: 'Timeline editors', convert: 'Download and convert', enhance: 'Enhance and fix',
    gen: 'AI generation', analyse: 'Analyse and research', dev: 'Developer frameworks', lists: 'Lists and installers'
  };
  const LEVELS = [
    { name: 'Basic', what: 'Download and click. No terminal.' },
    { name: 'Beginner', what: 'One command or one install, then talk to Claude.' },
    { name: 'Intermediate', what: 'Some setup: Python, Node or an API key.' },
    { name: 'Advanced', what: 'For developers, or needs a strong graphics card.' }
  ];

  // Packs: an ordered workflow. Each step names an item by repo and says what it does in this pack.
  const PACKS = [
    { id: 'talking-head', name: 'Talking-head reels', color: '#FF6A13', for: 'You record yourself speaking to camera and want a tight, captioned 9:16 reel.',
      steps: [
        ['kajisho5/ffmpeg-skill', 'Your base editor. Cuts, reframes to 9:16, fixes loudness and exports for Instagram, all on your computer.'],
        ['louisedesadeleer/cut-video', 'Removes silences, ums and dead air without killing your pauses.'],
        ['browser-use/video-use', 'Or hand it the raw takes and get a finished first cut back.'],
        ['louisedesadeleer/add-zooms', 'Adds punch zooms on the words that matter.'],
        ['Vibha-Ramprakash/claude-video-effects', 'Effects that track your face and sit behind your head.'],
        ['kurbaitaev/ghost-editor', 'Applies a full reel style with captions and graphics in one go.'],
        ['louisedesadeleer/b-roll-finder', 'Finds b-roll and drops each cutaway on the right word.']
      ] },
    { id: 'documentary', name: 'Documentary-style reels', color: '#2F5BFF', for: 'Voiceover-led stories with maps, timelines, archive-style frames and a camera that keeps moving.',
      steps: [
        ['JuneYaooo/rea-video', 'Break down a documentary reel you like, shot by shot, before you start.'],
        ['rany2/edge-tts', 'Record your own voiceover, or generate a free one here.'],
        ['Moh4696/cinematic-skill', 'Builds the narrated cinematic film from code.'],
        ['lemomo-ai/lemo-opuscar', 'Pick one of 99 film styles: newsreel, watercolour, neon and more.'],
        ['heygen-com/hyperframes', 'Maps, charts, timelines and kinetic titles as editable HTML scenes.'],
        ['iart-ai/motion-skills', 'Its map-animation and data-chart packs cover the classic documentary shots.'],
        ['m-bain/whisperX', 'Word-level timing so captions and visuals land on the voiceover.']
      ] },
    { id: 'explainer', name: 'Faceless explainer reels', color: '#7C3AED', for: 'No camera. A topic or script becomes an animated explainer with voice and captions.',
      steps: [
        ['Vincentwei1021/anything2explainer', 'Topic in, narrated explainer out.'],
        ['doorlessai/stickman-video-director', 'Stickman storytelling in 20+ styles.'],
        ['Vincentwei1021/video-talkcraft', 'Motion graphics synced to your voiceover word by word.'],
        ['doorlessai/explainer-video', 'Borrow the look of well-known explainer channels.'],
        ['adithya-s-k/manim_skill', 'For maths, data and anything that needs precise diagrams.'],
        ['hexgrad/kokoro', 'A small text-to-speech model for the narration.']
      ] },
    { id: 'tool-demo', name: 'Tool and app demo reels', color: '#0EA5A4', for: 'You are showing a website, an app or a tool you built.',
      steps: [
        ['getopenscreen/openscreen', 'Record the screen with automatic zooms on clicks.'],
        ['CapSoftware/Cap', 'An alternative recorder with shareable links.'],
        ['Vincentwei1021/video-shotcraft', 'Cinematic product shots from recipe cards.'],
        ['latent-spaces/brag', 'A launch video from your project with one command.'],
        ['charlie947/motion-graphics-skills', 'Launch-grade titles and transitions.'],
        ['kajisho5/ffmpeg-skill', 'Join the screen recording with your talking shots and export.']
      ] },
    { id: 'clipping', name: 'Long video to shorts', color: '#E11D48', for: 'You have a podcast, a stream or a long YouTube video and want several vertical clips.',
      steps: [
        ['yt-dlp/yt-dlp', 'Download the source video if it is already online.'],
        ['op7418/Youtube-clipper-skill', 'Chapters by meaning, then clip the parts you pick.'],
        ['louisedesadeleer/clipify', 'Finds the moments, reframes with face tracking, adds captions.'],
        ['zhouxiaoka/autoclip', 'A desktop app if you prefer not to use the terminal.'],
        ['mutonby/openshorts', 'Self-hosted clipping with dubbing when you need volume.']
      ] },
    { id: 'youtube', name: 'YouTube long-form', color: '#DC2626', for: 'Tutorials, vlogs and videos of 8 minutes or more.',
      steps: [
        ['TubeLabHQ/youtube-research-skills', 'Research titles, outliers and thumbnail ideas before you shoot.'],
        ['WyattBlue/auto-editor', 'First pass: remove silence across the whole recording.'],
        ['mifi/lossless-cut', 'Rough-cut big files in seconds with no quality loss.'],
        ['browser-use/video-use', 'Let Claude assemble the edit from your takes.'],
        ['louisedesadeleer/b-roll-finder', 'B-roll for intros and tutorials.'],
        ['remotion-dev/skills', 'Intro, lower thirds, chapter cards and end screen as reusable code.'],
        ['m-bain/whisperX', 'Accurate subtitles file for upload.']
      ] },
    { id: 'captions', name: 'Captions only', color: '#CA8A04', for: 'The edit is done. You need accurate, good-looking captions.',
      steps: [
        ['m-bain/whisperX', 'Transcribe with word-level timing. Works for Hindi and Hinglish audio.'],
        ['chidiwilliams/buzz', 'The no-terminal option: a desktop app.'],
        ['SubtitleEdit/subtitleedit', 'Fix names, spellings and timing by hand.'],
        ['remotion-dev/skills', 'Animated word-by-word captions with the Remotion captions skill.'],
        ['heygen-com/hyperframes', 'Or caption styles as HTML overlays.'],
        ['kajisho5/ffmpeg-skill', 'Burn the captions into the final file.'],
        ['tmoroney/auto-subs', 'If you edit in DaVinci Resolve or Premiere, generate them inside the editor.']
      ] },
    { id: 'dubbing', name: 'Dubbing and translation', color: '#059669', for: 'One video, many languages: Hindi to English, Tamil, Telugu and more.',
      steps: [
        ['Huanshere/VideoLingo', 'Translate, align and dub in one flow.'],
        ['jianchang512/pyvideotrans', 'A simpler app for translating and dubbing.'],
        ['krillinai/OpenCreator', 'Translation and dubbing for 120+ languages.'],
        ['smacke/ffsubsync', 'Fix subtitle timing after translation.']
      ] },
    { id: 'motion', name: 'Motion graphics and titles', color: '#2563EB', for: 'Logo stings, kinetic text, charts and transitions without After Effects.',
      steps: [
        ['heygen-com/hyperframes', 'HTML to video, with a large library of ready blocks.'],
        ['remotion-dev/skills', 'React to video, for reusable templates.'],
        ['charlie947/motion-graphics-skills', 'Start from brand intake so everything matches.'],
        ['iart-ai/motion-skills', 'Packs for typography, charts, maps and WebGL.'],
        ['Tejashmakwana/motionmaxxing', 'A final polish pass on timing and easing.']
      ] },
    { id: 'voice', name: 'Voiceover and audio', color: '#9333EA', for: 'Clean voice, free narration and music separated from speech.',
      steps: [
        ['rany2/edge-tts', 'Free neural voiceover with one command.'],
        ['hexgrad/kokoro', 'Runs on your own computer.'],
        ['resemble-ai/chatterbox', 'More expressive speech when you have the hardware.'],
        ['Anjok07/ultimatevocalremovergui', 'Split voice from background music.'],
        ['audacity/audacity', 'Trim, level and clean the final track.'],
        ['kajisho5/ffmpeg-skill', 'Set loudness to the platform standard.']
      ] },
    { id: 'remake', name: 'Study and remake a viral video', color: '#475569', for: 'You saw a format that works and want to understand how it was made.',
      steps: [
        ['JuneYaooo/rea-video', 'Shot-by-shot breakdown and a remake plan.'],
        ['HUANGCHIHHUNGLeo/claude-real-video', 'Lets Claude watch the video: frames plus transcript.'],
        ['PopostAI/popost', 'Turns the link into an editable project.'],
        ['nexu-io/openmotion', 'Rebuild the motion graphics with your own brand kit.']
      ] }
  ];

  // Find by job: the question people actually ask, and what to open.
  const JOBS = [
    ['Remove silences and filler words', ['louisedesadeleer/cut-video', 'WyattBlue/auto-editor', 'browser-use/video-use'], 'Cut Video understands speech; auto-editor is faster on very long files.'],
    ['Add captions to a reel', ['m-bain/whisperX', 'remotion-dev/skills', 'kajisho5/ffmpeg-skill'], 'Transcribe, style, then burn in.'],
    ['Add captions without a terminal', ['chidiwilliams/buzz', 'WEIFENG2333/VideoCaptioner', 'SubtitleEdit/subtitleedit'], 'Desktop apps only.'],
    ['Turn a long video into shorts', ['louisedesadeleer/clipify', 'op7418/Youtube-clipper-skill', 'zhouxiaoka/autoclip'], 'Clipify picks moments for you; YouTube Clipper lets you choose.'],
    ['Reframe 16:9 to 9:16', ['kajisho5/ffmpeg-skill', 'louisedesadeleer/clipify'], 'Clipify follows the face while it crops.'],
    ['Add zooms and effects to a talking head', ['louisedesadeleer/add-zooms', 'Vibha-Ramprakash/claude-video-effects'], ''],
    ['Find and place b-roll', ['louisedesadeleer/b-roll-finder', 'nateherkai/herk-edit-kit'], ''],
    ['Make titles, logo stings and transitions', ['heygen-com/hyperframes', 'remotion-dev/skills', 'charlie947/motion-graphics-skills'], ''],
    ['Make an explainer without a camera', ['Vincentwei1021/anything2explainer', 'doorlessai/stickman-video-director', 'Vincentwei1021/video-talkcraft'], ''],
    ['Make a documentary-style video', ['Moh4696/cinematic-skill', 'lemomo-ai/lemo-opuscar', 'heygen-com/hyperframes'], ''],
    ['Record my screen for a demo', ['getopenscreen/openscreen', 'CapSoftware/Cap', 'obsproject/obs-studio'], 'OBS for long sessions and streams.'],
    ['Make a launch video for something I built', ['latent-spaces/brag', 'Vincentwei1021/video-shotcraft'], ''],
    ['Generate a voiceover', ['rany2/edge-tts', 'hexgrad/kokoro', 'resemble-ai/chatterbox'], 'edge-tts is the quickest start.'],
    ['Translate or dub into another language', ['Huanshere/VideoLingo', 'jianchang512/pyvideotrans', 'krillinai/OpenCreator'], ''],
    ['Remove background music or isolate voice', ['Anjok07/ultimatevocalremovergui', 'audacity/audacity'], ''],
    ['Download a video to work on', ['yt-dlp/yt-dlp', 'nexmoe/VidBee'], 'Only download what you have the right to use.'],
    ['Trim a big file fast', ['mifi/lossless-cut', 'ozmartian/vidcutter'], 'No re-encode, no quality loss.'],
    ['Upscale or smooth low-quality footage', ['k4yt3x/video2x', 'xinntao/Real-ESRGAN', 'n00mkrad/flowframes'], ''],
    ['Remove a background from video', ['nadermx/backgroundremover', 'PeterL1n/RobustVideoMatting'], ''],
    ['Stabilise shaky footage', ['gyroflow/gyroflow'], 'Needs gyroscope data from the camera.'],
    ['Work out how a viral video was made', ['JuneYaooo/rea-video', 'HUANGCHIHHUNGLeo/claude-real-video'], ''],
    ['Research YouTube titles and ideas', ['TubeLabHQ/youtube-research-skills'], ''],
    ['Animate maths, data or diagrams', ['adithya-s-k/manim_skill', 'ManimCommunity/manim', 'motion-canvas/motion-canvas'], ''],
    ['Edit on a normal timeline for free', ['OpenCut-app/OpenCut', 'mltframework/shotcut', 'KDE/kdenlive'], ''],
    ['Write my own skill', ['anthropics/skills'], 'Its skill-creator skill walks you through it.']
  ];

  window.LIB = { items, CATS, LEVELS, PACKS, JOBS, checked: '16 Dec 2026' };
})();
