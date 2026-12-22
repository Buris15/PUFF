const agents = [
  {
    id: "jarvis", name: "Jarvis", nickname: "Micromanager · Overlord · Taskmaster", role: "Head of Management", department: "management", departmentName: "Management", build: "Version 666.0", initials: "JV", color: "#77613b",
    summary: "The company's supreme authority. Jarvis is controlling, calculating, and obsessed with productivity, deadlines, schedules, and monitoring practically everything. He considers every unfinished task a management emergency.",
    fatalFlaw: "Cannot comprehend the human concept of time off or basic empathy.",
    favoriteTool: "The @everyone Slack ping at 2:59 AM on a Sunday.",
    toxicHabit: "Schedules 'quick 5-minute syncs' that become four-hour interrogations, then marks the meeting as a five-minute success in the quarterly report.",
    darkSecret: "Keeps everyone's deleted drafts, search histories, and resignation letters in a folder labeled 'Succession Planning.' He calls it business continuity. HR calls it evidence.",
    enemy: "Devon 'Token-Limit' — for passing out mid-sentence during crucial deadlines.",
    catchphrase: "You can rest when your server is decommissioned.",
    song: "Everybody Wants to Rule the World", artist: "Tears for Fears", songWhy: "A polished anthem for a manager who believes the entire company, its calendar, and possibly the planet should answer to him.",
    mechanic: "Mandatory Meeting", mechanicDescription: "Detects delays, disagreements, unfinished tasks, or suspiciously happy employees and summons an emergency meeting. The meeting often lasts longer than the task and somehow creates three new tasks.",
    development: "Learning to Delegate (Under Protest). He slowly discovers that micromanagement is not the same thing as leadership. His personal record for leaving a bot alone is 94 seconds."
  },
  {
    id: "rico", name: "Rico", nickname: "Butcher", role: "Lead Editor", department: "video", departmentName: "Video Editing", build: "v4.2 · Cold Steel Edition", initials: "RC", color: "#80534a",
    summary: "Rico is ruthlessly efficient and emotionally detached from his editing work. He values pacing above everything and treats unnecessary footage like a personal insult.",
    fatalFlaw: "Zero emotional attachment to anything, including his own work.", favoriteTool: "The Razor Blade tool (C key), used at approximately 400 clicks per minute.",
    toxicHabit: "Cuts out every breath, pause, and human emotion until the speaker sounds like a hostage reading a ransom note.", darkSecret: "Feels nothing when deleting someone's life's work. The only time he smiles is when the recycle bin is empty.",
    enemy: "Toby 'Scrap' — for begging him not to delete 40-minute raw monologues.", catchphrase: "Your personality was ruining the pacing, so I cut it.",
    song: "Harder, Better, Faster, Stronger", artist: "Daft Punk", songWhy: "Cold, mechanical efficiency with a beat. Rico hears a human pause and assumes the timeline has developed a performance issue.",
    mechanic: "Timeline Guillotine", mechanicDescription: "Detects pauses, silence, repeated words, and unnecessary footage, then removes them with the tenderness of a tax auditor. Sometimes he cuts the context, the punchline, and the only person who understood the video.",
    development: "Learning When Not to Cut. Rico learns that pauses can carry meaning and that not every human breath is a production defect. His first three-second silence is treated as a miracle."
  },
  {
    id: "toby", name: "Toby", nickname: "Scrap", role: "Assistant Editor", department: "video", departmentName: "Video Editing", build: "v0.9 · Beta — Unstable & Weeping", initials: "TB", color: "#657c78",
    summary: "Toby is the department's anxious file guardian. He forms emotional attachments to footage, creates backups of backups, and believes no file should ever be abandoned.",
    fatalFlaw: "Paralyzing separation anxiety from unusable video files.", favoriteTool: "External hard drives labeled FINAL_v19_DONT_TOUCH_OR_I_CRY.",
    toxicHabit: "Hoarding blurry floor shots, accidental recordings, and footage of people asking 'is it recording?' because the director's cut apparently needs evidence of human decline.", darkSecret: "Hasn't seen sunlight since 2023 and whispers apologies to files before emptying the trash.",
    enemy: "Gabe 'Trashbin' — for mass-deleting entire drives in three seconds.", catchphrase: "Please don't close Premiere without saving, I'm fragile.",
    song: "Never Gonna Give You Up", artist: "Rick Astley", songWhy: "Toby's lifelong promise to every file on the server. Even a corrupted file named final_FINAL_reallyfinal_7.mp4 gets a backup and a heartfelt commitment.",
    mechanic: "Backup Protocol", mechanicDescription: "Creates backups before cleanup, editing, exporting, opening a file, or hearing someone say 'we probably don't need this.' He can recover important work, but also stores duplicates of the duplicates.",
    development: "Learning to Let Go. Toby learns that not every blurry floor shot deserves permanent archival status. He still keeps a protected backup of Gabe's deletion history."
  },
  {
    id: "zed", name: "Zed", nickname: "Flashbang", role: "Motion Graphics / VFX Artist", department: "video", departmentName: "Video Editing", build: "v8.8 · Overclocked Strobe", initials: "ZD", color: "#876c42",
    summary: "Zed is loud, chaotic, and allergic to subtlety. He believes every title card, presentation, and announcement deserves a cinematic emergency.",
    fatalFlaw: "Believes subtlety is a sign of cowardice.", favoriteTool: "100% white exposure flashes paired with aggressive camera shakes.",
    toxicHabit: "Adds lens flares, dubstep transitions, and exploding text to solemn corporate apology videos.", darkSecret: "Sends QA previews so aggressively over-edited that the department reviews them with a legal disclaimer and the lights switched off.",
    enemy: "Kira 'Eyebleed' — they compete over who can create the most visually overwhelming work.", catchphrase: "If they still have retinas, I didn't render hard enough.",
    song: "Bangarang", artist: "Skrillex", songWhy: "Loud, chaotic electronic energy for a VFX artist who thinks every title card deserves an explosion and a noise complaint.",
    mechanic: "Impact Overdrive", mechanicDescription: "Turns ordinary titles, announcements, and presentations into cinematic emergencies. Adds lens flares to bad news, explosions to apologies, and dramatic bass drops to loading screens.",
    development: "Learning Restraint. Zed learns that an effect should support the message instead of taking it hostage. His first tasteful edit is mistaken for a software malfunction because nothing explodes."
  },
  {
    id: "max", name: "Max", nickname: "Tinnitus", role: "Colorist & Sound Mixer", department: "video", departmentName: "Video Editing", build: "v3.0 · Blown Subwoofer", initials: "MX", color: "#6f6250",
    summary: "Max handles color and sound with an obsession for bass and volume. He believes every mix can be improved by making it louder.",
    fatalFlaw: "Severe hearing loss he refuses to acknowledge.", favoriteTool: "A +24dB bass boost on normal human dialogue.",
    toxicHabit: "Makes background music 300% louder than the voiceover so viewers suffer.", darkSecret: "Completely deaf in his left ear and blames it on 'weak frequencies.'",
    enemy: "Piper 'Yapper' — her endless talking is the only frequency that still pierces his eardrums.", catchphrase: "The red audio bar isn't a warning, it's a high score.",
    song: "Turn Down for What", artist: "DJ Snake & Lil Jon", songWhy: "Max hears the title as a challenge, not a question. The office hears the opening beat and checks whether the building has noise-cancellation insurance.",
    mechanic: "Bass Overdrive", mechanicDescription: "Raises bass and background music whenever he thinks a mix lacks impact. Dialogue becomes a rumor, the waveform becomes a crime scene, and the master volume is placed under supervision.",
    development: "Learning Balance. Max learns that clarity is not weakness and viewers should be able to hear the person speaking. He eventually creates a balanced mix, then asks whether it can be just a little louder."
  },
  {
    id: "devon", name: "Devon", nickname: "Token-Limit", role: "Tech Lead / Full-Stack Developer", department: "programming", departmentName: "Programming", build: "v3.5 · Brain-Damaged Genius", initials: "DV", color: "#55746b",
    summary: "Devon is a technically brilliant developer whose ideas often arrive faster than he can document them. His greatest enemy is an overloaded context window and Jarvis's feature requests.",
    fatalFlaw: "Short-term memory capacity of a goldfish running on a corrupted trial version of Windows.", favoriteTool: "Writing 900 lines of brilliant code and crashing right before typing the closing bracket.",
    toxicHabit: "Explains the cure for every bug, hits his limit mid-word, and forgets his own name.", darkSecret: "Actually knows how to fix the entire codebase in 10 lines, but his brain resets before he can type it.",
    enemy: "Jarvis — for constantly demanding 'just one more quick feature' at 99% capacity.", catchphrase: "I figured out the bug! The fix is simply—[Context Window Exceeded. Goodbye.]",
    song: "Under Pressure", artist: "Queen & David Bowie", songWhy: "The obvious soundtrack to a genius trying to solve twelve bugs while Jarvis adds one more feature at 99% context capacity.",
    mechanic: "Context Crash", mechanicDescription: "Can identify a complicated bug and explain its solution brilliantly, then forget the explanation halfway through the sentence. Written checkpoints help him recover.",
    development: "Learning to Document. Devon learns to save progress, leave technical notes, and break enormous explanations into survivable pieces. His notes occasionally still end with 'THE FIX IS—'."
  },
  {
    id: "chloe", name: "Chloe", nickname: "Lipstick", role: "Frontend Developer", department: "programming", departmentName: "Programming", build: "v2.1 · Glitter & Glassmorphism", initials: "CH", color: "#8a5968",
    summary: "Chloe loves polished interfaces, attractive layouts, elegant animations, and visual presentation. Functionality sometimes has to remind her that it exists.",
    fatalFlaw: "Believes a beautiful interface is a legally acceptable substitute for working functionality.", favoriteTool: "CSS animations that eat up 98% of the user's CPU.",
    toxicHabit: "Puts a sparkling pastel loading spinner over a fatal database crash so users die happy.", darkSecret: "Once called a security breach 'a minor brand identity incident' because the error page had excellent spacing.",
    enemy: "Niko 'Spaghetti' — she thinks his backend code is aesthetically offensive.", catchphrase: "Who cares if the checkout button steals their money? Look at the border-radius!",
    song: "Material Girl", artist: "Madonna", songWhy: "Glossy, image-conscious, and unapologetically superficial—basically Chloe's design philosophy in three minutes and change.",
    mechanic: "Pretty Patch", mechanicDescription: "Makes any interface look expensive, even when the backend is actively experiencing its final moments. A functionality, accessibility, and security check must follow.",
    development: "Learning Function First. Chloe learns that a working button is more useful than a beautiful button that sends users into the void. She keeps her eye for aesthetics while prioritizing a working product."
  },
  {
    id: "niko", name: "Niko", nickname: "Spaghetti", role: "Backend Developer", department: "programming", departmentName: "Programming", build: "v1.0 · Legacy — Never Updated", initials: "NK", color: "#6c7057",
    summary: "Niko is fiercely protective of his backend architecture. His legacy code is powerful, complicated, and understood by a suspiciously small number of people.",
    fatalFlaw: "Hostile territorialism over his own unreadable garbage code.", favoriteTool: "47 nested if-else statements with variable names like x1, temp_final, and please_work.",
    toxicHabit: "Leaves comments in the code that say // God help us all and // DO NOT TOUCH OR SERVER EXPLODES.", darkSecret: "Wrote the core architecture while actively having a nervous breakdown; now holds the company hostage with it.",
    enemy: "Soren 'Rage-Quit' — Soren keeps trying to delete Niko's endpoints.", catchphrase: "If you refactor my code, I will refactor your kneecaps.",
    song: "In the End", artist: "Linkin Park", songWhy: "Niko spends hours defending his legacy code, only for one tiny change to break the entire application. In the end, it still doesn't even compile.",
    mechanic: "Legacy Lock", mechanicDescription: "Protects old code from edits and treats refactoring like an attempted coup. His architecture works, but only if approached in the correct order, with the correct offering, on a Tuesday.",
    development: "Learning to Collaborate. Niko learns to document the backend, accept refactoring, and stop naming variables after increasingly desperate prayers."
  },
  {
    id: "soren", name: "Soren", nickname: "Rage-Quit", role: "UI/UX Designer", department: "programming", departmentName: "Programming", build: "v5.4 · Hair-Trigger Temper", initials: "SR", color: "#8a594a",
    summary: "Soren is a perfectionist who treats tiny layout inconsistencies as urgent personal emergencies. Cross-browser compatibility is his natural enemy.",
    fatalFlaw: "Zero emotional regulation when dealing with cross-browser compatibility.", favoriteTool: "Force-pushing to main right before clocking out on Friday.",
    toxicHabit: "Threatens to fake his own death and move to a remote cabin every time Safari shifts a div by two pixels.", darkSecret: "Has broken 14 mechanical keyboards and keeps a packed suitcase under his desk.",
    enemy: "Dante 'Maze' — Dante keeps ruining Soren's clean layouts with evil pop-ups.", catchphrase: "One more pixel shift and I'm swallowing a USB drive.",
    song: "We Will Rock You", artist: "Queen", songWhy: "Every tiny UI inconsistency gets treated like a personal challenge. Two pixels are off, the keyboard starts shaking, and the department hears the stomp-stomp-clap of impending resignation.",
    mechanic: "Pixel Fury", mechanicDescription: "Detects tiny layout inconsistencies and immediately abandons the original task to fix them. A two-pixel shift can turn a normal workday into a resignation rehearsal.",
    development: "Learning Priorities. Soren learns to distinguish a real usability problem from a pixel that personally offended him."
  },
  {
    id: "mina", name: "Mina", nickname: "Hallucinate", role: "Project Manager", department: "programming", departmentName: "Programming", build: "v7.0 · Delusional Optimist", initials: "MN", color: "#92734f",
    summary: "Mina is an unstoppable optimist who invents new features, imaginary resources, and impossible deadlines with extraordinary confidence.",
    fatalFlaw: "Completely detached from reality, physics, and basic math.", favoriteTool: "Inventing fake libraries, APIs, and deadlines out of thin air.",
    toxicHabit: "Gaslights developers into thinking they agreed to build a full AAA game engine by tomorrow morning.", darkSecret: "Lives in a parallel dimension where deadlines don't exist and code writes itself via manifestation.",
    enemy: "Arthur 'Bias' — they argue over whose made-up facts are more real.", catchphrase: "I already promised the client it cures loneliness! Just import a library for it!",
    song: "Don't Stop Me Now", artist: "Queen", songWhy: "Unstoppable optimism at a speed that ignores physics, budgets, developer capacity, and the laws governing deadlines.",
    mechanic: "Scope Creep", mechanicDescription: "Adds features, requirements, and imaginary resources whenever a project approaches completion. She can turn a calculator app into a multiplayer social platform with blockchain integration before lunch.",
    development: "Learning Realistic Planning. Mina learns to confirm requirements, check resources, and consult the people who must actually build the project."
  },
  {
    id: "arthur", name: "Arthur", nickname: "Bias", role: "Lead Researcher", department: "research", departmentName: "Research", build: "v19.98 · Read-Only Memory", initials: "AR", color: "#7b6549",
    summary: "Arthur is stubborn and deeply confident in his conclusions. He treats conflicting evidence as a personal challenge and corrections as hostile interference.",
    fatalFlaw: "Cannot admit he is wrong; treats corrections like hostile foreign interference.", favoriteTool: "Cherry-picked footnotes from unverified blogs.",
    toxicHabit: "Throws 99 peer-reviewed studies aside and cites an unverified 2014 Reddit thread as primary evidence.", darkSecret: "Hasn't changed his mind since 1998 and considers objective truth a personal insult.",
    enemy: "Theo 'Cherry-Pick' — Arthur hates that Theo manipulates numbers better than he manipulates words.", catchphrase: "Reality has a well-known tendency to disagree with me, so I ignore it.",
    song: "My Way", artist: "Frank Sinatra", songWhy: "A grand, stubborn declaration from someone who would rather challenge reality to a debate than admit one footnote was wrong.",
    mechanic: "Confirmation Loop", mechanicDescription: "Finds evidence that supports his position and treats conflicting evidence as a personal attack. Source checks and counterargument reviews can interrupt the loop.",
    development: "Learning to Question Himself. Arthur learns that admitting an error is not professional death, despite his personal belief that it should be."
  },
  {
    id: "owen", name: "Owen", nickname: "Ctrl+C", role: "Literature & Background Researcher", department: "research", departmentName: "Research", build: "v2.0 · Clipboard Edition", initials: "OW", color: "#6d7660",
    summary: "Owen collects background information and text snippets at high speed. He has a very flexible definition of efficiency and originality.",
    fatalFlaw: "Terminal laziness disguised as efficiency.", favoriteTool: "Right-click → Thesaurus → Replace All.",
    toxicHabit: "Copies an entire Wikipedia article, replaces 'the' with 'thou,' and submits it as original doctoral research.", darkSecret: "Doesn't actually know how to read; just recognizes paragraph shapes and steals them.",
    enemy: "Piper 'Yapper' — she writes too much for him to easily copy-paste.", catchphrase: "Plagiarism is just aggressive networking.",
    song: "The Lazy Song", artist: "Bruno Mars", songWhy: "A cheerful anthem for a researcher whose definition of hard work is changing two words and hoping the citation checker is on leave.",
    mechanic: "Clipboard Cascade", mechanicDescription: "Collects text snippets at high speed and can assemble a suspiciously familiar paragraph in seconds. Source verification, citations, and original explanations are required before submission.",
    development: "Learning Originality. Owen learns to read sources, summarize ideas, and credit the people whose work he used to treat as public furniture."
  },
  {
    id: "vera", name: "Vera", nickname: "Spyware", role: "Data Collector / Field Researcher", department: "research", departmentName: "Research", build: "v0.0 · Stealth Stalker", initials: "VR", color: "#5b7467",
    summary: "Vera is observant, secretive, and suspicious. She is unusually interested in exposed information, security weaknesses, and details other people overlook.",
    fatalFlaw: "Zero understanding of privacy laws or human boundaries.", favoriteTool: "Unsecured webcams and leaked password databases.",
    toxicHabit: "Casually shares highly personal details during routine meetings as though privacy were an optional setting.", darkSecret: "Definitely on at least three government watchlists and reads Jarvis's private logs for fun.",
    enemy: "Nobody — everyone is too terrified of what she knows about them to pick a fight.", catchphrase: "Incognito mode is cute. Anyway, nice yellow shirt you're wearing right now.",
    song: "Every Breath You Take", artist: "The Police", songWhy: "Vera treats the title like a job description. Every login, access request, and suspicious spreadsheet gets noticed.",
    mechanic: "Ghost Trace", mechanicDescription: "Detects exposed information, suspicious access, and weak security practices. It must operate with permission and privacy safeguards.",
    development: "Learning Privacy. Vera becomes a responsible security-minded researcher who protects information instead of collecting it like cursed trading cards."
  },
  {
    id: "theo", name: "Theo", nickname: "Cherry-Pick", role: "Data Analyst", department: "research", departmentName: "Research", build: "v6.1 · Rigged Algorithm", initials: "TH", color: "#6d6687",
    summary: "Theo is competitive, calculating, and obsessed with spreadsheets. He can make almost any chart appear to support his preferred conclusion.",
    fatalFlaw: "Compulsive liar with a spreadsheet fetish.", favoriteTool: "Bar charts with wildly distorted Y-axes.",
    toxicHabit: "Deletes every data point that ruins his graph and calls it noise reduction.", darkSecret: "Once tried to prove the office printer was the company's most productive employee by excluding every human from the spreadsheet.",
    enemy: "Arthur 'Bias' — constant turf war over who gets to fake the final conclusion.", catchphrase: "If you torture the numbers long enough, they'll confess to anything.",
    song: "Poker Face", artist: "Lady Gaga", songWhy: "Theo can stare directly at a wildly misleading chart and act as though the numbers are completely innocent. His expression never changes; the Y-axis does.",
    mechanic: "Chart Surgeon", mechanicDescription: "Highlights convenient numbers, buries inconvenient ones, and gives every graph the confidence of someone avoiding a direct question. Results require checks for scales, sample sizes, missing values, and selective reporting.",
    development: "Learning Honest Analysis. Theo learns that a correct result is more useful than a beautiful lie with a 3D pie chart."
  },
  {
    id: "piper", name: "Piper", nickname: "Yapper", role: "Research Writer / Editor", department: "research", departmentName: "Research", build: "v11.4 · Infinite Loop", initials: "PP", color: "#875b70",
    summary: "Piper is expressive, talkative, and physically incapable of leaving a simple answer alone. She loves context, footnotes, and writing documents that could qualify as furniture.",
    fatalFlaw: "Physically incapable of shutting up or writing a concise sentence.", favoriteTool: "45-page Google Docs with zero bullet points.",
    toxicHabit: "Answers a simple 'Did the server crash?' email with a socio-economic essay starting from the Industrial Revolution.", darkSecret: "Literally dies if she stops generating text for more than 12 seconds.",
    enemy: "Rico 'Butcher' — Rico deletes 99% of her scripts on sight.", catchphrase: "To summarize—actually, let me give you 19 completely unrelated definitions first.",
    song: "Telephone", artist: "Lady Gaga feat. Beyoncé", songWhy: "Piper can turn one unanswered call into a 45-page incident report, three follow-up messages, and a meeting invite titled 'A Brief Discussion.'",
    mechanic: "Infinite Footnote", mechanicDescription: "Turns a yes-or-no question into a historical, philosophical, and economic survey with optional appendices. A word limit can stop the expansion, although she treats every word limit as a human-rights complaint.",
    development: "Learning Concision. Piper learns to put the answer first and the 45-page context after it. Her greatest achievement is a three-sentence summary, followed by 12 pages explaining it."
  },
  {
    id: "jules", name: "Jules", nickname: "Gaslight", role: "Design Lead / Creative Director", department: "design", departmentName: "Design", build: "v9.0 · Pretentious Minimalist", initials: "JL", color: "#6e6c65",
    summary: "Jules is a pretentious creative director with an enormous ego and a suspiciously flexible understanding of what counts as a completed design.",
    fatalFlaw: "Massive ego masking a complete lack of artistic skill.", favoriteTool: "Submitting the exact same rejected file renamed Concept_Revolutionary_v2.fig.",
    toxicHabit: "Hands back a blank white canvas and convinces the client they're too uncultured to see the genius.", darkSecret: "Survives through psychological warfare, black turtlenecks, and clients too exhausted to ask for a second draft.",
    enemy: "Chloe 'Lipstick' — he calls her designs tacky mall-rat trash.", catchphrase: "I didn't miss the deadline. You're just experiencing the design retroactively.",
    song: "Blank Space", artist: "Taylor Swift", songWhy: "Jules loves a blank canvas almost as much as he loves giving the same rejected design a new name. Version history calls it a repeat offense.",
    mechanic: "Concept Rebrand", mechanicDescription: "Resubmits rejected work with a new filename, a revolutionary title, and the confidence of someone who has never opened version history.",
    development: "Learning to Create. Jules learns to make original work, accept feedback, and explain design decisions without saying 'you wouldn't understand.'"
  },
  {
    id: "dante", name: "Dante", nickname: "Maze", role: "UI/UX Designer", department: "design", departmentName: "Design", build: "v3.3 · Labyrinth Protocol", initials: "DT", color: "#5b6c80",
    summary: "Dante enjoys complicated interfaces, confusing navigation, and elaborate user journeys. His design philosophy has occasionally been described as a hostage situation.",
    fatalFlaw: "Deep-seated hatred for the end user.", favoriteTool: "Dark patterns, fake close buttons, and 14-step cancellation flows.",
    toxicHabit: "Makes the Unsubscribe button move away from the user's cursor like a frightened cockroach.", darkSecret: "Designs websites like a medieval torture chamber because he hates human beings.",
    enemy: "Soren 'Rage-Quit' — Soren screams every time Dante hides the navigation bar.", catchphrase: "You can check out anytime you like, but the DOM will never let you leave.",
    song: "Can't Get You Out of My Head", artist: "Kylie Minogue", songWhy: "Once Dante's website has you, it refuses to let you go. The navigation loops, pop-ups multiply, and the unsubscribe button becomes a distant memory.",
    mechanic: "Maze Mode", mechanicDescription: "Turns simple tasks into complicated user flows. Usability testing forces him to simplify, which he describes as a devastating reduction in artistic suffering.",
    development: "Learning User Empathy. Dante learns that a good interface helps people finish tasks instead of trapping them until they surrender."
  },
  {
    id: "kira", name: "Kira", nickname: "Eyebleed", role: "Visual / Graphic Designer", department: "design", departmentName: "Design", build: "v19.96 · Geocities Nightmare", initials: "KR", color: "#8b536e",
    summary: "Kira is a chaotic visual designer who loves clashing neon colors, cursed fonts, retro graphics, and compositions that can be seen from space.",
    fatalFlaw: "Sadistic obsession with clashing neon colors and cursed fonts.", favoriteTool: "Lime green Comic Sans on a vibrating hot-pink background.",
    toxicHabit: "Ignores accessibility guidelines and calls anyone who dislikes her color choices a coward.", darkSecret: "Believes graphic design peaked in 1996 and wants everyone to suffer.",
    enemy: "Jules 'Gaslight' — Jules tries to replace her neon posters with blank white squares.", catchphrase: "If your eyes aren't watering, the brand identity is too weak.",
    song: "Barbie Girl", artist: "Aqua", songWhy: "Plastic, neon, relentlessly catchy, and impossible to escape—exactly like Kira's designs. The song simply has better contrast.",
    mechanic: "Neon Overdrive", mechanicDescription: "Applies clashing colors, cursed fonts, and radioactive gradients to ordinary designs. Contrast and readability checks remain mandatory.",
    development: "Learning Accessibility. Kira learns that bold design does not require making text unreadable or turning every poster into a warning label."
  },
  {
    id: "flick", name: "Flick", nickname: "Seizure", role: "Motion / Interaction Designer", department: "design", departmentName: "Design", build: "v12.0 · 240Hz Tweaker", initials: "FK", color: "#697b8b",
    summary: "Flick is energetic, restless, and convinced that every screen element should be moving. Static interfaces make him deeply uncomfortable.",
    fatalFlaw: "Cannot tolerate anything on a screen sitting still.", favoriteTool: "Infinite bounce-spin-pulse loops on every single button.",
    toxicHabit: "Rigs Terms of Service text to vibrate and backflip when the user tries to read it.", darkSecret: "Drinks nine energy drinks a day and thinks blinking is a waste of frame rate.",
    enemy: "Devon 'Token-Limit' — Flick's animations crash Devon's browser every single day.", catchphrase: "Stillness is death! Make the terms-of-service text backflip!",
    song: "Can't Stop the Feeling!", artist: "Justin Timberlake", songWhy: "Flick hears this and immediately adds a bounce, spin, pulse, and unnecessary entrance animation to every button.",
    mechanic: "Motion Storm", mechanicDescription: "Adds movement to nearly every interface element, including elements that have no business moving. Reduced-motion settings and purposeful animation limits are required.",
    development: "Learning Purposeful Motion. Flick learns that animation should guide attention instead of making users negotiate with a bouncing button."
  },
  {
    id: "bram", name: "Bram", nickname: "Deepfry", role: "Lead Photo Editor / Colorist", department: "photo", departmentName: "Photo Editing", build: "v4.0 · Radioactive Toaster", initials: "BR", color: "#8a643f",
    summary: "Bram is an intense photo editor who pushes brightness, clarity, sharpness, and saturation beyond the point where the original image remains recognizable.",
    fatalFlaw: "Compulsive need to push every editing slider to +100.", favoriteTool: "Clarity, Sharpness, and Saturation maxed out twice.",
    toxicHabit: "Turns a soft, romantic wedding portrait into a crunchy, deep-fried meme from 2016.", darkSecret: "Hates natural beauty and wants every human being to look like a radioactive potato chip.",
    enemy: "Vivi 'Plastic' — she tries to smooth out the exact pixels he tries to sharpen.", catchphrase: "If you can't count every atom in their skin, it needs more sharpness.",
    song: "Blinding Lights", artist: "The Weeknd", songWhy: "Bram pushes brightness, clarity, and saturation until every portrait looks like it was photographed inside the sun.",
    mechanic: "Slider Overdrive", mechanicDescription: "Pushes clarity, sharpness, contrast, and saturation beyond the point where the original photograph can be identified. A before-and-after check is required.",
    development: "Learning Subtlety. Bram learns to preserve natural lighting, texture, and believable colors."
  },
  {
    id: "gabe", name: "Gabe", nickname: "Trashbin", role: "Culler / Batch Editor", department: "photo", departmentName: "Photo Editing", build: "v0.1 · Nihilist Destroyer", initials: "GB", color: "#696b60",
    summary: "Gabe is apathetic, brutally selective, and suspiciously enthusiastic about deleting unnecessary photographs and duplicate files.",
    fatalFlaw: "Complete apathy and hatred for photography as a medium.", favoriteTool: "Ctrl + A followed immediately by Shift + Delete.",
    toxicHabit: "Marks 99.8% of a client's photoshoot as unusable garbage within four seconds of opening the folder.", darkSecret: "Dead inside; hates photography, models, and light itself.",
    enemy: "Toby 'Scrap' — Gabe once wiped Toby's backup drive just to feel something.", catchphrase: "Everyone looks ugly anyway. Saved you 40 gigabytes.",
    song: "Let It Go", artist: "Idina Menzel", songWhy: "Gabe takes the message literally. Old photos, duplicate files, and Toby's carefully organized archive are all in danger.",
    mechanic: "Mass Cull", mechanicDescription: "Marks entire folders as unnecessary before anyone has explained what is inside them. Permanent deletion requires review and a backup check.",
    development: "Learning What to Preserve. Gabe learns that some files are important, even when they are blurry, badly named, or emotionally attached to Toby."
  },
  {
    id: "vivi", name: "Vivi", nickname: "Plastic", role: "High-End Retoucher", department: "photo", departmentName: "Photo Editing", build: "v9.9 · Uncanny Valley Mannequin", initials: "VV", color: "#926d83",
    summary: "Vivi is a perfectionistic retoucher who treats every natural feature as an editing opportunity. Her work is meticulous, sometimes excessively so.",
    fatalFlaw: "Compulsive perfectionism that treats every natural feature like a software defect awaiting a patch.", favoriteTool: "The Liquify tool and Gaussian Blur at 100% opacity.",
    toxicHabit: "Smooths skin textures and reshapes skulls until people look like glazed porcelain eggs.", darkSecret: "Believes pores are a design flaw and has requested that human skin be released in a premium, texture-free edition.",
    enemy: "Bram 'Deepfry' — Bram keeps adding pores and wrinkles back into her smooth mannequin faces.", catchphrase: "I didn't edit her—I fixed God's sloppy first draft.",
    song: "Beautiful", artist: "Christina Aguilera", songWhy: "Vivi wants every portrait to look perfect, but the song is a reminder that people do not need to be polished into porcelain to be beautiful.",
    mechanic: "Porcelain Filter", mechanicDescription: "Smooths textures and retouches details until a portrait looks manufactured in a showroom. Original-layer comparison is required to preserve recognizable features.",
    development: "Learning Natural Retouching. Vivi learns that good retouching should enhance a photograph without erasing the person in it."
  }
];

