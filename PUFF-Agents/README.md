# PUFF — 24/7 Bots Office

A colorful, Minecraft-inspired introduction to the PUFF AI Agency and its 22 fictional AI employees.

## Explore the world

- **Day and night:** The meadow changes from sunny daytime to a starry evening. Use the small world control to switch the sky yourself.
- **Block particles:** Buttons, team cards, and other clickable objects pop with tiny grass, stone, and colored blocks.
- **Employee fly-in:** Select a helper to watch their card fly forward, zoom into the middle, and land with a little pixel impact.
- **Achievements:** Discover helpers, explore the main sections, visit the music room, and find hidden friends to collect small achievement pop-ups.
- **Department effects:** Each team has its own hover animation and particle colors.
- **Hidden visitors:** Look out for a shy Creeper and a chicken that wanders across the bottom of the page. Click them to find a surprise.
- **Minecart rides:** Use the main menu or the “Meet everyone” link to ride between the main sections.
- **Pause controls:** Pause the decorative world motion at any time. The site also respects the browser's reduced-motion setting.

## Main sections

- **Home** — agency introduction and welcome screen.
- **How it works** — a simple four-step explanation of how the team helps.
- **Meet the team** — searchable employee directory with 22 profiles.
- **Team songs** — employee theme songs, previews when available, and external music links.

Employee photos remain removed. Profiles show the employee's role, personality, strengths, quirk, work connections, catchphrase, and theme song. Additional facts are optional.

## Run locally

1. Extract the project folder.
2. Open it in VS Code.
3. Open a terminal in this folder.
4. Run:

   ```bash
   py -m http.server 5500
   ```

5. Open <http://localhost:5500>.

## Files

- `index.html` — page structure and content.
- `styles.css` — base layout and existing components.
- `playful-world.css` — colorful Minecraft meadow theme and visual effects.
- `world-explorer.css` — day/night styling, particles, department effects, achievements, easter eggs, and minecart animation.
- `playful-world.js` — decorative ambient blocks and gentle scroll reveals.
- `world-explorer.js` — world controls, achievements, particle interactions, easter eggs, and minecart navigation.
- `script.js` — employee directory, profiles, search, favorites, and music behavior.
- `expanded-data.js` — employee profile information.
- `relationship-data.js` — character relationship reference data.
- `client-interactions.js` — per-agent user interaction details.
- `opening.js` — agency intro and entrance transition.
- `agency-extras.js` — demo sections and local interactions.

## Notes

- All 22 employee records are retained.
- The employee profiles and relationships are character-reference content, not live agent telemetry.
- The hidden Creeper and chicken are harmless CSS-built Easter eggs; no external character images are loaded.
- Achievements and the selected day/night mode are saved locally in the browser.
- Office/sample interactions are not connected to an AI backend.
- Music previews require an internet connection and depend on catalog availability.
- Decorative animations can be paused, and reduced-motion preferences are respected.
