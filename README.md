# Akanksha's robotics portfolio

Open index.html locally or run `python3 -m http.server 8000` from this folder and visit http://localhost:8000. No dependencies or build step.

- content.js contains your bio, project list, roles, email and GitHub. Copy one project entry to add another. Omit the last URL for a description-only project. Categories appear automatically.
- To show a photo, save a portrait as photo.jpg next to index.html, then set `const photo = "photo.jpg";` in content.js. Match capitalization. Leave the value empty for the illustrated astronaut. Adjust object-position in styles.css to change the crop.
- index.html holds the markup and the articulated arm SVG.
- styles.css defines the palette, breakpoints and background animations.
- main.js renders the portfolio, star field and planet. drawArm() solves planar inverse kinematics. Edit 13500 in tick() for cycle duration in milliseconds. The pause control stops the arm and CSS motion. Reduced-motion users start paused.

To publish manually on GitHub Pages, put index.html, styles.css, content.js and main.js directly at the root of Akanksha9821.github.io along with any portrait you add. Enable Pages from the main branch root. Subsequent changes only need the files you edited. No publication is needed for local editing.