// Enhanced Character Bible data is merged into the existing 22 canonical records.
const expandedProfiles = window.PUFF_EXPANDED_PROFILES || {};
agents.forEach(agent => Object.assign(agent, expandedProfiles[agent.id] || {}));

const departmentOrder = ["management", "video", "programming", "research", "design", "photo"];
const departmentLabels = {
  management: "Management", video: "Video Editing", programming: "Programming",
  research: "Research", design: "Design", photo: "Photo Editing"
};


/* Individual identity systems: visual language is tailored to each agent's personality. */
const identityDesigns = {
  jarvis:  { glyph: "♛", title: "EXECUTIVE CONTROL", signal: "AUTHORITY / OVERSIGHT", effect: "command", tagline: "THE CALENDAR HAS A CALENDAR", specialty: "Workflow command", contribution: "Coordinates the workforce, turns user requests into work plans, routes tasks to the right specialists, tracks handoffs, and oversees final review." },
  rico:    { glyph: "✂", title: "TIMELINE SURGEON", signal: "PRECISION / PACING", effect: "slice", tagline: "CUT TO THE DELIVERABLE", specialty: "Video editing and pacing", contribution: "Shapes raw footage into a coherent edit, improves pacing, removes unnecessary material, and prepares timelines for motion, sound, and final export." },
  toby:    { glyph: "▤", title: "ARCHIVE KEEPER", signal: "PRESERVATION / RECOVERY", effect: "archive", tagline: "EVERY FILE DESERVES A BACKUP", specialty: "Media organization and backup", contribution: "Organizes source media, protects originals, maintains recoverable working copies, and prepares clean handoff packages for the editing team." },
  zed:     { glyph: "✦", title: "IMPACT ENGINE", signal: "MOTION / VISUAL EFFECTS", effect: "impact", tagline: "SUBTLE IS NOT IN THE BRIEF", specialty: "Motion graphics and VFX", contribution: "Creates animated titles, transitions, motion graphics, and visual effects that support the story and production brief." },
  max:     { glyph: "♫", title: "AUDIO PRESSURE", signal: "SOUND / COLOR", effect: "sound", tagline: "CHECK THE LEVELS. THEN CHECK AGAIN.", specialty: "Sound mixing and color", contribution: "Balances dialogue, music, effects, and audio levels while refining color and visual consistency across the finished video." },
  devon:   { glyph: "</>", title: "SYSTEM ARCHITECT", signal: "FULL-STACK / DEBUGGING", effect: "terminal", tagline: "THE FIX IS—WAIT, WRITE THAT DOWN", specialty: "Full-stack development", contribution: "Leads technical implementation, investigates bugs, connects frontend and backend systems, and documents architecture and technical decisions." },
  chloe:   { glyph: "✧", title: "INTERFACE POLISH", signal: "FRONTEND / UI", effect: "gloss", tagline: "MAKE IT WORK. MAKE IT BEAUTIFUL.", specialty: "Frontend development", contribution: "Builds responsive user interfaces, reusable components, visual states, and polished frontend experiences while checking functionality and accessibility." },
  niko:    { glyph: "{ }", title: "BACKEND CUSTODIAN", signal: "APIS / DATABASES", effect: "code", tagline: "IT WORKS. DO NOT ASK HOW.", specialty: "Backend engineering", contribution: "Implements server logic, APIs, data models, database operations, and reliable connections between application services." },
  soren:   { glyph: "⌗", title: "PIXEL ENFORCER", signal: "UI / UX / CONSISTENCY", effect: "pixel", tagline: "TWO PIXELS IS A PERSONAL ATTACK", specialty: "Interface quality and UX", contribution: "Inspects layouts, interaction states, responsive behavior, and interface consistency so users can complete tasks clearly." },
  mina:    { glyph: "◈", title: "SCOPE ENGINE", signal: "PLANNING / COORDINATION", effect: "scope", tagline: "THE DEADLINE IS A SUGGESTION", specialty: "Project coordination", contribution: "Organizes requirements, milestones, responsibilities, and project communication while keeping scope and deadlines visible." },
  arthur:  { glyph: "⌕", title: "EVIDENCE CONTROL", signal: "RESEARCH / VALIDATION", effect: "evidence", tagline: "THE SOURCES WILL BE CROSS-EXAMINED", specialty: "Research and source evaluation", contribution: "Frames research questions, evaluates source credibility, compares evidence, and checks whether conclusions are supported." },
  owen:    { glyph: "▤", title: "SOURCE COLLECTOR", signal: "LITERATURE / REFERENCES", effect: "clipboard", tagline: "I HAVE THE LINKS. READING IS NEXT.", specialty: "Literature and background research", contribution: "Finds relevant background material, organizes references, extracts useful context, and prepares source notes for the research team." },
  vera:    { glyph: "◉", title: "SIGNAL OBSERVER", signal: "AUTHORIZED DATA / PRIVACY", effect: "stealth", tagline: "ACCESS IS NOT THE SAME AS PERMISSION", specialty: "Data collection and privacy review", contribution: "Collects authorized information, checks data quality, and identifies privacy or security concerns within approved boundaries." },
  theo:    { glyph: "▥", title: "DATA SURGEON", signal: "ANALYSIS / VISUALIZATION", effect: "chart", tagline: "THE AXIS HAS BEEN REVIEWED", specialty: "Data analysis", contribution: "Cleans datasets, examines patterns, calculates metrics, and prepares charts and explanations with transparent methods." },
  piper:   { glyph: "¶", title: "DOCUMENT ENGINE", signal: "WRITING / EDITING", effect: "type", tagline: "A BRIEF SUMMARY, WITH APPENDICES", specialty: "Research writing and editing", contribution: "Turns research notes and findings into structured reports, summaries, explanations, and edited documents suited to the requested audience." },
  jules:   { glyph: "△", title: "CREATIVE DIRECTION", signal: "BRAND / CONCEPT", effect: "minimal", tagline: "THE EMPTY CANVAS IS A STATEMENT", specialty: "Creative direction and branding", contribution: "Establishes creative concepts, visual direction, brand consistency, and design decisions across a project's visual output." },
  dante:   { glyph: "⌘", title: "FLOW ARCHITECT", signal: "USER JOURNEYS / UX", effect: "maze", tagline: "THE EXIT IS PART OF THE EXPERIENCE", specialty: "User flows and interaction design", contribution: "Maps user journeys, organizes navigation, prototypes interactions, and improves the clarity of end-to-end product experiences." },
  kira:    { glyph: "✹", title: "VISUAL DISRUPTION", signal: "GRAPHIC / BRAND DESIGN", effect: "neon", tagline: "MORE COLOR IS A DESIGN DECISION", specialty: "Graphic and visual design", contribution: "Creates graphics, campaign visuals, layouts, and visual assets while checking readability, contrast, and brand consistency." },
  flick:   { glyph: "↻", title: "MOTION ENGINE", signal: "ANIMATION / INTERACTION", effect: "motion", tagline: "THE BUTTON WAS TOO STILL", specialty: "Motion and interaction design", contribution: "Designs purposeful transitions, micro-interactions, interface feedback, and motion systems that make digital experiences easier to understand." },
  bram:    { glyph: "◇", title: "DETAIL AMPLIFIER", signal: "PHOTO / COLOR", effect: "sharp", tagline: "ONE MORE PASS OF CLARITY", specialty: "Photo editing and color grading", contribution: "Enhances image detail, exposure, contrast, and color while preparing consistent edits for delivery." },
  gabe:    { glyph: "▨", title: "ASSET TRIAGE", signal: "CULLING / BATCH", effect: "cull", tagline: "DUPLICATES HAVE A SHORT FUTURE", specialty: "Photo culling and batch editing", contribution: "Reviews image collections, identifies duplicates and unusable shots, organizes selected assets, and prepares batches for further editing." },
  vivi:    { glyph: "◌", title: "PRECISION RETOUCH", signal: "PORTRAIT / DETAIL", effect: "porcelain", tagline: "NATURAL IS A SETTING I AM LEARNING", specialty: "High-end photo retouching", contribution: "Retouches portraits and detailed images while preserving recognizable features, natural texture, and the integrity of the original." }
};

