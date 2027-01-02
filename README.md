# Nishkam Bhatia — AI Tools, Prompts & Websites

Every AI tool, website and prompt shared on [@nishkambhatia](https://www.instagram.com/nishkambhatia) and [Nishtek AI](https://www.youtube.com/@nishtek), in one searchable page.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page layout and copy |
| `styles.css` | All styling (light and dark themes) |
| `app.js` | Search, filters, prompt editor, Google Sheet sync |
| `assets/vault.js` | The resource list (websites, prompts, tutorials) |
| `assets/videos.js` | YouTube videos in the home page slider |
| `assets/portrait-*.webp` | Photos for light and dark mode |

## Adding resources

- **Quickest:** add a row to the public Google Sheet (title, description, URL). The site picks it up automatically on load.
- **Permanent:** add an object to `assets/vault.js`, following the shape of the existing entries.

## Changing the YouTube slider

Edit `assets/videos.js`. Each line is one video: the ID from its YouTube link, a title, views and length. They show in list order.

## Adding a vibe coded project

1. Upload a screenshot to `assets/projects/` (e.g. `my-tool.png`).
2. In `assets/projects.js`, copy the last block and paste it at the **bottom** of the list. Fill in title, url, image, description and tags.

The page numbers projects in list order and shows the newest first. The large pieces at the top come from `window.SHOWCASE` at the end of the same file; their pictures live in `assets/work/`.

Hosted with GitHub Pages — no build step.
