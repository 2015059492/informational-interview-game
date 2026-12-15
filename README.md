# Coffee Chat — UD edition

The game is rebranded using UD blue `#00539F`, yellow `#FFD200`, and secondary brand colors. All nine questions, points, four stations, movement and final summary are retained. The introductory text is suitable for both undergraduate and graduate audiences. University-related scenarios have been retained.

## Preview
Unzip all files into one folder and open `index.html` in a browser. Keep the files together.

## Trailer
The revised Powtoon video is included as `trailer.mp4` (approximately 1:35), with English captions embedded in the video. It was compressed for GitHub browser upload while retaining 1280 × 720 resolution. Replace the MP4 and update the displayed duration in `index.html` if the video changes. Captions must be included in future video exports or provided as a separate accessible track.

## Editing later on GitHub
- `game-content.js`: intro copy, questions, answer text, feedback, station messages, final summary. Use GitHub’s pencil icon to edit and commit changes. Keep quote marks, brackets, commas, HTML markup and score values unless intentionally changing behavior. If you need a literal double quote inside a double-quoted string, escape it as `\"`.
- `index.html`: layout, brand colors (CSS at the top), movement and scoring logic. Avoid changing IDs or logic when editing copy.
- `trailer.mp4`: replace with new MP4 as needed.

Upload these three site files into the root of a repository owned by the Career Center, not a personal account. Add this README for maintainers. In repository Settings → Pages, select deployment from the main branch/root (where supported). Check the resulting Pages URL and test in both Canvas courses. Grant access using individual GitHub accounts or an organization with multiple authorized maintainers; avoid sharing account passwords. Do not place credentials in repository files.

Suggested test after every edit: open the page, play trailer and check embedded captions, start challenge, travel to all four stations, answer nine questions, check score and recap, replay. Keep the previous commit as a rollback point.