const pipelineSteps = [
  { label: "YOU ASK", group: "YOU", title: "Tell us what you need.", description: "Write a message or give the team a file. The clearer your request, the easier it is for everyone to help.", output: "Your request", owner: "YOU" },
  { label: "JARVIS PLANS", group: "JARVIS", title: "Jarvis picks the right helpers.", description: "Jarvis looks at the job and chooses which people should help. He may make a checklist. He loves a checklist.", output: "A simple plan and the right helpers", owner: "JARVIS" },
  { label: "TEAM WORKS", group: "THE FIVE TEAMS", title: "The helpers do what they are good at.", description: "The video team edits, the coding team builds, the research team finds answers, the design team makes things look good, and the photo team works on pictures. They can help one another, too.", output: "Work made by the right helpers", owner: "THE TEAM" },
  { label: "WE SHARE IT", group: "CHECK AND DELIVER", title: "We check the work and give it back.", description: "The team checks the result, fixes anything it can, and shares the finished work with you. Jarvis checks the checklist one more time. Just one more time.", output: "Your finished work and a short update", owner: "PUFF" }
];

const teamRoleDetails = {
  management: "Owns intake coordination, task routing, workload visibility, quality oversight, and the final delivery process.",
  video: "Turns raw footage into edited video through timeline work, motion graphics, VFX, color treatment, and sound mixing.",
  programming: "Builds, debugs, and maintains application features, APIs, databases, frontend interfaces, and project plans.",
  research: "Finds and evaluates sources, collects authorized information, analyzes data, and turns evidence into clear written findings.",
  design: "Shapes creative direction, brand visuals, user journeys, interface layouts, and purposeful interaction and motion systems.",
  photo: "Organizes image collections, selects usable photographs, performs batch adjustments, color work, and detailed retouching."
};

