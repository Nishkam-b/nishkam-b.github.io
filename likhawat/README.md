# Likhawat by Nishtek

Free handwriting to font maker. Print one A4 sheet, write each letter, click a photo, and download a real .ttf font of your own handwriting.

- 90 characters: A to Z, a to z, 0 to 9 and common symbols including ₹
- Everything runs in the browser. The photo is never uploaded, there is no login and no server.
- Finds the sheet by its 4 black corner squares (the one with a white hole is the top left), straightens it, cuts out each box, traces the ink into smooth outlines and writes the .ttf file itself.
- Fix screen for any letter: pen, eraser, undo, move up or down, size, or draw letters on screen with no printer.
- Live preview of the font, letter gap, word gap and thickness controls.
- Work is kept in this browser (localStorage) until "Start over".

Single file: `index.html`, no build step, no libraries. Fonts for the page itself load from jsDelivr (Bricolage Grotesque, Plus Jakarta Sans).

Live at https://nishtek.in/likhawat/.

Vibecoded by @nishkambhatia