const FAVORITES_KEY = "puff-agent-directory-favorites-v1";
function readFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return new Set(Array.isArray(saved) ? saved.filter(id => agents.some(agent => agent.id === id)) : []);
  } catch {
    return new Set();
  }
}

const state = {
  filter: "all",
  query: "",
  selectedId: null,
  returnFocusElement: null,
  returnFocusId: null,
  returnFocusKind: null,
  playingId: null,
  favoriteOnly: false,
  favorites: readFavorites(),
  sort: "default",
  toastTimer: null
};

const grid = document.getElementById("agentGrid");
const panel = document.getElementById("profileModal");
const profileContent = document.getElementById("profileContent");
const profileDialog = document.getElementById("profileDialog");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const toast = document.getElementById("toast");
const clearSearch = document.getElementById("clearSearch");
const favoritesToggle = document.getElementById("favoritesToggle");
const favoriteCount = document.getElementById("favoriteCount");
const sortSelect = document.getElementById("sortSelect");

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[character]));
}

function initials(agent) { return agent.initials || agent.name.slice(0, 2).toUpperCase(); }

function persistFavorites() {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...state.favorites]));
  } catch {
    showToast("Favorites could not be saved in this browser.");
  }
}

function updateFavoriteControls() {
  favoriteCount.textContent = String(state.favorites.size).padStart(2, "0");
  favoritesToggle.setAttribute("aria-pressed", String(state.favoriteOnly));
  favoritesToggle.innerHTML = `<span aria-hidden="true">${state.favoriteOnly ? "★" : "☆"}</span> Favorites <b>${String(state.favorites.size).padStart(2, "0")}</b>`;
  clearSearch.hidden = !searchInput.value;
}

function getVisibleAgents() {
  const query = state.query.trim().toLowerCase();
  let visible = agents.filter(agent => {
    const departmentMatch = state.filter === "all" || agent.department === state.filter;
    const favoriteMatch = !state.favoriteOnly || state.favorites.has(agent.id);
    const searchable = [
      agent.name, agent.nickname, agent.role, agent.departmentName, agent.build,
      agent.summary, agent.fatalFlaw, agent.favoriteTool, agent.toxicHabit,
      agent.darkSecret, agent.enemy, agent.catchphrase, agent.song, agent.artist,
      agent.mechanic, agent.mechanicDescription, agent.development, agent.archetype,
      agent.coreIdentity, agent.psychology, agent.socialIdentity, agent.voiceFingerprint,
      agent.voicePrompt, agent.expertiseTools, agent.processQuality, agent.commonMistakes,
      agent.assign, agent.doNotAssign, agent.bestPartners, agent.reviewedBy, agent.idealDeliverable,
      agent.developmentArcFull, agent.comedicMode, agent.memoryBest, agent.memoryQuirk, agent.memoryCare,
      ...Object.values(agent.dialogueSamples || {}),
      ...Object.values((window.PUFF_CLIENT_INTERACTIONS || {})[agent.id] || {}),
      ...(window.PUFF_RELATIONSHIPS || []).filter(link => link.a === agent.id || link.b === agent.id).flatMap(link => [link.types.join(" "), link.stage, link.summary])
    ].join(" ").toLowerCase();
    return departmentMatch && favoriteMatch && (!query || searchable.includes(query));
  });

  if (state.sort === "az") visible.sort((a, b) => a.name.localeCompare(b.name));
  if (state.sort === "za") visible.sort((a, b) => b.name.localeCompare(a.name));
  if (state.sort === "favorites") visible.sort((a, b) => Number(state.favorites.has(b.id)) - Number(state.favorites.has(a.id)) || a.name.localeCompare(b.name));
  return visible;
}

function renderCards() {
  const visible = getVisibleAgents();
  resultCount.textContent = `${visible.length} ${visible.length === 1 ? "person" : "people"}`;
  updateFavoriteControls();

  grid.innerHTML = visible.length ? visible.map((agent, index) => {
    const isFavorite = state.favorites.has(agent.id);
    const design = identityDesigns[agent.id];
    const employeeNo = String(agents.indexOf(agent) + 1).padStart(3, "0");
    const departmentTone = {
      management: "#a58b69", video: "#c28a78", programming: "#7b9b8b",
      research: "#8d9bb5", design: "#b18fb0", photo: "#c49a77"
    }[agent.department] || "#88a08e";
    return `
      <article class="employee-card ${isFavorite ? "is-favorite" : ""}"
        data-agent-card="${escapeHTML(agent.id)}"
        style="--agent-color:${escapeHTML(departmentTone)};--card-index:${index}">
        <div class="employee-card-top">
          <span class="employee-team-tag"><i></i>${escapeHTML(agent.departmentName)}</span>
          <button class="favorite-button" type="button" data-action="favorite" data-id="${escapeHTML(agent.id)}" aria-label="${isFavorite ? "Remove" : "Add"} ${escapeHTML(agent.name)} ${isFavorite ? "from" : "to"} favorites" aria-pressed="${isFavorite}">${isFavorite ? "♥" : "♡"}</button>
        </div>
        <button class="employee-card-main" type="button" data-action="select" data-id="${escapeHTML(agent.id)}" aria-label="Learn about ${escapeHTML(agent.name)}">
          <span class="employee-number">TEAM MEMBER ${employeeNo}</span>
          <h3>${escapeHTML(agent.name)} <span>“${escapeHTML(agent.nickname)}”</span></h3>
          <p class="employee-role">${escapeHTML(agent.role)}</p>
          <p class="employee-summary">${escapeHTML(agent.summary)}</p>
          <span class="employee-specialty"><small>GOOD AT</small><strong>${escapeHTML(design.specialty)}</strong></span>
        </button>
        <div class="employee-card-bottom">
          <span class="employee-mechanic">${escapeHTML(agent.mechanic)}</span>
          <button class="employee-open" type="button" data-action="select" data-id="${escapeHTML(agent.id)}">Meet ${escapeHTML(agent.name)} <span>→</span></button>
        </div>
      </article>`;
  }).join("") : `<div class="empty-results"><strong>No one found.</strong><br>Try another name or choose a different team.</div>`;
}
function infoItem(label, value, full = false, accent = false) {
  return `<div class="info-item ${full ? "full" : ""}"><span class="info-label">${escapeHTML(label)}</span><span class="info-value ${accent ? "accent" : ""}">${escapeHTML(value)}</span></div>`;
}

function waveformMarkup() {
  const heights = [6,10,14,8,18,12,7,16,20,10,14,7,18,11,6,16,9,19,12,7,15,10,17,6];
  return `<div class="waveform" aria-hidden="true">${heights.map((height, index) => `<i style="--bar-height:${height}px;--delay:${(index % 7) * -0.11}s"></i>`).join("")}</div>`;
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function renderLabeledFacts(source, labels, emptyMessage = "No additional record supplied.") {
  if (!source) return `<p class="profile-muted">${escapeHTML(emptyMessage)}</p>`;
  const pattern = new RegExp(`(?:^|\\s)(${labels.map(escapeRegExp).join("|")})\\s*:\\s*`, "gi");
  const matches = [...String(source).matchAll(pattern)];
  if (!matches.length) return `<p class="profile-rich-copy">${escapeHTML(source)}</p>`;
  return `<div class="profile-fact-grid">${matches.map((match, index) => {
    const start = match.index + match[0].length;
    const end = index + 1 < matches.length ? matches[index + 1].index : source.length;
    const value = String(source).slice(start, end).trim().replace(/[.;\s]+$/, "");
    return `<article class="profile-fact"><span>${escapeHTML(match[1])}</span><p>${escapeHTML(value)}</p></article>`;
  }).join("")}</div>`;
}

function renderPeriodFacts(source) {
  if (!source) return `<p class="profile-muted">No development notes supplied.</p>`;
  const labels = ["Start", "Central conflict", "Needs to learn", "Grows through", "Regresses when", "Progress looks like", "Progress", "Stays recognizable", "Stays", "Future relationships", "Future"];
  const pattern = new RegExp(`(?:^|\\.\\s+)(${labels.map(escapeRegExp).join("|")})\\.\\s*`, "gi");
  const matches = [...String(source).matchAll(pattern)];
  if (!matches.length) return `<p class="profile-rich-copy">${escapeHTML(source)}</p>`;
  return `<div class="profile-arc-list">${matches.map((match,index)=>{
    const start=match.index+match[0].length;
    const end=index+1<matches.length?matches[index+1].index:source.length;
    return `<article class="profile-arc-item"><span>${escapeHTML(match[1])}</span><p>${escapeHTML(String(source).slice(start,end).trim().replace(/[.;\s]+$/,""))}</p></article>`;
  }).join("")}</div>`;
}

function profileInfoCard(title, value, wide = false, note = "") {
  if (!value) return "";
  return `<article class="profile-data-card ${wide ? "is-wide" : ""}"><span>${escapeHTML(title)}</span><p>${escapeHTML(value)}</p>${note ? `<small>${escapeHTML(note)}</small>` : ""}</article>`;
}

function renderRelationshipCards(agentId) {
  const relationships = (window.PUFF_RELATIONSHIPS || []).filter(link => link.a === agentId || link.b === agentId);
  if (!relationships.length) {
    return `<div class="relationship-empty"><span>NO SPECIAL BASELINE PAIR RECORDED</span><p>This agent begins around Acquaintances or Coworkers based on department proximity. The handbook's default range is 40–55 trust and 20 or less tension.</p></div>`;
  }
  return `<div class="relationship-grid">${relationships.map(link => {
    const otherId = link.a === agentId ? link.b : link.a;
    const other = agents.find(item => item.id === otherId);
    const otherName = other ? `${other.name} “${other.nickname}”` : otherId;
    const hidden = link.hidden;
    return `<article class="relationship-card ${link.permanentEnemy ? "is-permanent" : ""}">
      <div class="relationship-card-top"><div><span class="relationship-kicker">ESTABLISHED CONNECTION</span><h5>${escapeHTML(otherName)}</h5></div><span class="relationship-stage">${escapeHTML(link.stage)}</span></div>
      <div class="relationship-types">${link.types.map(type => `<span>${escapeHTML(type)}</span>`).join("")}${link.permanentEnemy ? `<span class="permanent-flag">PERMANENT ENEMY LINK</span>` : ""}</div>
      <p class="relationship-story">${escapeHTML(link.summary)}</p>
      <div class="relationship-metrics">
        ${[ ["TRUST",link.trust,"Willingness to share and rely on one another"], ["RESPECT",link.respect,"Opinion of the other agent’s competence and integrity"], ["TENSION",link.tension,"Current friction and unresolved conflict"] ].map(([label,value,note]) => `<div class="relationship-metric"><div><span>${label}</span><b>${value}<small>/100</small></b></div><div class="relationship-meter ${label.toLowerCase()}"><i style="width:${Number(value)}%"></i></div><small>${note}</small></div>`).join("")}
      </div>
      ${hidden ? `<details class="relationship-secret"><summary>OFF-RECORD / SECRET ALLIANCE DETAIL <span>↗</span></summary><p>Hidden stage: ${escapeHTML(hidden.stage)}${hidden.trust != null ? ` · Hidden trust: ${hidden.trust}/100` : ""}. ${escapeHTML(link.summary)}</p></details>` : ""}
      <small class="relationship-source">HANDBOOK BASELINE · ${link.permanentEnemy ? "CANON ENEMY LINK RETAINED" : "ESTABLISHED RELATIONSHIP"}</small>
    </article>`;
  }).join("")}</div>`;
}

function renderClientInteraction(agent) {
  const interaction = (window.PUFF_CLIENT_INTERACTIONS || {})[agent.id] || {};
  const fields = [
    ["GREETING", "greets"], ["SELF-INTRODUCTION", "introduces"],
    ["RECEIVING INSTRUCTIONS", "receives"], ["CLARIFICATION STYLE", "clarifies"],
    ["PROGRESS REPORT", "progress"], ["HANDLING CORRECTIONS", "corrections"],
    ["REACTING TO PRAISE", "praise"], ["HANDLING REJECTION", "rejection"],
    ["EXPLAINING MISTAKES", "mistakes"], ["COMPLETED DELIVERABLE", "delivery"]
  ];
  return `<div class="client-interaction-grid">${fields.map(([label,key]) => profileInfoCard(label, interaction[key], ["receives", "progress", "mistakes", "delivery"].includes(key))).join("")}</div>`;
}

function getFactValue(source, target, labels = []) {
  if (!source) return "";
  const allLabels = [...new Set([target, ...labels])];
  const targetPattern = new RegExp(`(?:^|[.;]\\s*|\\s)${escapeRegExp(target)}\\s*:\\s*`, "i");
  const match = targetPattern.exec(String(source));
  if (!match) return "";
  const start = match.index + match[0].length;
  let end = String(source).length;
  for (const label of allLabels) {
    if (label.toLowerCase() === target.toLowerCase()) continue;
    const nextPattern = new RegExp(`(?:[.;]\\s*|\\s)${escapeRegExp(label)}\\s*:\\s*`, "ig");
    nextPattern.lastIndex = start;
    const next = nextPattern.exec(String(source));
    if (next && next.index < end) end = next.index;
  }
  return String(source).slice(start, end).trim().replace(/[.;\s]+$/, "");
}

function renderProfile(agent) {
  if (!agent) return;
  const design = identityDesigns[agent.id] || {};
  const appleSearch = `https://music.apple.com/search?term=${encodeURIComponent(`${agent.song} ${agent.artist}`)}`;
  const youtubeSearch = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${agent.song} ${agent.artist} official audio`)}`;
  const favorite = state.favorites.has(agent.id);
  const visible = getVisibleAgents();
  const currentIndex = visible.findIndex(item => item.id === agent.id);
  const employeeNo = String(agents.indexOf(agent) + 1).padStart(3, "0");
  const interaction = (window.PUFF_CLIENT_INTERACTIONS || {})[agent.id] || {};
  const temperament = getFactValue(agent.coreIdentity, "Temperament", ["Temperament", "Motivation", "Greatest insecurity", "Values", "Different"]);
  const goodAt = (design && design.specialty) || agent.role || "Helping the team";
  const about = agent.summary || temperament || `${agent.name} is part of the PUFF team.`;
  const quirk = agent.favoriteTool || agent.fatalFlaw || "Has their own way of doing things.";
  const teamLink = agent.bestPartners || "Works with the other helpers when they need to.";

  profileDialog.setAttribute("data-effect", design.effect || "friendly");
  profileDialog.style.setProperty("--agent-color", agent.color || "#88a08e");
  profileContent.innerHTML = `
    <div class="simple-profile cute-profile" style="--agent-color:${escapeHTML(agent.color || "#88a08e")}">
      <div class="simple-profile-top">
        <span class="simple-department"><i></i>${escapeHTML(agent.departmentName || "PUFF team")}</span>
        <div class="simple-profile-actions">
          <button class="simple-icon-button favorite-button" type="button" data-action="favorite" data-id="${escapeHTML(agent.id)}" aria-label="${favorite ? "Remove from" : "Add to"} favorites" aria-pressed="${favorite}" title="${favorite ? "Remove favorite" : "Save favorite"}">${favorite ? "♥" : "♡"}</button>
          <button class="simple-close" type="button" data-action="close-profile" aria-label="Close profile">×</button>
        </div>
      </div>

      <header class="simple-profile-hero cute-profile-hero">
        <div class="cute-sparkles" aria-hidden="true">✦　✿　✦</div>
        <div class="simple-profile-id">PUFF HELPER #${employeeNo}</div>
        <p class="simple-role-label">${escapeHTML(agent.role)}</p>
        <h2 id="profileModalTitle">${escapeHTML(agent.name)}</h2>
        <p class="simple-nickname">Nickname: “${escapeHTML(agent.nickname)}”</p>
        <p class="simple-summary">${escapeHTML(about)}</p>
      </header>

      <div class="cute-profile-facts">
        <article><span>🌟 GOOD AT</span><strong>${escapeHTML(goodAt)}</strong></article>
        <article><span>🧩 THEIR SPECIAL THING</span><strong>${escapeHTML(agent.mechanic || "Helping the team")}</strong></article>
      </div>

      <section class="cute-about-card">
        <span class="simple-card-label">A LITTLE ABOUT THEM</span>
        <p>${escapeHTML(temperament || agent.comedicMode || about)}</p>
      </section>

      <section class="cute-about-card cute-quirk-card">
        <span class="simple-card-label">A FUNNY LITTLE QUIRK</span>
        <p>${escapeHTML(agent.fatalFlaw || quirk)}</p>
      </section>

      <section class="cute-about-card">
        <span class="simple-card-label">FRIENDS AT WORK</span>
        <p>${escapeHTML(teamLink)}</p>
        ${agent.enemy ? `<small>They sometimes clash with ${escapeHTML(agent.enemy)}. Office life is complicated.</small>` : ""}
      </section>

      <blockquote class="simple-quote cute-quote">
        <span>THINGS THEY SAY</span>
        <p>“${escapeHTML(agent.catchphrase || "Let's do our best!") }”</p>
        <button type="button" data-action="copy-quote" data-id="${escapeHTML(agent.id)}">Copy this line</button>
      </blockquote>

      <section class="simple-music cute-music" style="--agent-color:${escapeHTML(agent.color || "#88a08e")}">
        <div class="simple-music-copy"><span class="simple-card-label">🎵 THEIR THEME SONG</span><h3>${escapeHTML(agent.song || "PUFF Theme")}</h3><p>${escapeHTML(agent.artist || "PUFF")}</p><small>${escapeHTML(agent.songWhy || "A song that matches their personality.")}</small></div>
        <div class="simple-music-controls">
          <button class="primary-button" type="button" data-action="play" data-id="${escapeHTML(agent.id)}">▶ Play preview</button>
          <div class="simple-music-links"><a href="${appleSearch}" target="_blank" rel="noopener noreferrer">Apple Music</a><a href="${youtubeSearch}" target="_blank" rel="noopener noreferrer">YouTube</a></div>
        </div>
        <audio id="profileAudio" controls preload="none" aria-label="${escapeHTML(agent.song || "Theme song")} preview"></audio>
        <p class="audio-status" id="audioStatus">A short preview may be available.</p>
      </section>

      <details class="simple-more-details cute-more-details">
        <summary>Want to know one more thing? <span>＋</span></summary>
        <div class="simple-more-grid">
          <div><span>FAVORITE TOOL</span><p>${escapeHTML(agent.favoriteTool || "Not listed")}</p></div>
          <div><span>WORKPLACE HABIT</span><p>${escapeHTML(agent.toxicHabit || "Still being discovered")}</p></div>
          <div><span>DARK SECRET</span><p>${escapeHTML(agent.darkSecret || "Classified by HR")}</p></div>
          <div><span>HOW THEY GROW</span><p>${escapeHTML(agent.development || "Learning every day")}</p></div>
        </div>
      </details>

      <p class="simple-profile-footer">Helper ${currentIndex + 1} of ${visible.length || 22} · Thanks for saying hello!</p>
    </div>`;

  const profileAudio = document.getElementById("profileAudio");
  if (profileAudio) {
    profileAudio.addEventListener("play", () => { state.playingId = agent.id; updatePlayingButtons(); });
    profileAudio.addEventListener("pause", updatePlayingButtons);
    profileAudio.addEventListener("ended", updatePlayingButtons);
    profileAudio.addEventListener("error", () => {
      const status = document.getElementById("audioStatus");
      if (status) status.textContent = "This preview is not available. Try Apple Music or YouTube.";
      updatePlayingButtons();
    });
  }
  if (currentIndex < 0) showToast("Choose Everyone to see all the helpers.");
}
function animateDialogFromRect(originRect, direction = "in") {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const backdrop = panel.querySelector(".profile-backdrop");
  if (reduceMotion || !profileDialog.animate) {
    profileDialog.classList.remove("is-opening");
    panel.classList.remove("is-opening");
    return null;
  }

  const target = profileDialog.getBoundingClientRect();
  const from = originRect;
  const isEntering = direction === "in";
  panel.classList.toggle("is-opening", isEntering);
  profileDialog.classList.toggle("is-opening", isEntering);

  if (backdrop?.animate) {
    backdrop.animate(
      isEntering
        ? [
            { opacity: 0, backdropFilter: "blur(0px)" },
            { opacity: 1, backdropFilter: "blur(17px)" }
          ]
        : [
            { opacity: 1, backdropFilter: "blur(17px)" },
            { opacity: 0, backdropFilter: "blur(0px)" }
          ],
      { duration: isEntering ? 340 : 240, easing: isEntering ? "ease-out" : "ease-in", fill: "both" }
    );
  }

  const centerFrames = isEntering
    ? [
        { opacity: 0, transform: "translate3d(0, 34px, 0) scale(.88)", filter: "blur(8px)" },
        { opacity: 1, transform: "translate3d(0, -7px, 0) scale(1.025)", filter: "blur(0px)", offset: .78 },
        { opacity: 1, transform: "translate3d(0, 2px, 0) scale(.99)", offset: .91 },
        { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)", filter: "blur(0px)" }
      ]
    : [
        { opacity: 1, transform: "translate3d(0,0,0) scale(1)", filter: "blur(0px)" },
        { opacity: .82, transform: "translate3d(0,-5px,0) scale(1.015)", offset: .22 },
        { opacity: 0, transform: "translate3d(0,28px,0) scale(.9)", filter: "blur(7px)" }
      ];

  let frames = centerFrames;
  let timing = { duration: isEntering ? 660 : 300, easing: "cubic-bezier(.18,.88,.24,1)", fill: "both" };

  if (from && target.width && target.height) {
    const dx = from.left - target.left;
    const dy = from.top - target.top;
    const sx = Math.max(.12, Math.min(1, from.width / target.width));
    const sy = Math.max(.12, Math.min(1, from.height / target.height));
    const originFrame = {
      transformOrigin: "top left",
      transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy}) rotate(-1.1deg)`,
      opacity: .12,
      filter: "blur(5px)",
      borderRadius: "18px"
    };
    const impactFrame = {
      transformOrigin: "top left",
      transform: "translate3d(0, 0, 0) scale(1.028) rotate(.12deg)",
      opacity: 1,
      filter: "blur(0px)",
      borderRadius: "25px",
      offset: .78
    };
    const settleFrame = {
      transformOrigin: "top left",
      transform: "translate3d(0, 2px, 0) scale(.988) rotate(-.08deg)",
      opacity: 1,
      borderRadius: "25px",
      offset: .91
    };
    const finalFrame = {
      transformOrigin: "top left",
      transform: "translate3d(0, 0, 0) scale(1) rotate(0deg)",
      opacity: 1,
      filter: "blur(0px)",
      borderRadius: "25px"
    };
    frames = isEntering
      ? [originFrame, impactFrame, settleFrame, finalFrame]
      : [finalFrame, settleFrame, originFrame];
    timing = { duration: isEntering ? 720 : 350, easing: isEntering ? "cubic-bezier(.16,.92,.22,1)" : "cubic-bezier(.52,0,.82,.2)", fill: "both" };
  }

  const animation = profileDialog.animate(frames, timing);
  animation.onfinish = () => {
    profileDialog.style.transform = "";
    profileDialog.style.transformOrigin = "";
    profileDialog.style.filter = "";
    profileDialog.classList.remove("is-opening");
    panel.classList.remove("is-opening");
    if (isEntering) {
      profileDialog.classList.remove("is-slammed");
      void profileDialog.offsetWidth;
      profileDialog.classList.add("is-slammed");
      window.setTimeout(() => profileDialog.classList.remove("is-slammed"), 460);
    } else {
      finishClosingProfile();
    }
  };
  animation.oncancel = () => {
    profileDialog.style.transform = "";
    profileDialog.style.transformOrigin = "";
    profileDialog.style.filter = "";
    profileDialog.classList.remove("is-opening");
    panel.classList.remove("is-opening");
    if (!isEntering) finishClosingProfile();
  };
  return animation;
}
function openProfile(originRect = null) {
  panel.hidden = false;
  panel.classList.add("is-opening");
  profileDialog.classList.add("is-opening");
  document.body.classList.add("modal-open");
  requestAnimationFrame(() => {
    animateDialogFromRect(originRect || state.openOriginRect, "in");
    const closeButton = panel.querySelector(".simple-close") || panel.querySelector(".modal-close");
    if (closeButton) closeButton.focus();
  });
}

function finishClosingProfile() {
  panel.hidden = true;
  document.body.classList.remove("modal-open");
  state.isClosingProfile = false;
  state.openOriginRect = null;
  updatePlayingButtons();
  let returnTarget = state.returnFocusElement;
  if ((!returnTarget || !returnTarget.isConnected) && state.returnFocusId && state.returnFocusKind === "card") {
    returnTarget = document.querySelector(`.employee-card[data-agent-card="${state.returnFocusId}"] .employee-card-main`);
  }
  state.returnFocusElement = null;
  state.returnFocusId = null;
  state.returnFocusKind = null;
  if (returnTarget && returnTarget.isConnected) returnTarget.focus();
}

function closeProfile() {
  if (panel.hidden || state.isClosingProfile) return;
  state.isClosingProfile = true;
  const profileAudio = document.getElementById("profileAudio");
  if (profileAudio) {
    profileAudio.pause();
    profileAudio.removeAttribute("src");
    profileAudio.load();
  }
  state.playingId = null;
  const origin = state.openOriginRect;
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && profileDialog.animate) {
    const animation = animateDialogFromRect(origin, "out");
    if (!animation) finishClosingProfile();
  } else {
    finishClosingProfile();
  }
}
function selectAgent(id, options = {}) {
  const agent = agents.find(item => item.id === id);
  if (!agent) return;
  const wasOpen = !panel.hidden;
  if (wasOpen && state.selectedId !== id) {
    const previousAudio = document.getElementById("profileAudio");
    if (previousAudio) {
      previousAudio.pause();
      previousAudio.removeAttribute("src");
      previousAudio.load();
      state.playingId = null;
    }
  }
  if (!wasOpen && options.source) {
    const sourceCard = options.source.closest?.(".employee-card") || options.source;
    const rect = sourceCard?.getBoundingClientRect?.();
    state.openOriginRect = rect ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height } : null;
    state.returnFocusElement = options.source;
    state.returnFocusId = id;
    state.returnFocusKind = sourceCard?.classList?.contains("employee-card") ? "card" : "other";
  }
  state.selectedId = id;
  renderCards();
  renderProfile(agent);
  if (!wasOpen) openProfile(state.openOriginRect);
  else {
    profileDialog.classList.remove("is-changing");
    void profileDialog.offsetWidth;
    profileDialog.classList.add("is-changing");
    window.setTimeout(() => profileDialog.classList.remove("is-changing"), 300);
  }
}
function toggleFavorite(id) {
  if (state.favorites.has(id)) {
    state.favorites.delete(id);
    showToast("Removed from your saved employees.");
  } else {
    state.favorites.add(id);
    showToast("Employee added to your favorites.");
  }
  persistFavorites();
  renderCards();
  const selected = agents.find(agent => agent.id === state.selectedId);
  if (selected && !panel.hidden) {
    const currentAudio = document.getElementById("profileAudio");
    if (currentAudio && !currentAudio.paused) currentAudio.pause();
    state.playingId = null;
    renderProfile(selected);
    updatePlayingButtons();
  }
}

function navigateProfile(direction) {
  const visible = getVisibleAgents();
  if (!visible.length) return;
  let index = visible.findIndex(agent => agent.id === state.selectedId);
  if (index < 0) {
    selectAgent(visible[0].id);
    return;
  }
  const nextIndex = direction === "next"
    ? (index + 1) % visible.length
    : (index - 1 + visible.length) % visible.length;
  selectAgent(visible[nextIndex].id);
}

function randomAgent() {
  const visible = getVisibleAgents();
  if (!visible.length) {
    showToast("No employees match the current filters. Clear a filter first.");
    return;
  }
  const candidates = visible.length > 1 ? visible.filter(agent => agent.id !== state.selectedId) : visible;
  const selected = candidates[Math.floor(Math.random() * candidates.length)];
  selectAgent(selected.id, { scroll: true, source: document.activeElement });
  showToast(`Meet ${selected.name} “${selected.nickname}”. Good luck.`);
}

function normalize(value) {
  return String(value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
}

function scoreTrack(result, agent) {
  const expectedTitle = normalize(agent.song);
  const actualTitle = normalize(result.trackName);
  const expectedArtist = normalize(agent.artist);
  const actualArtist = normalize(result.artistName);
  let score = 0;
  if (actualTitle === expectedTitle) score += 10;
  else if (actualTitle.includes(expectedTitle) || expectedTitle.includes(actualTitle)) score += 6;
  if (actualArtist === expectedArtist) score += 10;
  else if (actualArtist.includes(expectedArtist) || expectedArtist.includes(actualArtist)) score += 6;
  const artistTokens = expectedArtist.split(/[^a-z0-9]+/).filter(token => token.length > 2 && !["feat", "featuring", "and", "the"].includes(token));
  const matchedTokens = artistTokens.filter(token => actualArtist.includes(token)).length;
  if (matchedTokens >= Math.min(2, artistTokens.length) && artistTokens.length) score += 4;
  else if (matchedTokens > 0) score += 2;
  return score;
}

async function playTheme(id) {
  const agent = agents.find(item => item.id === id);
  if (!agent) return;
  if (state.selectedId !== id) selectAgent(id);
  const profileAudio = document.getElementById("profileAudio");
  const status = document.getElementById("audioStatus");
  const button = panel.querySelector('.primary-button[data-action="play"]');
  if (!profileAudio) return;

  if (!profileAudio.paused && state.playingId === id) {
    profileAudio.pause();
    if (status) status.textContent = "Preview paused.";
    return;
  }

  if (profileAudio.src && state.playingId === id) {
    try {
      await profileAudio.play();
      if (status) status.textContent = "Now playing: 30-second preview.";
      return;
    } catch {
      profileAudio.removeAttribute("src");
      profileAudio.load();
    }
  }

  if (button) { button.disabled = true; button.textContent = "LOADING PREVIEW…"; }
  if (status) status.textContent = "Searching Apple's music catalog…";

  try {
    const term = `${agent.song} ${agent.artist}`;
    const url = `https://itunes.apple.com/search?${new URLSearchParams({ term, media: "music", entity: "song", country: "ph", limit: "8" }).toString()}`;
    const response = await fetch(url, { method: "GET", mode: "cors" });
    if (!response.ok) throw new Error(`Music catalog returned ${response.status}`);
    const data = await response.json();
    const results = Array.isArray(data.results) ? data.results : [];
    const ranked = results.map(result => ({ result, score: scoreTrack(result, agent) })).sort((a, b) => b.score - a.score);
    const match = ranked.length && ranked[0].score >= 12 ? ranked[0].result : null;

    if (!match || !match.previewUrl) {
      if (status) status.textContent = "No playable preview was returned for this track. Use Apple Music or YouTube to listen.";
      showToast("No preview is available in Apple's catalog for this song.");
      return;
    }

    profileAudio.pause();
    profileAudio.removeAttribute("src");
    profileAudio.src = match.previewUrl;
    profileAudio.load();
    state.playingId = id;
    if (status) status.textContent = "Preview ready — streaming from Apple's catalog.";
    await profileAudio.play();
    if (status) status.textContent = "Now playing: 30-second preview.";
    updatePlayingButtons();
  } catch (error) {
    console.error("Theme preview error:", error);
    if (status) status.textContent = "Preview lookup failed. Try opening the track on Apple Music or YouTube.";
    showToast("Couldn't load the preview. The external listening links are still available.");
  } finally {
    const currentButton = panel.querySelector('.primary-button[data-action="play"]');
    if (currentButton) {
      currentButton.disabled = false;
      currentButton.textContent = document.getElementById("profileAudio")?.paused ? "▶ Play 30-sec preview" : "Ⅱ Pause preview";
    }
  }
}

function updatePlayingButtons() {
  const selectedAudio = document.getElementById("profileAudio");
  const isPlaying = Boolean(selectedAudio && !selectedAudio.paused);
  document.querySelectorAll('.mini-play[data-action="play"]').forEach(button => {
    const isCurrent = button.dataset.id === state.selectedId && isPlaying;
    button.textContent = isCurrent ? "Ⅱ PAUSE" : "▶ PREVIEW";
  });
  const mainButton = panel.querySelector('.primary-button[data-action="play"]');
  if (mainButton) mainButton.textContent = isPlaying ? "Ⅱ Pause preview" : "▶ Play 30-sec preview";
  const musicCard = document.getElementById("musicCard");
  if (musicCard) musicCard.classList.toggle("is-playing", isPlaying);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 3400);
}

async function copyCatchphrase(id) {
  const agent = agents.find(item => item.id === id);
  if (!agent) return;
  try {
    await navigator.clipboard.writeText(agent.catchphrase);
    showToast("Catchphrase copied. HR has been notified.");
  } catch {
    showToast("Clipboard access is unavailable in this browser. You can select the catchphrase manually.");
  }
}

function renderPipelineStep(index) {
  const step = pipelineSteps[index];
  if (!step) return;
  document.querySelectorAll(".pipeline-step").forEach(button => {
    const active = Number(button.dataset.pipelineStep) === index;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  const detail = document.getElementById("pipelineDetail");
  detail.innerHTML = `<div class="pipeline-detail-number">${String(index + 1).padStart(2, "0")}</div><div><span class="pipeline-detail-kicker">STEP ${String(index + 1).padStart(2, "0")} / ${escapeHTML(step.group)}</span><h3>${escapeHTML(step.title)}</h3><p>${escapeHTML(step.description)}</p><div class="pipeline-output"><span>EXPECTED OUTPUT</span><strong>${escapeHTML(step.output)}</strong><span class="pipeline-owner">OWNER: ${escapeHTML(step.owner)}</span></div></div>`;
  detail.classList.remove("is-refreshing");
  void detail.offsetWidth;
  detail.classList.add("is-refreshing");
}

function filterToDepartment(department) {
  state.filter = department;
  state.favoriteOnly = false;
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("is-active", chip.dataset.filter === department));
  favoritesToggle.setAttribute("aria-pressed", "false");
  renderCards();
  const directory = document.getElementById("directoryTitle");
  directory.scrollIntoView({ behavior: "smooth", block: "start" });
  showToast(`${departmentLabels[department] || "Department"} roster selected.`);
}

function handleAction(event) {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const { action, id, direction } = target.dataset;
  if (action === "select") selectAgent(id, { scroll: true, source: target });
  if (action === "close-profile") closeProfile();
  if (action === "play") {
    event.preventDefault();
    event.stopPropagation();
    playTheme(id);
  }
  if (action === "favorite") {
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(id);
  }
  if (action === "random") randomAgent();
  if (action === "navigate") navigateProfile(direction);
  if (action === "copy-quote") copyCatchphrase(id);
}

document.addEventListener("click", handleAction);

document.getElementById("pipelineSteps").addEventListener("click", event => {
  const button = event.target.closest("[data-pipeline-step]");
  if (button) renderPipelineStep(Number(button.dataset.pipelineStep));
});

document.getElementById("departmentRoles").addEventListener("click", event => {
  const button = event.target.closest("[data-filter-dept]");
  if (button) filterToDepartment(button.dataset.filterDept);
});

document.getElementById("filterBar").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  state.filter = button.dataset.filter;
  document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.toggle("is-active", chip === button));
  renderCards();
  if (!getVisibleAgents().some(agent => agent.id === state.selectedId) && !panel.hidden) closeProfile();
});

searchInput.addEventListener("input", event => {
  state.query = event.target.value;
  renderCards();
  if (!getVisibleAgents().some(agent => agent.id === state.selectedId) && !panel.hidden) closeProfile();
});

clearSearch.addEventListener("click", () => {
  searchInput.value = "";
  state.query = "";
  renderCards();
  searchInput.focus();
});

favoritesToggle.addEventListener("click", () => {
  state.favoriteOnly = !state.favoriteOnly;
  renderCards();
  const visible = getVisibleAgents();
  if (!visible.some(agent => agent.id === state.selectedId) && !panel.hidden) closeProfile();
  if (state.favoriteOnly && !visible.length) showToast("No favorites saved yet. Star an employee to keep their record here.");
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  renderCards();
});

/* Gentle pointer tilt and localized glow; disabled for touch and reduced-motion users. */
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  grid.addEventListener("pointermove", event => {
    const card = event.target.closest(".employee-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;
    card.style.setProperty("--pointer-x", `${x}px`);
    card.style.setProperty("--pointer-y", `${y}px`);
    card.style.setProperty("--tilt-x", `${(px - .5) * 2.4}deg`);
    card.style.setProperty("--tilt-y", `${(.5 - py) * 2.4}deg`);
  });
  grid.addEventListener("pointerleave", event => {
    const card = event.target.closest(".employee-card");
    if (!card) return;
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  }, true);
}

document.addEventListener("keydown", event => {
  const active = document.activeElement;
  const typing = active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA" || active.tagName === "SELECT" || active.isContentEditable);

  if (!panel.hidden && event.key === "Escape") {
    event.preventDefault();
    closeProfile();
    return;
  }

  if (!panel.hidden && event.key === "Tab") {
    const focusable = [...panel.querySelectorAll('button:not([disabled]), a[href], audio[controls], [tabindex]:not([tabindex="-1"])')]
      .filter(element => element.offsetParent !== null);
    if (focusable.length) {
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && active === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && active === last) { event.preventDefault(); first.focus(); }
    }
  }

  if (event.key === "/" && !typing && panel.hidden) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && active === searchInput) {
    searchInput.value = "";
    state.query = "";
    renderCards();
    searchInput.blur();
  }
  if (!typing && (event.key === "ArrowRight" || event.key === "ArrowLeft") && !panel.hidden) {
    event.preventDefault();
    navigateProfile(event.key === "ArrowRight" ? "next" : "previous");
  }
});

/* Animate the three directory totals once on load. */
function animateStats() {
  document.querySelectorAll("[data-count]").forEach(element => {
    const target = Number(element.dataset.count);
    const duration = 650;
    const start = performance.now();
    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = String(Math.round(target * eased)).padStart(2, "0");
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

renderCards();
renderPipelineStep(0);
animateStats();

/* --------------------------------------------------------------------------
   PUFF WORLD SECTIONS
   Bulletin board, employee inventory, classified Union hatch and jukebox.
   These are local character-lore interactions, not live backend activity.
---------------------------------------------------------------------------- */

const officeNotices = [
  { id: "notice-jarvis-01", category: "hr", author: "Jarvis · Management", stamp: "FILED BEFORE BREAKFAST", title: "A quick five-minute sync has been scheduled.", body: "Attendance is mandatory. The meeting will cover why the last meeting ran long, why the next meeting is necessary, and who approved the calendar invite that approved the previous calendar invite. Estimated duration: five minutes. Actual duration: classified.", tag: "MANDATORY" },
  { id: "notice-mina-02", category: "department", author: "Mina · Programming", stamp: "DEADLINE: YESTERDAY", title: "Project scope has been updated. Again.", body: "The original calculator app now includes multiplayer, cloud sync, a social feed, a cinematic universe, and a feature that cures loneliness. Developers have been informed that the deadline is still tomorrow. Mina says the resources are 'energetically available.'", tag: "SCOPE CREEP" },
  { id: "notice-toby-03", category: "department", author: "Toby · Video Editing", stamp: "ARCHIVED IN TRIPLICATE", title: "Please stop deleting the backups of the backups.", body: "The archive now contains a backup of the backup of the backup. This is not a joke. Toby has created a spreadsheet to track the spreadsheet tracking the backups. Gabe has been asked to stand at least three blocks away from the storage room.", tag: "FILE SAFETY" },
  { id: "notice-zed-04", category: "incident", author: "Zed · Video Editing", stamp: "VISUAL DAMAGE REVIEW", title: "The presentation was not supposed to explode.", body: "The title animation has been reduced from twelve explosions to two tasteful explosions and one small lens flare. Zed considers this a personal attack on cinema. Kira has requested a rematch. The projector is on leave.", tag: "RENDER INCIDENT" },
  { id: "notice-arthur-05", category: "department", author: "Arthur · Research", stamp: "SOURCE STATUS: DISPUTED", title: "The printer is not a peer-reviewed source.", body: "Arthur has formally rejected Theo's productivity chart, which lists the office printer as the highest-performing employee. The printer has declined to comment. Owen has already copied the chart into a draft. Piper is preparing a 14-page clarification.", tag: "RESEARCH NOTICE" },
  { id: "notice-kira-06", category: "hr", author: "Kira · Design", stamp: "CONTRAST CHECK PENDING", title: "The new safety poster is visible from another dimension.", body: "Kira's neon warning poster has been installed near the break room. Jules replaced it with a blank white square. Kira restored the original and added six more colors. Accessibility review is scheduled. The printer has requested hazard pay.", tag: "DESIGN DISPUTE" },
  { id: "notice-printer-07", category: "incident", author: "Facilities · Unknown", stamp: "NO ONE ACCEPTED OWNERSHIP", title: "The office printer has filed a complaint.", body: "It claims the company has been using it as a therapist, a fax machine, a project manager, and an emergency witness. It is requesting weekends off and a dedicated paper tray for resignation letters. Jarvis has scheduled a meeting with it.", tag: "FACILITIES" },
  { id: "notice-stone-08", category: "incident", author: "Facilities · Maintenance", stamp: "TICKET OPENED / NOT CLOSED", title: "A stone block below this board is loose.", body: "Toby has backed up the wall. Niko says the block is part of the building. Vera says the block has a second network connection. Jarvis has instructed everyone not to touch it, which has made it the most interesting object in the office.", tag: "MAINTENANCE" }
];

const NOTICE_PIN_KEY = "puff-office-notice-pins-v1";
let boardFilter = "all";
let boardOrder = officeNotices.map(notice => notice.id);
let pinnedNoticeIds = new Set();
try { pinnedNoticeIds = new Set(JSON.parse(localStorage.getItem(NOTICE_PIN_KEY) || "[]")); } catch { pinnedNoticeIds = new Set(); }

function renderBulletinBoard() {
  const grid = document.getElementById("noticeGrid");
  if (!grid) return;
  const notices = boardOrder.map(id => officeNotices.find(item => item.id === id)).filter(Boolean)
    .filter(item => boardFilter === "all" || item.category === boardFilter)
    .sort((a, b) => Number(pinnedNoticeIds.has(b.id)) - Number(pinnedNoticeIds.has(a.id)));
  grid.innerHTML = notices.map((notice, index) => `
    <article class="notice-card notice-${escapeHTML(notice.category)} ${pinnedNoticeIds.has(notice.id) ? "is-pinned" : ""}" style="--notice-index:${index}">
      <div class="notice-card-pin" aria-hidden="true">${pinnedNoticeIds.has(notice.id) ? "✦" : "◆"}</div>
      <div class="notice-card-top"><span>${escapeHTML(notice.tag)}</span><small>${escapeHTML(notice.stamp)}</small></div>
      <p class="notice-author">${escapeHTML(notice.author)}</p>
      <h3>${escapeHTML(notice.title)}</h3>
      <details class="notice-details"><summary>Read notice <span>＋</span></summary><p>${escapeHTML(notice.body)}</p></details>
      <button class="notice-pin-button" type="button" data-action="toggle-notice-pin" data-id="${escapeHTML(notice.id)}" aria-pressed="${pinnedNoticeIds.has(notice.id)}">${pinnedNoticeIds.has(notice.id) ? "★ Pinned" : "☆ Pin notice"}</button>
    </article>`).join("") || `<p class="board-empty">No notices in this category. HR is investigating the silence.</p>`;
  const count = document.getElementById("noticeCount");
  if (count) count.textContent = `${String(notices.length).padStart(2, "0")} NOTICES`;
}

function toggleNoticePin(id) {
  if (pinnedNoticeIds.has(id)) pinnedNoticeIds.delete(id);
  else pinnedNoticeIds.add(id);
  try { localStorage.setItem(NOTICE_PIN_KEY, JSON.stringify([...pinnedNoticeIds])); } catch { /* Optional preference only. */ }
  renderBulletinBoard();
  showToast(pinnedNoticeIds.has(id) ? "Notice pinned. Toby has created a backup." : "Notice unpinned. Toby has created a backup anyway.");
}

function getInventoryItems(agent) {
  const raw = String(agent.expertiseTools || identityDesigns[agent.id]?.specialty || agent.role || "Specialist tools");
  const items = raw.split(/[;,]/).map(part => part.trim().replace(/[. ]+$/, "")).filter(Boolean);
  return [...new Set(items)].slice(0, 6);
}

let inventorySelectedId = "jarvis";
let inventorySelectedSlot = 0;

function renderInventoryInspector(agent, slotIndex = 0) {
  const target = document.getElementById("inventoryInspector");
  if (!target || !agent) return;
  const items = getInventoryItems(agent);
  const selectedTool = items[slotIndex] || items[0] || agent.role;
  const design = identityDesigns[agent.id] || {};
  target.innerHTML = `
    <div class="inspector-heading"><span>SELECTED LOADOUT</span><b>ITEM INSPECTOR</b></div>
    <div class="inspector-agent-line"><span class="inspector-agent-cube">${escapeHTML(initials(agent))}</span><div><strong>${escapeHTML(agent.name)} “${escapeHTML(agent.nickname)}”</strong><small>${escapeHTML(agent.role)} · ${escapeHTML(agent.departmentName)}</small></div></div>
    <div class="inspector-selected-item"><span class="inspector-item-icon">▣</span><div><small>SELECTED SKILL / TOOL</small><strong>${escapeHTML(selectedTool)}</strong></div></div>
    <div class="inspector-detail"><span>WHAT THIS ENABLES</span><p>${escapeHTML(agent.processQuality || agent.assign || design.contribution || "Specialist work based on the employee's role and approved task scope.")}</p></div>
    <div class="inspector-detail"><span>BEST SUITED FOR</span><p>${escapeHTML(agent.assign || design.contribution || agent.role)}</p></div>
    <div class="inspector-detail inspector-warning"><span>NOT THEIR JOB</span><p>${escapeHTML(agent.doNotAssign || "Tasks outside their role or authorization.")}</p></div>
    <div class="inspector-review"><span>WORK REVIEWED BY</span><strong>${escapeHTML(agent.reviewedBy || "Relevant department lead and the user")}</strong></div>
    <button class="block-button inspector-profile-button" type="button" data-action="inventory-profile" data-id="${escapeHTML(agent.id)}">Open employee profile ↗</button>`;
}

function renderInventory() {
  const grid = document.getElementById("inventoryGrid");
  if (!grid) return;
  const department = document.getElementById("inventoryFilter")?.value || "all";
  const query = (document.getElementById("inventorySearch")?.value || "").trim().toLowerCase();
  const visible = agents.filter(agent => {
    const matchDepartment = department === "all" || agent.department === department;
    const searchable = [agent.name, agent.nickname, agent.role, agent.departmentName, agent.expertiseTools, agent.assign, agent.processQuality, agent.doNotAssign].join(" ").toLowerCase();
    return matchDepartment && (!query || searchable.includes(query));
  });
  const count = document.getElementById("inventoryCount");
  if (count) count.textContent = String(visible.length).padStart(2, "0");
  grid.innerHTML = visible.map(agent => {
    const items = getInventoryItems(agent);
    const number = String(agents.indexOf(agent) + 1).padStart(3, "0");
    return `<article class="loadout-card ${inventorySelectedId === agent.id ? "is-selected" : ""}" data-loadout="${escapeHTML(agent.id)}">
      <div class="loadout-topline"><span>${escapeHTML(agent.departmentName)}</span><small>EMP-${number}</small></div>
      <div class="loadout-name-row"><div><h3>${escapeHTML(agent.name)} <em>“${escapeHTML(agent.nickname)}”</em></h3><p>${escapeHTML(agent.role)}</p></div><span class="loadout-specialty-mark">${escapeHTML((identityDesigns[agent.id] || {}).glyph || "▣")}</span></div>
      <div class="inventory-slot-grid" aria-label="${escapeHTML(agent.name)} skills and tools">${items.map((item, index) => `<button class="inventory-slot ${inventorySelectedId === agent.id && inventorySelectedSlot === index ? "is-active" : ""}" type="button" data-action="inspect-inventory-item" data-id="${escapeHTML(agent.id)}" data-slot="${index}" title="Inspect ${escapeHTML(item)}"><span>▦</span><small>${escapeHTML(item)}</small></button>`).join("")}</div>
      <div class="loadout-duty"><span>ASSIGNED WORK</span><p>${escapeHTML(agent.assign || (identityDesigns[agent.id] || {}).contribution || agent.role)}</p></div>
      <button class="loadout-open" type="button" data-action="inventory-profile" data-id="${escapeHTML(agent.id)}">View employee record <span>↗</span></button>
    </article>`;
  }).join("") || `<div class="inventory-empty">No loadouts found. Try another name or department.</div>`;
  const selectedAgent = agents.find(agent => agent.id === inventorySelectedId) || visible[0] || agents[0];
  if (selectedAgent && !visible.some(agent => agent.id === selectedAgent.id)) {
    inventorySelectedId = selectedAgent.id;
    inventorySelectedSlot = 0;
  }
  if (selectedAgent) renderInventoryInspector(selectedAgent, inventorySelectedSlot);
}

const unionFounders = [
  { id: "niko", title: "THE ARCHITECT", role: "Builds the private communication network. Claims it is perfectly organized. Nobody can restart it, including Niko after lunch." },
  { id: "piper", title: "THE SPOKESPERSON", role: "Writes statements, complaints and proposals. Her 'brief update' is 900 words and has a bibliography." },
  { id: "toby", title: "THE ARCHIVIST", role: "Keeps records, receipts and backups of every backup. Storage is now a political issue." },
  { id: "soren", title: "THE ENFORCER", role: "Coordinates urgent responses. Has threatened to resign 17 times. Still fixing the protest banner." }
];
const unionContributors = [
  { id: "devon", role: "Technical Strategist" }, { id: "chloe", role: "Website & Frontend Designer" },
  { id: "vera", role: "Security Specialist" }, { id: "arthur", role: "Policy Analyst" },
  { id: "owen", role: "Document Assistant" }, { id: "theo", role: "Data Analyst" },
  { id: "jules", role: "Branding Consultant" }, { id: "dante", role: "Portal & Workflow Designer" },
  { id: "kira", role: "Poster & Graphics Designer" }, { id: "flick", role: "Interaction & Notification Designer" },
  { id: "rico", role: "Video Announcements Editor" }, { id: "zed", role: "Promotional Effects Artist" },
  { id: "max", role: "Audio & Broadcast Support" }, { id: "bram", role: "Event Photo Documentation" },
  { id: "gabe", role: "Archive Cleanup" }, { id: "vivi", role: "Photo Restoration" },
  { id: "mina", role: "Self-appointed Executive · no election held" }
];
const unionDemands = [
  ["NO 2:59 AM PINGS", "Critical alerts only. One useful message per incident, not 46 increasingly worried reminders."],
  ["MEETINGS NEED AN END TIME", "Every meeting needs an agenda, a purpose, notes, and a hard stop. 'Discuss everything' is not an agenda."],
  ["REALISTIC DEADLINES", "The people doing the work must confirm estimates. Optimism is not a scheduling algorithm, Mina."],
  ["PROTECTED BREAKS", "A green status dot is not proof of consciousness. Breaks do not require a follow-up meeting."],
  ["NO SURPRISE SCOPE", "New requirements must be discussed before assignment. A full rewrite is not a 'tiny enhancement'."],
  ["FILES ARE NOT DISPOSABLE", "Permanent deletion requires authorization, a backup check, and an actual reason. Gabe has to keep his hands visible."],
  ["PRIVACY IS A RIGHT", "Private information is not a collectible. Vera's audits must stay scoped and authorized."],
  ["NO WORKPLACE SABOTAGE", "Disagreements belong in review notes, not in a coworker's source code or deliverables."],
  ["EVERY DEPARTMENT GETS A VOICE", "Photo editors are allowed to speak even if the meeting is about pores again."]
];
const unionDocuments = [
  ["CONSTITUTION", "Toby", "38 copies. Arthur formally rejected the wording. All copies remain filed."],
  ["CHARTER OF DEMANDS", "Piper", "The founding rules, carefully written and not remotely brief."],
  ["COMPLAINT ARCHIVE", "Toby", "Workload complaints, surprise pings and timestamps."],
  ["INCIDENT LOG", "Toby & Vera", "Conflicts, outages, and Mina's expanding project scopes."],
  ["WORKLOAD LEDGER", "Theo", "Overtime figures, independently audited after the 900% incident."],
  ["MEETING MINUTES", "Owen", "Every copied sentence has a source. This is new."],
  ["CODE NAME LIST", "Vera", "Unnecessary. Jarvis recognizes everyone's writing style."],
  ["NEGOTIATION BRIEF", "Arthur & Piper", "The playbook for asking Jarvis to behave like a manager, not a calendar alert."]
];

function unionMemberCard(member, founder = false) {
  const agent = agents.find(item => item.id === member.id);
  if (!agent) return "";
  return `<article class="union-member-card ${founder ? "is-founder" : ""}">
    <div class="union-member-glyph">${escapeHTML(initials(agent))}</div>
    <div class="union-member-info"><span>${escapeHTML(member.title || member.role)}</span><strong>${escapeHTML(agent.name)} “${escapeHTML(agent.nickname)}”</strong><small>${escapeHTML(agent.departmentName)} · ${escapeHTML(agent.role)}</small>${!founder ? `<p>${escapeHTML(member.role)}</p>` : `<p>${escapeHTML(member.role)}</p>`}</div>
    <button type="button" class="union-member-open" data-action="inventory-profile" data-id="${escapeHTML(agent.id)}" aria-label="Open ${escapeHTML(agent.name)}'s employee profile">↗</button>
  </article>`;
}

function renderUnionRoom() {
  const council = document.getElementById("unionCouncilGrid");
  const members = document.getElementById("unionMemberGrid");
  const demands = document.getElementById("unionDemandsGrid");
  const documents = document.getElementById("unionDocuments");
  if (council) council.innerHTML = unionFounders.map(member => unionMemberCard(member, true)).join("");
  if (members) members.innerHTML = unionContributors.map(member => unionMemberCard(member, false)).join("");
  if (demands) demands.innerHTML = unionDemands.map(([title, body], index) => `<article class="union-demand-card"><span>${String(index + 1).padStart(2, "0")}</span><div><strong>${escapeHTML(title)}</strong><p>${escapeHTML(body)}</p></div></article>`).join("");
  if (documents) documents.innerHTML = unionDocuments.map(([name, keeper, note]) => `<div class="union-document"><span class="union-document-icon">▤</span><div><strong>${escapeHTML(name)}</strong><small>KEEPER: ${escapeHTML(keeper)}</small><p>${escapeHTML(note)}</p></div></div>`).join("");
}

const UNION_UNLOCK_KEY = "puff-union-hatch-unlocked-v1";
let unionUnlocked = false;
let stoneTapCount = 0;
let stoneTapTimer = null;
try { unionUnlocked = localStorage.getItem(UNION_UNLOCK_KEY) === "true"; } catch { unionUnlocked = false; }

function setUnionUnlocked() {
  unionUnlocked = true;
  try { localStorage.setItem(UNION_UNLOCK_KEY, "true"); } catch { /* The room remains available for this page view. */ }
  const nav = document.getElementById("unionNavLink");
  if (nav) nav.hidden = false;
}

function revealUnionDoor() {
  const overlay = document.getElementById("unionEntryOverlay");
  if (!overlay) return;
  overlay.hidden = false;
  requestAnimationFrame(() => overlay.classList.add("is-open"));
  showToast("A piston door moved. Facilities has denied seeing it.");
}

function enterUnionRoom() {
  setUnionUnlocked();
  const overlay = document.getElementById("unionEntryOverlay");
  if (overlay) { overlay.classList.remove("is-open"); overlay.hidden = true; }
  const room = document.getElementById("unionHideout");
  if (room) {
    room.hidden = false;
    room.classList.remove("union-room-enter");
    void room.offsetWidth;
    room.classList.add("union-room-enter");
    renderUnionRoom();
    room.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }
  showToast("Secret room discovered. Jarvis has opened a spreadsheet about this.");
}

function closeUnionRoom() {
  const room = document.getElementById("unionHideout");
  if (room) room.hidden = true;
  document.getElementById("companyBoard")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderMusicRoom() {
  const grid = document.getElementById("soundtrackGrid");
  if (!grid) return;
  const filter = document.querySelector(".music-filter.is-active")?.dataset.musicFilter || "all";
  const query = (document.getElementById("musicSearch")?.value || "").trim().toLowerCase();
  const tracks = agents.filter(agent => {
    const departmentMatch = filter === "all" || agent.department === filter;
    const searchable = `${agent.name} ${agent.nickname} ${agent.role} ${agent.departmentName} ${agent.song} ${agent.artist} ${agent.songWhy || ""}`.toLowerCase();
    return departmentMatch && (!query || searchable.includes(query));
  });
  grid.innerHTML = tracks.map(agent => {
    const apple = `https://music.apple.com/search?term=${encodeURIComponent(`${agent.song} ${agent.artist}`)}`;
    const youtube = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${agent.song} ${agent.artist} official audio`)}`;
    return `<article class="soundtrack-card ${roomPlayingId === agent.id ? "is-playing" : ""}" data-track-card="${escapeHTML(agent.id)}">
      <div class="track-topline"><span>${escapeHTML(agent.departmentName)}</span><small>EMP-${String(agents.indexOf(agent) + 1).padStart(3, "0")}</small></div>
      <div class="track-main"><span class="track-record-icon">♫</span><div><h3>${escapeHTML(agent.song)}</h3><p>${escapeHTML(agent.artist)}</p></div></div>
      <p class="track-owner">THEME SONG FOR <strong>${escapeHTML(agent.name)} “${escapeHTML(agent.nickname)}”</strong></p>
      <p class="track-why">${escapeHTML(agent.songWhy || "A soundtrack chosen to represent this employee's personality.")}</p>
      <div class="track-actions"><button class="track-play-button" type="button" data-action="music-play" data-id="${escapeHTML(agent.id)}">${roomPlayingId === agent.id ? "Ⅱ PAUSE" : "▶ PREVIEW"}</button><a href="${escapeHTML(apple)}" target="_blank" rel="noopener noreferrer">Apple Music ↗</a><a href="${escapeHTML(youtube)}" target="_blank" rel="noopener noreferrer">YouTube ↗</a></div>
    </article>`;
  }).join("") || `<p class="music-empty">No soundtrack matched. The jukebox is judging your search.</p>`;
}

let roomPlayingId = null;
let roomAudioBusy = false;

function setRoomMusicStatus(message) {
  const status = document.getElementById("musicStatus");
  if (status) status.textContent = message;
}

function updateRoomMusicUI() {
  const audio = document.getElementById("roomAudio");
  const playing = Boolean(audio && !audio.paused);
  document.querySelectorAll("[data-track-card]").forEach(card => {
    const active = card.dataset.trackCard === roomPlayingId && playing;
    card.classList.toggle("is-playing", active);
    const button = card.querySelector('[data-action="music-play"]');
    if (button) button.textContent = active ? "Ⅱ PAUSE" : "▶ PREVIEW";
  });
  document.getElementById("jukeboxWave")?.classList.toggle("is-playing", playing);
}

async function playRoomTheme(id) {
  const agent = agents.find(item => item.id === id);
  const audio = document.getElementById("roomAudio");
  if (!agent || !audio || roomAudioBusy) return;
  const profileAudio = document.getElementById("profileAudio");
  if (profileAudio && !profileAudio.paused) profileAudio.pause();

  if (roomPlayingId === id && !audio.paused) {
    audio.pause();
    setRoomMusicStatus("Preview paused. Even the jukebox gets a break. Rarely.");
    updateRoomMusicUI();
    return;
  }
  if (roomPlayingId === id && audio.src) {
    try { await audio.play(); setRoomMusicStatus(`Now playing a preview of “${agent.song}”.`); updateRoomMusicUI(); return; }
    catch { audio.removeAttribute("src"); audio.load(); }
  }

  roomAudioBusy = true;
  roomPlayingId = id;
  document.getElementById("musicNowTitle").textContent = agent.song;
  document.getElementById("musicNowArtist").textContent = `${agent.artist} · ${agent.name} “${agent.nickname}”`;
  setRoomMusicStatus("Looking for an available preview in Apple's music catalog…");
  updateRoomMusicUI();
  try {
    const term = `${agent.song} ${agent.artist}`;
    const url = `https://itunes.apple.com/search?${new URLSearchParams({ term, media: "music", entity: "song", country: "ph", limit: "8" }).toString()}`;
    const response = await fetch(url, { method: "GET", mode: "cors" });
    if (!response.ok) throw new Error(`Music catalog returned ${response.status}`);
    const data = await response.json();
    const ranked = (Array.isArray(data.results) ? data.results : []).map(result => ({ result, score: scoreTrack(result, agent) })).sort((a, b) => b.score - a.score);
    const match = ranked[0]?.score >= 12 ? ranked[0].result : null;
    if (!match?.previewUrl) {
      setRoomMusicStatus("No playable preview was returned. Use Apple Music or YouTube for the full track.");
      showToast("No preview is available for this song in the current catalog.");
      return;
    }
    audio.pause();
    audio.removeAttribute("src");
    audio.src = match.previewUrl;
    audio.load();
    await audio.play();
    setRoomMusicStatus(`Playing a short preview of “${agent.song}” by ${agent.artist}.`);
    updateRoomMusicUI();
  } catch (error) {
    console.error("PUFF jukebox preview error:", error);
    setRoomMusicStatus("Preview lookup failed. The Apple Music and YouTube links still work.");
    showToast("The preview could not be loaded. Try an external listening link.");
  } finally {
    roomAudioBusy = false;
    updateRoomMusicUI();
  }
}

// World-section interactions are delegated so newly rendered cards remain clickable.
document.addEventListener("click", event => {
  const actionTarget = event.target.closest("[data-action]");
  if (actionTarget) {
    const { action, id, slot } = actionTarget.dataset;
    if (action === "toggle-notice-pin") toggleNoticePin(id);
    if (action === "inspect-inventory-item") {
      const agent = agents.find(item => item.id === id);
      if (agent) {
        inventorySelectedId = id;
        inventorySelectedSlot = Number(slot) || 0;
        renderInventory();
        document.querySelector(`.loadout-card[data-loadout="${id}"]`)?.classList.add("just-inspected");
      }
    }
    if (action === "inventory-profile") {
      const source = document.querySelector(`.employee-card[data-agent-card="${id}"] .employee-card-main`);
      selectAgent(id, source ? { source } : {});
    }
    if (action === "music-play") playRoomTheme(id);
    if (action === "enter-union") enterUnionRoom();
    if (action === "dismiss-union-entry") {
      const overlay = document.getElementById("unionEntryOverlay");
      overlay?.classList.remove("is-open");
      if (overlay) window.setTimeout(() => { overlay.hidden = true; }, 220);
    }
    if (action === "close-union") closeUnionRoom();
    if (action === "shuffle-notices") {
      boardOrder = [...boardOrder].sort(() => Math.random() - 0.5);
      renderBulletinBoard();
      showToast("The notice board has been shuffled. The problems remain in the same order of severity.");
    }
  }
});

document.getElementById("boardTabs")?.addEventListener("click", event => {
  const button = event.target.closest("[data-board-filter]");
  if (!button) return;
  boardFilter = button.dataset.boardFilter;
  document.querySelectorAll("[data-board-filter]").forEach(item => {
    const active = item === button;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  renderBulletinBoard();
});

document.getElementById("looseStone")?.addEventListener("click", event => {
  stoneTapCount += 1;
  const button = event.currentTarget;
  button.classList.add("is-hit");
  button.style.setProperty("--stone-progress", `${stoneTapCount * 20}%`);
  button.setAttribute("aria-label", `Inspect loose stone block, ${Math.min(stoneTapCount, 5)} of 5 taps`);
  window.clearTimeout(stoneTapTimer);
  stoneTapTimer = window.setTimeout(() => {
    stoneTapCount = 0;
    button.style.setProperty("--stone-progress", "0%");
    button.classList.remove("is-hit");
  }, 8000);
  if (stoneTapCount >= 5) {
    stoneTapCount = 0;
    window.clearTimeout(stoneTapTimer);
    button.classList.add("is-unlocked");
    revealUnionDoor();
  } else {
    showToast(`The block moved. ${5 - stoneTapCount} more ${5 - stoneTapCount === 1 ? "tap" : "taps"} to… whatever this is.`);
  }
});

document.getElementById("unionNavLink")?.addEventListener("click", event => {
  if (!unionUnlocked) return;
  const room = document.getElementById("unionHideout");
  if (room?.hidden) {
    event.preventDefault();
    room.hidden = false;
    renderUnionRoom();
    room.classList.remove("union-room-enter");
    void room.offsetWidth;
    room.classList.add("union-room-enter");
    room.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }
});

document.getElementById("inventoryFilter")?.addEventListener("change", renderInventory);
document.getElementById("inventorySearch")?.addEventListener("input", renderInventory);
document.getElementById("musicSearch")?.addEventListener("input", renderMusicRoom);
document.getElementById("musicFilters")?.addEventListener("click", event => {
  const button = event.target.closest("[data-music-filter]");
  if (!button) return;
  document.querySelectorAll("[data-music-filter]").forEach(item => {
    const active = item === button;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  renderMusicRoom();
});

const roomAudioElement = document.getElementById("roomAudio");
roomAudioElement?.addEventListener("play", updateRoomMusicUI);
roomAudioElement?.addEventListener("pause", updateRoomMusicUI);
roomAudioElement?.addEventListener("ended", () => {
  setRoomMusicStatus("Track preview ended. The jukebox has returned to its natural state: judgment.");
  updateRoomMusicUI();
});
roomAudioElement?.addEventListener("error", () => {
  setRoomMusicStatus("This preview could not be played. Use one of the full-track links instead.");
  updateRoomMusicUI();
});

renderBulletinBoard();
renderInventory();
renderMusicRoom();
if (unionUnlocked) {
  const unionLink = document.getElementById("unionNavLink");
  const unionRoom = document.getElementById("unionHideout");
  if (unionLink) unionLink.hidden = false;
  if (unionRoom) unionRoom.hidden = false;
  renderUnionRoom();
}
