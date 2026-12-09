'use strict';

(() => {
  const app = document.getElementById('explorer');
  const content = document.getElementById('app-content');
  const nav = document.getElementById('project-navigation');
  const status = document.getElementById('explorer-status');
  const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const tile = (title, kind, description, notes) => ({ title, kind, description, notes });
  const projects = {
    car: {
      name: 'Car Search', folder: 'Personal', icon: 'car', color: 'sage', subtitle: 'A clear view of the next family car.',
      instruction: 'Keep the comparison practical. Prioritize family space, long-drive comfort, and total running costs.',
      connections: ['Web research', 'Saved listings'], files: ['Our priorities.md', 'Comparison.csv'],
      cards: [tile('The shortlist', 'cars', 'Three possibilities, compared in one place.', ['Cedar Hatch: compact and economical.', 'Vista Wagon: extra space for the family.', 'Atlas Compact: a smaller alternative.']), tile('What matters to us', 'priorities', 'Keep the decision grounded in our priorities.', ['Room for two car seats', 'Comfortable on longer drives', 'Budget: $32,000', 'Compare ownership costs']), tile('Questions for a test drive', 'checklist', 'The details we want to check in person.', ['Try the car seats', 'Check luggage space', 'Compare visibility and cabin noise'])],
      chats: ['Narrowing the shortlist', 'Running costs', 'Questions for the dealer'], question: 'Put our three options side by side.', answer: 'The comparison is part of this project. Cedar favors running costs, Vista has more room, and Atlas is the smaller alternative. Our original priorities are saved beside it.'
    },
    party: {
      name: 'Party Planning', folder: 'Personal', icon: 'spark', color: 'rose', subtitle: 'A summer evening, all the details together.',
      instruction: 'Keep the party relaxed, outdoors, and easy for guests. Use the garden-party theme throughout.',
      connections: ['Calendar', 'Guest list'], files: ['Menu ideas.md', 'Invitation draft.pdf'],
      cards: [tile('An evening in the garden', 'party', 'A little color, good food, and room to gather.', ['Saturday · 5:00–9:00 PM', '24 guests · backyard', 'Sage, peach, and a touch of marigold']), tile('The plan for the evening', 'timeline', 'Everything in the order it happens.', ['5:00 · Drinks in the garden', '6:00 · Dinner together', '7:30 · Cake and lawn games', '9:00 · Goodbyes']), tile('Menu & shopping', 'checklist', 'A simple menu we can prepare ahead.', ['Flatbreads and summer salads', 'Fruit, cake, and lemonade', 'Check guest preferences'])],
      chats: ['Theme & invitations', 'The menu', 'Rain plan'], question: 'Can the invitation and menu feel like the same event?', answer: 'Both now use the garden theme. The invitation, menu, and evening plan are separate pages in this project, so each has room to develop without losing the bigger picture.'
    },
    trip: {
      name: 'Family Trip', folder: 'Personal', icon: 'map', color: 'blue', subtitle: 'A few days by the coast, without the tab collection.',
      instruction: 'Keep driving days short and leave room for exploring. Group plans by day and keep booking details together.',
      connections: ['Maps', 'Calendar', 'Saved files in voice', 'Reservations'], files: ['Trip notes.md', 'Packing list.md'],
      cards: [tile('Our coastal route', 'map', 'The route, the stops, and a little room to wander.', ['Day 1 · Start in Portland', 'Days 2–3 · Cannon Beach', 'Days 4–5 · Newport']), tile('Five days, loosely planned', 'itinerary', 'A plan with breathing room.', ['Arrive & settle in', 'A morning at the beach', 'Explore the coast', 'A lighthouse and a long lunch']), tile('The practical bits', 'checklist', 'Useful details stay with the plan.', ['Lodging shortlist', 'Travel documents', 'Packing for changeable weather'])],
      chats: ['Where to stay', 'Things to do', 'Keeping the drive easy'], question: 'Show the route alongside the daily plan.', answer: 'The route and itinerary are now together on the overview. Open a day to see its notes, and use this conversation for changes to the same trip.'
    },
    fitness: {
      name: 'Health & Fitness', folder: 'Personal', icon: 'heart', color: 'coral', subtitle: 'A personal picture of routines and progress.',
      instruction: 'Focus on sustainable routines. Keep activity, goals, and personal notes within this project.',
      connections: ['Activity', 'Calendar'], files: ['Weekly goals.md', 'Favorite recipes.md'],
      cards: [tile('A week in motion', 'activity', 'A visual view of a fictional week’s activity.', ['Walking · 3 sessions', 'Strength · 2 sessions', 'A quieter weekend']), tile('Small, steady goals', 'goals', 'The routines I want to keep.', ['Walk during lunch', 'Make time for two strength sessions', 'Keep a consistent bedtime']), tile('Meal ideas', 'note', 'A place for recipes and weekly planning.', ['Quick lunches', 'Meals that reheat well', 'A shared grocery list'])],
      chats: ['Making a routine', 'Reviewing the week', 'Meal planning'], question: 'Can I see my activity and goals together?', answer: 'Your activity view and weekly goals share this project. Personal notes stay within its chosen memory scope. These are fictional examples, not health records or recommendations.'
    },
    budget: {
      name: 'Home Budget', folder: 'Personal', icon: 'chart', color: 'amber', subtitle: 'The numbers, the picture, and the conversation.',
      instruction: 'Make the budget easy to read. Show assumptions and keep questions next to the relevant numbers.',
      connections: ['Spreadsheets'], files: ['Sample budget.xlsx', 'Monthly notes.md'],
      cards: [tile('The month at a glance', 'budget', 'An illustrative budget with a visible breakdown.', ['Income · $5,200', 'Planned spending · $4,350', 'Remaining · $850']), tile('What changed?', 'insight', 'Notes explain the numbers.', ['A one-time home repair', 'A lower travel budget this month', 'Savings plan unchanged']), tile('Upcoming expenses', 'checklist', 'Keep the known costs in view.', ['Home maintenance', 'Annual memberships', 'Family trip fund'])],
      chats: ['Understanding this month', 'Trying a different scenario', 'Planning ahead'], question: 'Show me the budget as a picture, with the assumptions nearby.', answer: 'The chart, worksheet, and monthly notes are in one project. Open the chart to inspect its breakdown, or return to this conversation to discuss a different scenario. All amounts here are invented.'
    },
    learning: {
      name: 'Learning Lab', folder: 'Unfiled', icon: 'book', color: 'violet', subtitle: 'Questions become a connected body of understanding.',
      instruction: 'Explain ideas plainly, use examples, and connect new notes to the questions that led to them.',
      connections: ['Web research', 'Documents'], files: ['Reading notes.md', 'Practice questions.md'],
      cards: [tile('Learning how learning works', 'mindmap', 'An idea map you can come back to.', ['Practice: retrieve the idea from memory.', 'Feedback: check and adjust.', 'Spacing: return to it over time.']), tile('The reading shelf', 'reading', 'Sources and notes live together.', ['An introduction to memory', 'Notes from the lecture', 'Questions to explore next']), tile('Try explaining it', 'note', 'A small exercise for the next session.', ['Describe the idea in your own words', 'Find an everyday example', 'Write down what is still unclear'])],
      chats: ['Explain the basics', 'Connect the ideas', 'Review my understanding'], question: 'Help me organize the ideas from our discussion.', answer: 'The idea map connects the main themes. Each note can have its own conversation while the project keeps the reading context and your learning preferences together.'
    },
    schedule: {
      name: 'Schedule Matrix', folder: 'Work', icon: 'grid', color: 'blue', subtitle: 'A working app, its files, and the conversations behind it.', local: true,
      instruction: 'Keep the schedule clear and compact. Preserve the current project decisions when discussing changes.',
      connections: ['Working folder', 'App preview', 'Cloud workspace'], files: ['app.js', 'styles.css', 'sample-schedule.json'],
      cards: [tile('This week’s schedule', 'schedule', 'An illustrative preview of the app we’re building.', ['Maya · Install and site visit', 'Noah · Service and training', 'Inez · Site visit and install']), tile('Design notes', 'note', 'The decisions beside the working preview.', ['Make assignments easy to scan', 'Keep dates and people visible', 'Use color consistently']), tile('Working files', 'files', 'File access comes from the attached folder.', ['app.js', 'styles.css', 'sample-schedule.json'])],
      chats: ['The layout', 'Multiple assignments', 'Review the latest change'], question: 'Keep the app preview and design conversation together.', answer: 'The preview is on the project dashboard and the working folder is attached. You can inspect the files, discuss the layout, and return to the preview through the same interface.'
    },
    migration: {
      name: 'System Migration', folder: 'Work', icon: 'layers', color: 'slate', subtitle: 'The plan, the inventory, and the runbook in one place.', local: true,
      instruction: 'Keep dependencies and validation steps explicit. Treat this as planning until a change is authorized.',
      connections: ['Working folder', 'Documents'], files: ['inventory.csv', 'migration-plan.md', 'validation-checklist.md'],
      cards: [tile('From here to there', 'migration', 'A shared visual map of the transition.', ['Inventory the current environment', 'Pilot with a small group', 'Move in planned stages', 'Verify and document']), tile('The runbook', 'document', 'The steps behind each phase.', ['Prerequisites and dependencies', 'Change steps and owners', 'Validation and rollback notes']), tile('Inventory', 'inventory', 'A small fictional environment.', ['12 applications', '3 teams', '4 integrations'])],
      chats: ['Scope & dependencies', 'Pilot plan', 'Validation checklist'], question: 'Put the plan and the inventory in the same project.', answer: 'The phase map, runbook, and inventory are separate views of the same work. The attached folder supplies file access without requiring a different app or conversation mode.'
    },
    review: {
      name: 'Quarterly Review', folder: 'Work', icon: 'document', color: 'sage', subtitle: 'Analysis that turns into a useful presentation.',
      instruction: 'Lead with the finding. Keep charts, source tables, and the narrative consistent.',
      connections: ['Spreadsheets', 'Documents'], files: ['Sample results.xlsx', 'Review outline.docx', 'Presentation draft.pptx'],
      cards: [tile('The quarter in perspective', 'report', 'An illustrative report, ready to discuss.', ['An illustrative rising index', 'The assumptions beside the chart', 'Questions for the next review']), tile('Presentation outline', 'document', 'One story, supported by the analysis.', ['What changed', 'What we learned', 'Where we go next']), tile('Source workbook', 'table', 'The numbers behind the chart.', ['January · 52', 'February · 67', 'March · 86'])],
      chats: ['Understanding the results', 'Shape the narrative', 'Review the slides'], question: 'Make the chart and the report tell the same story.', answer: 'The workbook, chart, and presentation are part of this project. The report points back to the source data, and the discussion stays alongside the draft.'
    },
    website: {
      name: 'New Website', folder: 'Side hustle', icon: 'window', color: 'amber', subtitle: 'From an idea to something you can see.', local: true,
      instruction: 'Use a warm, simple visual style. Make the site easy to browse on a phone.',
      connections: ['Working folder', 'App preview', 'Pull-request review'], files: ['index.html', 'styles.css', 'brand-assets/'],
      cards: [tile('Morrow — site preview', 'website', 'A fictional shop for everyday objects.', ['A quiet, visual homepage', 'A small collection of useful objects', 'Warm colors and generous space']), tile('Page structure', 'sitemap', 'A clear path through the site.', ['Home', 'The collection', 'Our story', 'Get in touch']), tile('Working files', 'files', 'The same project, with a folder attached.', ['index.html', 'styles.css', 'brand-assets/'])],
      chats: ['The visual direction', 'Build the homepage', 'Refine the mobile layout'], question: 'Can we work on the design and the site in the same place?', answer: 'The visual direction, live-style preview, and working files share this project. Attaching the folder adds file access to the context you already have.'
    },
    studio: {
      name: 'Brand Studio', folder: 'Side hustle', icon: 'palette', color: 'rose', subtitle: 'A visual workspace for a new identity.',
      instruction: 'Keep the identity warm, expressive, and simple. Show the design choices visually.',
      connections: ['Images', 'Documents'], files: ['Creative brief.md', 'Palette.svg', 'Logo studies.svg'],
      cards: [tile('The direction board', 'moodboard', 'Color, type, and form in one visual conversation.', ['A bold, friendly wordmark', 'Clay, cream, and deep plum', 'Simple shapes with a little character']), tile('The creative brief', 'document', 'The idea behind the identity.', ['A neighborhood creative studio', 'Welcoming, curious, and hands-on', 'Works on screen and in print']), tile('Asset collection', 'assets', 'The pieces ready to explore.', ['Logo studies', 'Color palette', 'Social layouts'])],
      chats: ['The brief', 'Explore visual directions', 'Refine the identity'], question: 'Show the palette, type, and logo ideas together.', answer: 'The direction board keeps the visual choices together. Open an asset to look closer, then discuss it in context instead of describing which image you mean.'
    },
    podcast: {
      name: 'Podcast', folder: 'Side hustle', icon: 'audio', color: 'violet', subtitle: 'The episode, the words, and the visual package.',
      instruction: 'Use a conversational tone. Keep the outline, transcript, and show notes linked to the episode.',
      connections: ['Audio', 'Documents'], files: ['Episode outline.md', 'Sample transcript.txt', 'Cover concept.svg'],
      cards: [tile('Small Things, episode 01', 'audio', 'An audio project with a visible structure.', ['00:00 · Opening', '02:15 · The main conversation', '12:40 · A practical takeaway']), tile('Transcript & show notes', 'transcript', 'Find the part you want to work on.', ['Opening: noticing the everyday', 'A conversation about making things', 'Closing: one idea to try']), tile('Episode outline', 'document', 'The shape of the conversation.', ['A short personal opening', 'Three useful questions', 'A clear ending'])],
      chats: ['Episode ideas', 'Shape the outline', 'Review the show notes'], question: 'Keep the episode and its supporting material together.', answer: 'The episode map, transcript, notes, and cover concept live in this project. You can move between them without starting over in a separate audio or writing workspace.'
    }
  };
  const folders = ['Personal', 'Work', 'Side hustle', 'Unfiled'];
  const folderLabels = { Personal: 'Personal', Work: 'Work', 'Side hustle': 'Side hustle', Unfiled: 'Unfiled' };
  const folderOpen = Object.fromEntries(folders.map(name => [name, true]));
  const memory = Object.fromEntries(Object.keys(projects).map(id => [id, 'project']));
  const attached = Object.fromEntries(Object.entries(projects).map(([id, project]) => [id, !!project.local]));
  let selected = 'car';
  let view = 'overview';
  let item = 0;
  let tips = true;
  let tipIndex = 0;
  let sidebarOpen = false;
  const iconPaths = {
    car: '<path d="m4 13 3-7h10l3 7M4 13h16v6H4zm3 6v2m10-2v2M7 16h2m6 0h2"/>',
    spark: '<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z"/>',
    map: '<path d="m3 5 6-2 6 3 6-2v15l-6 2-6-3-6 2zm6-2v15m6-12v15"/>',
    heart: '<path d="M20 5c-3-3-7-1-8 2-1-3-5-5-8-2-5 5 4 12 8 15 4-3 13-10 8-15z"/>',
    chart: '<path d="M4 3v17h17M8 15v-4m5 4V6m5 9V9"/>',
    book: '<path d="M12 6C8 3 5 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-6-1-10 2zm0 0v15"/>',
    grid: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 9v12m6-12v12m-12-6h18"/>',
    layers: '<path d="m12 3 10 5-10 5L2 8zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
    document: '<path d="M5 2h10l4 4v16H5zm9 0v5h5M8 11h8m-8 4h8m-8 4h5"/>',
    window: '<rect x="2" y="3" width="20" height="18" rx="3"/><path d="M2 9h20M6 6h1m3 0h1"/>',
    palette: '<path d="M20 14c4-8-3-13-10-11C0 5 0 18 8 21c6 2 0-7 5-7z"/><circle cx="7" cy="10" r="1"/><circle cx="11" cy="6" r="1"/><circle cx="17" cy="8" r="1"/>',
    audio: '<path d="M4 10v4m4-9v14m4-17v20m4-16v12m4-8v4"/>',
    chat: '<path d="M3 4h18v13H9l-6 4zm4 5h10m-10 4h7"/>',
    folder: '<path d="M2 5h8l2 3h10v12H2z"/>'
  };
  const icon = name => `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">${iconPaths[name] || iconPaths.document}</svg>`;
  const svg = (label, body, box = '0 0 600 260') => `<svg class="dashboard-art" viewBox="${box}" role="img" aria-label="${escape(label)}">${body}</svg>`;
  const bars = (values, color = '#798d69') => values.map((v, i) => `<rect x="${45 + i * 73}" y="${210-v}" width="39" height="${v}" rx="7" fill="${color}"/><text x="${64+i*73}" y="239" text-anchor="middle">${['M','T','W','T','F','S','S'][i]}</text>`).join('');

  function art(kind) {
    switch (kind) {
      case 'cars': return `<div class="car-showcase">${['Cedar Hatch','Vista Wagon','Atlas Compact'].map((name,i)=>`<div><div class="car-picture car-${i}">${svg(name, '<path d="M49 126h23l25-39h90l41 39h25q15 0 15 18v15H39v-17q0-16 10-16z" fill="currentColor"/><path d="m108 95-19 31h107l-20-31z" fill="#ffffffa6"/><circle cx="88" cy="158" r="20" fill="#3d4945"/><circle cx="220" cy="158" r="20" fill="#3d4945"/><circle cx="88" cy="158" r="10" fill="#e9ece6"/><circle cx="220" cy="158" r="10" fill="#e9ece6"/>','0 55 310 150')}</div><strong>${name}</strong><span>${['Everyday economy','Space for everyone','Easy city driving'][i]}</span></div>`).join('')}</div>`;
      case 'party': return `<div class="party-art"><span class="party-flower flower-one">✳</span><span class="party-flower flower-two">✳</span><div><small>YOU’RE INVITED</small><strong>In the<br><em>garden.</em></strong><span>Good company. A summer evening.</span></div><span class="party-date">SATURDAY<br>5 PM</span></div>`;
      case 'map': return svg('Illustrative coastal route with three stops', '<rect width="600" height="260" fill="#e6efef"/><path d="M210 0q80 45 14 102t40 158h336V0z" fill="#e9eddb"/><path d="M295 32q-45 69-8 118t63 75" fill="none" stroke="#9da992" stroke-width="34" opacity=".25"/><path d="M295 32q-45 69-8 118t63 75" fill="none" stroke="#66836b" stroke-width="3" stroke-dasharray="6 6"/><g fill="#fff" stroke="#426553" stroke-width="3"><circle cx="295" cy="32" r="8"/><circle cx="275" cy="120" r="8"/><circle cx="350" cy="225" r="8"/></g><g fill="#354d43" font-family="Arial" font-size="16"><text x="316" y="38">Portland</text><text x="298" y="126">Cannon Beach</text><text x="372" y="231">Newport</text><text x="38" y="150" fill="#749394" font-style="italic">Pacific coast</text></g>');
      case 'activity': return `<div class="activity-summary"><strong>5 <span>active days</span></strong><span>A week that leaves room for rest</span></div>${svg('Fictional activity across seven days', bars([75,135,42,170,105,55,29], '#b98276'))}`;
      case 'budget': return `<div class="budget-summary"><div><small>Income</small><strong>$5,200</strong></div><div><small>Planned</small><strong>$4,350</strong></div><div><small>Remaining</small><strong>$850</strong></div></div><div class="budget-stacked"><span></span><span></span><span></span><span></span></div><div class="budget-legend"><span>Home · $2,000</span><span>Everyday · $1,250</span><span>Travel · $600</span><span>Other · $500</span></div>`;
      case 'mindmap': return svg('Connected ideas: practice, feedback, and spacing', '<g fill="none" stroke="#a79dbb" stroke-width="2"><path d="M300 120 113 60m187 60 190-60m-190 60 0 98"/></g><g fill="#ece6f4"><rect x="208" y="88" width="184" height="64" rx="16"/><rect x="25" y="27" width="176" height="62" rx="14"/><rect x="402" y="27" width="176" height="62" rx="14"/><rect x="213" y="190" width="174" height="62" rx="14"/></g><g fill="#58476d" font-family="Arial" font-size="19" text-anchor="middle"><text x="300" y="126">Understanding</text><text x="113" y="64">Practice</text><text x="490" y="64">Feedback</text><text x="300" y="227">Spacing</text></g>');
      case 'schedule': return `<div class="schedule-preview"><div class="schedule-line schedule-head"><b>Team</b>${['Mon','Tue','Wed','Thu','Fri'].map(d=>`<span>${d}</span>`).join('')}</div>${['Maya','Noah','Inez'].map((person,i)=>`<div class="schedule-line"><strong>${person}</strong>${['Install','Site visit','Service','Training','Planning'].map((label,j)=>`<span class="assignment a-${(i+j)%4}">${['Install','Site visit','Service','Training','Planning'][(i+j)%5]}</span>`).join('')}</div>`).join('')}</div>`;
      case 'migration': return `<div class="migration-map">${['Inventory','Pilot','Move','Verify'].map((name,i)=>`<div><span class="phase-disc">${['▤','◇','▱','✓'][i]}</span><strong>${name}</strong><small>${['Understand it','Try it safely','Make the move','Check the result'][i]}</small></div>`).join('')}</div><div class="migration-caption">The plan stays connected to its runbook and inventory.</div>`;
      case 'report': return `<div class="report-art"><div><small>QUARTERLY REVIEW</small><strong>A clearer picture<br>of the quarter.</strong><p>Results, context, and next steps.</p></div><div class="report-chart">${[52,67,86].map((n,i)=>`<div><span class="report-bar-${i}"></span><small>${['Jan','Feb','Mar'][i]}</small></div>`).join('')}</div></div>`;
      case 'website': return `<div class="website-art"><div class="site-masthead"><strong>morrow.</strong><span>Objects &nbsp; Our story</span></div><div class="site-hero"><div><small>FOR THE EVERYDAY</small><strong>Good things.<br>Quietly made.</strong><span>Explore the collection</span></div><div class="object-art"><div class="vase"></div><div class="vase vase-small"></div><div class="object-shadow"></div></div></div></div>`;
      case 'moodboard': return `<div class="moodboard-art"><div class="brand-word"><span>✳</span><strong>hello,<br>neighbor.</strong></div><div class="brand-type"><em>A little out<br>of the ordinary.</em><div class="swatches"><i></i><i></i><i></i><i></i></div></div></div>`;
      case 'audio': return `<div class="episode-art"><div class="episode-cover"><span>SMALL<br>THINGS.</span><small>EPISODE 01</small></div><div class="episode-track"><strong>Noticing the everyday</strong><div class="waveform" aria-label="Illustrative audio waveform">${Array.from({length:39},(_,i)=>`<i class="wave-${(i*7+i*i)%9}"></i>`).join('')}</div><div class="track-labels"><span>Opening</span><span>Conversation</span><span>Takeaway</span></div></div></div>`;
      case 'files': return `<div class="file-visual"><span class="folder-drawing">${icon('folder')}</span><span>Connected folder</span><strong>Files are part of the project.</strong></div>`;
      case 'goals': return `<div class="goal-art"><span class="goal-ring">3<small>routines</small></span><strong>Small steps.<br>A useful rhythm.</strong></div>`;
      case 'assets': return `<div class="asset-art"><span>✳</span><span>Aa</span><span>◒</span></div>`;
      default: return '';
    }
  }

  function renderNav() {
    const previousScroll = nav.scrollTop;
    nav.innerHTML = folders.map(folder => `<section class="nav-folder"><div class="folder-heading"><button type="button" data-folder="${folder}" aria-expanded="${folderOpen[folder]}" aria-controls="folder-${folder.replaceAll(' ','-')}"><span class="folder-chevron" aria-hidden="true">${folderOpen[folder] ? '⌄' : '›'}</span>${escape(folderLabels[folder])}</button><button type="button" class="folder-options" data-folder-settings="${folder}" aria-label="Customize ${escape(folderLabels[folder])} folder">···</button></div><div id="folder-${folder.replaceAll(' ','-')}" ${folderOpen[folder] ? '' : 'hidden'}>${Object.entries(projects).filter(([,p]) => p.folder === folder).map(([id,p]) => `<button type="button" class="project-nav ${selected === id ? 'selected' : ''}" data-project="${id}" ${selected === id ? 'aria-current="page"' : ''}><span class="project-icon theme-${p.color}">${icon(p.icon)}</span><span>${p.name}</span>${attached[id] ? '<span class="file-access-mark" title="Folder attached" aria-label="Folder attached">▱</span>' : ''}</button>${selected === id ? `<div class="nested-chats" aria-label="${p.name} conversations">${p.chats.map((chat,i) => `<button type="button" data-chat="${i}" ${view === 'chat' && item === i ? 'aria-current="page"' : ''}><span aria-hidden="true">└</span>${chat}</button>`).join('')}</div>` : ''}`).join('')}${folder === 'Personal' ? '<button type="button" class="project-nav one-off" data-route="dinner">'+icon('chat')+'<span>Dinner ideas</span></button>' : ''}${folder === 'Unfiled' ? '<button type="button" class="project-nav one-off" data-route="quick">'+icon('chat')+'<span>A quick question</span></button>' : ''}</div></section>`).join('');
    app.querySelector('.dot-nav').setAttribute('aria-current', view === 'dot' ? 'page' : 'false');
    nav.scrollTop = previousScroll;
    revealSelection();
  }
  function revealSelection() {
    if (!nav.getClientRects().length) return;
    const current = nav.querySelector('.nested-chats [aria-current="page"]') || nav.querySelector('.project-nav.selected');
    if (!current) return;
    const bounds = nav.getBoundingClientRect();
    const row = current.getBoundingClientRect();
    if (row.top < bounds.top) nav.scrollTop -= bounds.top - row.top + 8;
    else if (row.bottom > bounds.bottom) nav.scrollTop += row.bottom - bounds.bottom + 8;
  }
  const list = notes => `<ul class="visual-notes">${notes.map(note=>`<li>${escape(note)}</li>`).join('')}</ul>`;
  const spaces = window.openLetterSpaceContent;
  function wikiTable(page) {
    return `<div class="wiki-table-wrap"><table class="wiki-table"><caption>${escape(page.heading)}</caption><thead><tr>${page.columns.map(label=>`<th scope="col">${escape(label)}</th>`).join('')}</tr></thead><tbody>${page.rows.map(row=>`<tr>${row.map((value,index)=>index===0 ? `<th scope="row">${escape(value)}</th>` : `<td>${escape(value)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function wikiNote(page, index) {
    return `<aside class="wiki-note"><span aria-hidden="true">✦</span><div><strong>Keep in mind</strong><p>${escape(page.note)}</p><button type="button" data-chat="${index}">Discuss this note <span aria-hidden="true">↗</span></button></div></aside>`;
  }
  function pageLinks(project, active = -1) {
    return project.cards.map((card,index)=>`<button type="button" class="wiki-page-link" data-card="${index}" ${index===active ? 'aria-current="page"' : ''}>${icon('document')}<span><strong>${card.title}</strong><small>${card.description}</small></span><span aria-hidden="true">↗</span></button>`).join('');
  }
  function header(project) {
    return `<div class="project-hero"><div class="project-title-group"><span class="large-project-icon theme-${project.color}">${icon(project.icon)}</span><div><h3 id="screen-title">${project.name}</h3><p>${project.subtitle}</p></div></div><span class="context-pill">${memory[selected] === 'project' ? 'Project-only memory' : 'Default memory'}</span></div><nav class="project-tabs" aria-label="Project views">${['overview','conversations','sources'].map(tab=>`<button type="button" data-view="${tab}" ${view === tab || tab === 'conversations' && view === 'chat' || tab === 'overview' && view === 'artifact' ? 'aria-current="page"' : ''}>${tab[0].toUpperCase()+tab.slice(1)}</button>`).join('')}</nav>`;
  }
  function overview(project) {
    const space = spaces[selected];
    return `<div class="space-layout theme-${project.color}"><article class="space-document"><details class="wiki-index"><summary>Contents <span>3 connected pages</span></summary><nav class="wiki-toc" aria-label="On this page"><span>On this page</span>${project.cards.map((card,index)=>`<button type="button" data-section="${index}"><span>${String(index+1).padStart(2,'0')}</span>${card.title}</button>`).join('')}</nav></details>${project.cards.map((card,index)=>{
      const page=space.pages[index];
      const visual=art(card.kind);
      return `<section class="wiki-section" id="space-section-${index}" tabindex="-1"><div class="wiki-section-heading"><span class="wiki-section-number">${String(index+1).padStart(2,'0')}</span><h5>${card.title}</h5><button type="button" class="wiki-open-page" data-card="${index}" aria-label="Open ${escape(card.title)}">Open page <span aria-hidden="true">↗</span></button></div><div class="wiki-evidence ${visual ? 'has-visual' : ''}">${visual ? `<figure class="wiki-preview visual-${card.kind}">${visual}<figcaption>${card.description}</figcaption></figure>` : ''}${wikiTable(page)}</div><p class="wiki-prose">${page.intro}</p>${wikiNote(page,index)}<button type="button" class="wiki-discussion" data-chat="${index}">${icon('chat')}<span>${project.chats[index]}</span><span>Read conversation ↗</span></button></section>`;
    }).join('')}</article><aside class="space-rail"><section><span class="card-eyebrow">${space.title}</span><p class="wiki-prose">${space.intro}</p></section><section><span class="card-eyebrow">At a glance</span><dl class="space-facts">${space.facts.map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl></section><section><span class="card-eyebrow">Pages in this project</span>${pageLinks(project)}</section><section class="wiki-context"><span class="card-eyebrow">Shared context</span><p>${project.instruction}</p><button type="button" data-view="settings">Memory, instructions &amp; access ↗</button></section><section><span class="card-eyebrow">Conversations</span>${project.chats.map((chat,index)=>`<button type="button" class="wiki-rail-chat" data-chat="${index}">${icon('chat')}<span>${chat}</span></button>`).join('')}</section><section><span class="card-eyebrow">Source material</span>${project.files.map((file,index)=>`<button type="button" class="wiki-rail-source" data-source="${index}">${icon('document')}<span>${file}</span></button>`).join('')}</section></aside></div>`;
  }
  function conversationList(project) {
    return `<div class="view-intro"><h4>Focused conversations. Shared context.</h4><p>Each discussion belongs to ${project.name}.</p></div><div class="chat-list">${project.chats.map((chat,index)=>`<button type="button" data-chat="${index}"><span class="list-chat-icon">${icon('chat')}</span><div><strong>${chat}</strong><p>${index === 0 ? project.question : index === 1 ? 'Explore the details and tradeoffs.' : 'Bring the next part of the project into focus.'}</p></div><span>Open</span></button>`).join('')}</div>`;
  }
  function chatView(project) {
    const cardIndex = Math.min(item,project.cards.length-1);
    return `<div class="chat-workspace"><div class="chat-heading"><span class="card-eyebrow">${project.name} / Conversation</span><h4>${project.chats[item]}</h4></div><div class="chat-bubble from-you"><span>You</span><p>${item === 0 ? project.question : `Let’s take a closer look at ${project.chats[item].toLowerCase()}.`}</p></div><div class="chat-bubble from-assistant"><span>Assistant</span><p>${item === 0 ? project.answer : `We can keep this discussion alongside the ${project.cards[cardIndex].title.toLowerCase()} page. The project’s priorities, sources, and earlier decisions are available here.`}</p></div><button type="button" class="inline-artifact" data-card="${cardIndex}"><span class="project-icon theme-${project.color}">${icon(project.icon)}</span><span><strong>${project.cards[cardIndex].title}</strong><small>Open the page in this project</small></span><span aria-hidden="true">＋</span></button><div class="composer-preview" aria-label="Illustrative chat composer, not editable"><span>Continue the conversation…</span><span class="composer-context">${project.name}</span></div></div>`;
  }
  function artifactView(project) {
    const card = project.cards[item];
    const page=spaces[selected].pages[item];
    const visual=art(card.kind);
    return `<div class="artifact-location"><button type="button" data-view="overview">Back to overview</button><span>Page / ${card.title}</span></div><div class="artifact-layout theme-${project.color}"><article class="artifact-surface wiki-detail"><div class="space-document-meta"><span>${project.name} / Page</span></div><h4>${card.title}</h4><p class="artifact-intro">${page.intro}</p>${visual ? `<figure class="wiki-preview visual-${card.kind}">${visual}<figcaption>${card.description}</figcaption></figure>` : `<div class="wiki-excerpt"><span class="card-eyebrow">At a glance</span>${list(card.notes)}</div>`}${wikiTable(page)}${wikiNote(page,item)}<section class="wiki-linked-material"><h5>Continue through the project</h5>${pageLinks(project,item)}<button type="button" class="wiki-source-link" data-view="sources">${icon('folder')} Browse the sources behind this page ↗</button></section></article><aside class="page-conversation"><span class="card-eyebrow">Beside the work</span><h4>Discuss this page</h4><div class="page-discussion-context">${icon('document')}<span>${card.title}<small>Conversation attached to this page</small></span></div><div class="page-message"><strong>You</strong><p>${item === 0 ? project.question : `Keep the ${card.title.toLowerCase()} connected to the rest of this project.`}</p></div><div class="page-message"><strong>Assistant</strong><p>${item === 0 ? project.answer : `The ${page.heading.toLowerCase()} section keeps the details in view. The project’s instructions, sources, and related pages remain available to this conversation.`}</p></div><button type="button" class="app-button" data-chat="${item}">Open this conversation</button></aside></div>`;
  }
  function sourcesView(project) {
    return `<div class="view-intro"><h4>The context behind the work.</h4><p>Documents, connections, and optional file access stay with this project.</p></div><div class="sources-grid"><section class="source-section"><h4>Files &amp; notes</h4>${project.files.map((name,i)=>`<button type="button" class="source-row" data-source="${i}">${icon('document')}<span>${name}<small>Project source</small></span><span>View</span></button>`).join('')}</section><section class="source-section"><h4>Connected capabilities</h4>${project.connections.filter(name=>name!=='Working folder').map(name=>`<div class="connection-row"><span class="connection-check" aria-hidden="true">✓</span><span>${name}<small>Available within this project</small></span></div>`).join('')}<div class="folder-source"><span>${icon('folder')}</span><strong>${attached[selected] ? 'Example folder attached' : 'No working folder attached'}</strong><p>${attached[selected] ? 'The project can work with its files through the same interface.' : 'This project works with its conversations and sources. Folder access is optional.'}</p><button type="button" class="app-button subtle" data-view="settings">Manage context &amp; access</button></div></section></div>`;
  }
  function settingsView(project) {
    return `<div class="view-intro"><h4>Context &amp; access</h4><p>These choices belong to ${project.name}. Try the sample settings.</p></div><div class="settings-grid"><section class="settings-card"><h4>Memory</h4><p>Choose which context can follow this project.</p><div class="memory-options"><button type="button" data-memory="project" aria-pressed="${memory[selected]==='project'}"><strong>Project only</strong><span>Keep this project’s context within its boundaries.</span></button><button type="button" data-memory="default" aria-pressed="${memory[selected]==='default'}"><strong>Default</strong><span>Use the broader memory you have allowed.</span></button></div></section><section class="settings-card"><h4>Custom instructions</h4><p class="instruction-quote">${project.instruction}</p></section><section class="settings-card settings-folder"><h4>Working folder</h4><p>${attached[selected] ? 'An example folder is attached. File access is available in this same project.' : 'Attach a folder when you want to work with files. The interface stays the same.'}</p>${attached[selected] ? `<code>Example files / ${project.name}</code>` : ''}<button type="button" class="app-button" data-toggle-folder>${attached[selected] ? 'Remove example folder' : 'Attach example folder'}</button><small>Sample connection only. This concept never accesses your files.</small></section><section class="settings-card"><h4>Project connections</h4>${project.connections.filter(name=>name!=='Working folder').map(name=>`<div class="setting-connection">${icon('layers')}<span>${name}</span><span class="permission-tag">Project scope</span></div>`).join('')}</section></div>`;
  }
  function sourceView(project) {
    return `<div class="artifact-location"><button type="button" data-view="sources">Back to sources</button><span>Source / ${project.files[item]}</span></div><div class="artifact-layout"><article class="artifact-surface"><span class="card-eyebrow">Example source</span><h4>${project.files[item]}</h4><p class="artifact-intro">A source connected to ${project.name}.</p>${project.local ? `<pre class="source-preview">${escape(project.files[item].endsWith('.css') ? ':root {\n  --color-accent: #41624e;\n  --space: 1rem;\n}\n\n/* Project styles live here. */' : project.files[item].endsWith('.js') ? '// An illustrative project file\nconst project = {\n  view: "overview",\n  context: "this project"\n};' : '# '+project.name+'\n\n'+project.cards[0].notes.join('\n'))}</pre>` : list(project.cards[Math.min(item,2)].notes)}<p class="source-note">This source stays available to the project’s pages and conversations.</p></article><aside class="page-conversation"><span class="card-eyebrow">Connected context</span><h4>Part of ${project.name}</h4><p>Move from the source to its visual page or the conversation that uses it.</p><button type="button" class="app-button" data-card="${Math.min(item,2)}">Open related page</button><button type="button" class="app-button subtle" data-chat="${Math.min(item,2)}">Open related conversation</button></aside></div>`;
  }

  function landing() {
    const id = item === 1 ? 'budget' : 'car';
    const project = projects[id];
    const card = project.cards[0];
    return `<div class="dot-home"><h3 id="screen-title">Your assistant,<br>connected to your work.</h3><div class="dot-context"><span>Use project context</span><div role="group" aria-label="Dot project context">${['car','budget'].map(key=>`<button type="button" data-dot-context="${key}" aria-pressed="${id===key}">${projects[key].name}</button>`).join('')}</div><small>${memory[id]==='project' ? 'Project-only memory' : 'Default memory'} · ${project.files.length} sources · Project instructions</small></div><div class="dot-response theme-${project.color}"><p class="dot-question"><strong>You</strong> ${project.question}</p><div class="dot-answer"><span class="card-eyebrow">✳ Dot · ${project.name}</span><figure class="wiki-preview visual-${card.kind}">${art(card.kind)}<figcaption>${card.description}</figcaption></figure><p>${id==='car' ? 'Here are the three options against your saved priorities. Vista offers the most room; Cedar keeps costs lower.' : 'Here is the month from your saved budget. The planned spending leaves $850; the repair explains the main change.'}</p>${wikiTable(spaces[id].pages[0])}<div class="example-actions"><button type="button" class="app-button" data-concept-example="${id}" data-example-view="artifact">Open this page</button><button type="button" class="app-button subtle" data-project="${id}">Open project</button></div></div></div><div class="dot-recent"><h4>Open a project</h4>${['car','schedule','studio','budget'].map(key=>`<button type="button" data-project="${key}"><span class="project-icon theme-${projects[key].color}">${icon(projects[key].icon)}</span><span><strong>${projects[key].name}</strong><small>${folderLabels[projects[key].folder]}</small></span></button>`).join('')}</div></div>`;
  }
  const capabilityViews = { 'Saved files in voice': 'voice', Reservations: 'reservations', 'Pull-request review': 'review' };
  function capabilityLinks(project) {
    return project.connections.filter(name=>capabilityViews[name]).map(name=>`<button type="button" class="capability-link" data-view="${capabilityViews[name]}" ${view===capabilityViews[name] ? 'aria-current="page"' : ''}>${icon('layers')}<span>${name}</span><span aria-hidden="true">↗</span></button>`).join('');
  }
  function connectedExample(project) {
    const examples = {
      voice: {
        label: 'Voice & saved files', title: 'The same trip. A spoken conversation.',
        content: `<div class="voice-preview"><span class="voice-orb" aria-hidden="true">♫</span><strong>Trip notes.md is in context</strong><span>Saved Library file · Family Trip</span></div><div class="chat-bubble from-you"><span>You · spoken</span><p>Using our saved trip notes, what’s the plan after Cannon Beach?</p></div><div class="chat-bubble from-assistant"><span>Assistant · spoken</span><p>Newport is next. Your notes leave two days there, with a lighthouse visit and room for a long lunch.</p></div><button type="button" class="app-button" data-source="0">Open the same notes</button>`,
        note: 'Speaking or typing uses the same sources and project instructions.'
      },
      reservations: {
        label: 'Reservation results', title: 'Dinner belongs with the trip.',
        content: `<div class="reservation-context"><span>Newport · Day 4</span><strong>Dinner for four</strong><small>Two fictional options, using the itinerary’s location and timing.</small></div><div class="reservation-options"><article><span class="reservation-art" aria-hidden="true">◒</span><h5>Harbor Table</h5><p>Coastal kitchen · 10 minutes from the hotel</p><span class="reservation-time">6:00 PM</span><span class="reservation-time">6:30 PM</span></article><article><span class="reservation-art" aria-hidden="true">✳</span><h5>Juniper Kitchen</h5><p>Seasonal menu · Near the evening walk</p><span class="reservation-time">5:45 PM</span><span class="reservation-time">7:00 PM</span></article></div><button type="button" class="app-button" data-card="1">Open the itinerary</button>`,
        note: 'The results appear where the planning happens. These sample times are not live availability.'
      },
      review: {
        label: 'Pull-request review', title: 'The change, beside the website.',
        content: `<div class="review-summary"><span class="review-state">Open</span><strong>Make the collection work on phones</strong><small>Sample pull request #12 · styles.css</small></div><pre class="review-diff" aria-label="Example code diff"><code><span> .collection {</span><del>-  grid-template-columns: repeat(3, 1fr);</del><ins>+  grid-template-columns:</ins><ins>+    repeat(auto-fit, minmax(min(100%, 14rem), 1fr));</ins><span> }</span></code></pre><div class="review-comment"><strong>Review note · styles.css</strong><p>The cards now fit a narrow screen without changing the desktop layout. Check the preview against the project’s mobile design goal.</p></div><button type="button" class="app-button" data-card="0">Open the site preview</button><button type="button" class="app-button subtle" data-chat="2">Open the design conversation</button>`,
        note: 'Inspect the change, see its preview, and discuss it within the same project.'
      }
    };
    const example = examples[view];
    return `<div class="connected-example theme-${project.color}"><div class="view-intro"><span class="card-eyebrow">${example.label}</span><h4>${example.title}</h4></div><div class="connected-example-body">${example.content}</div><aside class="wiki-note"><span aria-hidden="true">↗</span><p>${example.note}</p></aside></div>`;
  }
  function newView(asProject = false) {
    return `<div class="new-screen"><p class="card-eyebrow">One starting point</p><h3 id="screen-title">${asProject ? 'Bring the work together.' : 'What’s on your mind?'}</h3><div class="new-type"><button type="button" data-route="new" aria-pressed="${!asProject}">Chat</button><button type="button" data-route="new-project" aria-pressed="${asProject}">Project</button></div>${asProject ? `<p>Bring ongoing work, conversations, knowledge, and tools together with shared context.</p><div class="new-project-preview"><div><span>Project name</span><strong>Your next idea</strong></div><div><span>Organize in</span><strong>${folderLabels.Personal}</strong></div><div><span>Memory</span><strong>Project only</strong></div><div><span>Sources &amp; connections</span><strong>Add what this project needs</strong></div></div><button type="button" class="app-button" data-project="website">Explore a project with a folder attached</button><button type="button" class="app-button subtle" data-project="party">Explore a project without a folder</button>` : `<div class="composer-preview large-composer"><span>Ask anything…</span><small>Start with a question. Add context when you need it.</small></div><p class="new-hint">Try an example conversation</p><div class="example-prompts"><button type="button" data-route="quick">Why is the sky blue?</button><button type="button" data-route="dinner">Ideas for a simple dinner</button></div>`}</div>`;
  }
  function quickChat(dinner) {
    return `<div class="chat-workspace standalone-chat"><span class="card-eyebrow">${dinner ? folderLabels.Personal : folderLabels.Unfiled} / One-off chat</span><h3 id="screen-title">${dinner ? 'Dinner ideas' : 'A quick question'}</h3><p class="standalone-note">A simple conversation can stay a simple conversation.</p><div class="chat-bubble from-you"><span>You</span><p>${dinner ? 'What could I make with pasta, tomatoes, and chickpeas?' : 'Why is the sky blue?'}</p></div><div class="chat-bubble from-assistant"><span>Assistant</span><p>${dinner ? 'Try a tomato and chickpea pasta: warm the tomatoes with olive oil and garlic, stir in the chickpeas, and toss with cooked pasta. Finish with herbs or lemon if you have them.' : 'Air scatters the shorter blue wavelengths of sunlight more than the longer red wavelengths. That scattered blue light reaches your eyes from all across the sky.'}</p></div><div class="composer-preview"><span>Ask a follow-up…</span><span class="composer-context">No project needed</span></div><button type="button" class="app-button subtle" data-route="new">Start another chat</button></div>`;
  }
  function folderView(folder) {
    const choices = folder === 'Personal' ? ['Personal','Life','Home & life'] : folder === 'Work' ? ['Work','Company projects','Studio work'] : folder === 'Side hustle' ? ['Side hustle','Creative projects','My business'] : ['Unfiled','Uncategorized','Loose ends'];
    return `<div class="view-intro"><h3 id="screen-title">Your folder, your name.</h3><p>Folders can contain projects and individual chats. Try a label for this one.</p></div><div class="folder-name-options">${choices.map(label=>`<button type="button" data-folder-label="${escape(label)}" data-label-target="${folder}" aria-pressed="${folderLabels[folder] === label}">${label}</button>`).join('')}</div><div class="folder-items">${Object.entries(projects).filter(([,p])=>p.folder === folder).map(([id,p])=>`<button type="button" data-project="${id}"><span class="project-icon theme-${p.color}">${icon(p.icon)}</span><span>${p.name}</span><small>Project</small></button>`).join('')}${folder === 'Personal' || folder === 'Unfiled' ? `<button type="button" data-route="${folder === 'Personal' ? 'dinner' : 'quick'}">${icon('chat')}<span>${folder === 'Personal' ? 'Dinner ideas' : 'A quick question'}</span><small>Chat</small></button>` : ''}</div>`;
  }

  function setSidebar(open) {
    sidebarOpen = open;
    app.classList.toggle('sidebar-open', open);
    document.getElementById('mobile-projects').setAttribute('aria-expanded', String(open));
    if (open) revealSelection();
  }
  function render(focus = false, preserveScroll = false) {
    const previousScroll = content.scrollTop;
    renderNav();
    const p = projects[selected];
    const isProject = !!p && !['dot','new','new-project','dinner','quick','folder'].includes(view);
    content.classList.toggle('showing-space', isProject && view === 'overview');
    document.getElementById('project-settings').hidden = !isProject;
    document.getElementById('app-breadcrumb').innerHTML = isProject ? `<span>${escape(folderLabels[p.folder])}</span><span class="breadcrumb-divider">/</span><strong>${p.name}</strong>` : `<span>${view === 'dot' ? 'Your Dot' : view === 'folder' ? escape(folderLabels[item]) : view === 'dinner' ? escape(folderLabels.Personal) + ' / Dinner ideas' : view === 'quick' ? escape(folderLabels.Unfiled) + ' / A quick question' : 'New'}</span>`;
    document.getElementById('location-status').textContent = isProject ? `${folderLabels[p.folder]} / ${p.name}${attached[selected] ? ' · Folder attached' : ''}` : view === 'dot' ? 'Your Dot' : view === 'folder' ? folderLabels[item] : view.startsWith('new') ? 'Start with a chat. Add a project when the work grows.' : 'A conversation, in its place.';
    if (isProject) {
      const renderers = { overview, conversations: conversationList, chat: chatView, artifact: artifactView, sources: sourcesView, settings: settingsView, source: sourceView, voice: connectedExample, reservations: connectedExample, review: connectedExample };
      const capabilities = capabilityLinks(p);
      content.innerHTML = header(p) + (capabilities ? `<nav class="capability-links" aria-label="Project capabilities">${capabilities}</nav>` : '') + renderers[view](p);
    } else content.innerHTML = view === 'dot' ? landing() : view === 'new' || view === 'new-project' ? newView(view === 'new-project') : view === 'folder' ? folderView(item) : quickChat(view === 'dinner');
    content.scrollTop = preserveScroll ? previousScroll : 0;
    status.textContent = isProject ? `${p.name}. ${view === 'overview' ? 'Visual project overview' : view}.` : `${view === 'folder' ? folderLabels[item] : view} opened.`;
    updateTip();
    if (focus) content.focus({ preventScroll: true });
  }
  function navigate(projectId, nextView = 'overview', nextItem = 0) {
    selected = projectId;
    view = nextView;
    item = nextItem;
    if (projects[selected]) folderOpen[projects[selected].folder] = true;
    setSidebar(false);
    render(true);
  }
  app.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const data = button.dataset;
    if (data.dotContext) navigate(null, 'dot', data.dotContext === 'budget' ? 1 : 0);
    else if (data.project) navigate(data.project);
    else if (data.route) navigate(null, data.route);
    else if (data.view) navigate(selected, data.view);
    else if (data.card !== undefined) navigate(selected, 'artifact', Number(data.card));
    else if (data.section !== undefined) {
      const section=document.getElementById(`space-section-${data.section}`);
      content.scrollTop += section.getBoundingClientRect().top-content.getBoundingClientRect().top-20;
      section.focus({preventScroll:true});
    }
    else if (data.chat !== undefined) navigate(selected, 'chat', Number(data.chat));
    else if (data.source !== undefined) navigate(selected, 'source', Number(data.source));
    else if (data.folder) {
      folderOpen[data.folder] = !folderOpen[data.folder];
      renderNav();
      nav.querySelector(`[data-folder="${data.folder}"]`).focus({ preventScroll: true });
    } else if (data.folderSettings) navigate(null, 'folder', data.folderSettings);
    else if (data.folderLabel) {
      folderLabels[data.labelTarget] = data.folderLabel;
      render(false, true);
      content.querySelector(`[data-folder-label="${data.folderLabel}"]`).focus({ preventScroll: true });
      status.textContent = `Folder renamed to ${data.folderLabel} in this concept.`;
    } else if (data.memory) {
      memory[selected] = data.memory;
      render(false, true);
      content.querySelector(`[data-memory="${data.memory}"]`).focus({ preventScroll: true });
    } else if ('toggleFolder' in data) {
      attached[selected] = !attached[selected];
      render(false, true);
      content.querySelector('[data-toggle-folder]').focus({ preventScroll: true });
      status.textContent = attached[selected] ? 'Example folder attached. File access appears in this same project.' : 'Example folder removed. The project and conversations remain.';
    }
  });
  document.getElementById('project-settings').addEventListener('click',()=>navigate(selected,'settings'));
  document.getElementById('mobile-projects').addEventListener('click',()=>setSidebar(!sidebarOpen));
  app.addEventListener('keydown', event => {
    if (event.key === 'Escape' && sidebarOpen) {
      event.preventDefault();
      event.stopPropagation();
      setSidebar(false);
      document.getElementById('mobile-projects').focus();
    }
  });

  const tutorial = [
    { project: 'car' },
    { project: 'party' },
    { project: 'studio', view: 'artifact', item: 0 },
    { project: 'schedule', view: 'settings' },
    { project: null, view: 'new' }
  ];
  function updateTip() {
    const project = projects[selected];
    const pickProject = window.matchMedia('(max-width:760px)').matches ? 'Open Projects to choose another project.' : 'Choose another project in the sidebar.';
    const copy = {
      overview: ['Your things, in your places.', `Explore ${project?.name} through its pages, conversations, and sources. ${pickProject}`],
      artifact: ['The discussion lives beside the work.', 'This page, its sources, and its conversation belong to the same project. Open the conversation or follow a related page.'],
      settings: ['Capabilities follow the context.', 'Memory, instructions, and connections stay with this project. Try the memory choices or attach an example folder.'],
      conversations: ['The whole conversation stays here.', 'Research, decisions, and implementation share one project history. Open a conversation to follow its related page.'],
      chat: ['A conversation with its context.', 'Open the linked page to see the work behind the discussion. The project’s sources and instructions carry through.'],
      sources: ['The sources behind the work.', 'Open a file to follow it into a page or conversation. Connections add capabilities to this same project.'],
      source: ['From the source to the work.', 'Follow this file to its related page or conversation. Both use the same project context.'],
      dot: ['A visual answer, in context.', 'Choose Car Search or Home Budget to see a visual reply from your Dot. Open its page to continue inside that project.'],
      new: ['New means you can start immediately.', 'Start with a chat. Choose Project to bring ongoing work, conversations, knowledge, and tools together—with shared context that carries forward.'],
      'new-project': ['A project brings the work together.', 'Pages, conversations, sources, and tools share the context you choose. A working folder adds file access when you need it.'],
      folder: ['Your folder, your name.', 'Try a different label. Folders can hold both projects and individual chats.'],
      voice: ['Speak with the same context.', 'The saved trip notes remain available in this voice example. Open the notes to see the source without leaving the project.'],
      reservations: ['Results belong beside the plan.', 'Compare the sample dinner options, then open the itinerary. The location and timing come from the same project.'],
      review: ['Review without changing workspaces.', 'Inspect the sample change, open the site preview, or return to the design conversation. All three belong to this website.']
    };
    const tip = copy[view] || ['A chat can stay a chat.', `One-off questions don’t need a project. ${pickProject}`];
    document.getElementById('tip-title').textContent = tip[0];
    document.getElementById('tip-copy').textContent = tip[1];
    document.getElementById('next-tip').textContent = tipIndex === tutorial.length-1 ? 'Start tour again' : 'Next tip';
  }
  window.matchMedia('(max-width:760px)').addEventListener('change', updateTip);
  document.addEventListener('click', event => {
    const link = event.target.closest('[data-concept-example]');
    if (!link) return;
    event.preventDefault();
    const insideApp = app.contains(link);
    const id = link.dataset.conceptExample;
    navigate(id === 'dot' ? null : id, link.dataset.exampleView || 'overview', Number(link.dataset.exampleItem || 0));
    if (!insideApp) app.scrollIntoView({ block: 'start', behavior: 'instant' });
  });
  function showTips(enabled) {
    tips = enabled;
    document.getElementById('tour-bubble').hidden = !tips;
    const toggle = document.getElementById('tips-toggle');
    toggle.setAttribute('aria-pressed',String(tips));
    toggle.textContent = tips ? 'Tips on' : 'Show tips';
  }
  document.getElementById('tips-toggle').addEventListener('click',()=>showTips(!tips));
  document.getElementById('hide-tip').addEventListener('click',()=>{showTips(false);document.getElementById('tips-toggle').focus({preventScroll:true});});
  document.getElementById('next-tip').addEventListener('click',()=>{
    tipIndex = (tipIndex+1)%tutorial.length;
    const tip = tutorial[tipIndex];
    navigate(tip.project,tip.view || 'overview',tip.item || 0);
    document.getElementById('next-tip').focus({preventScroll:true});
  });
  const expanded = document.getElementById('explorer-expanded');
  const expandButton = document.getElementById('expand-explorer');
  const home = app.parentNode;
  const anchor = app.nextSibling;
  let savedScroll;
  expandButton.addEventListener('click',()=>{
    if (expanded.open) { expanded.close(); return; }
    savedScroll = document.documentElement.style.overflow;
    expanded.appendChild(app);
    expanded.showModal();
    document.documentElement.style.overflow = 'hidden';
    expandButton.textContent = 'Close expanded view';
    expandButton.focus();
  });
  expanded.addEventListener('close',()=>{
    home.insertBefore(app,anchor);
    document.documentElement.style.overflow = savedScroll;
    expandButton.textContent = 'Expand';
    expandButton.focus({preventScroll:true});
  });
  expanded.addEventListener('keydown',event=>{
    if(event.key!=='Tab') return;
    const controls=[...expanded.querySelectorAll('button:not(:disabled),a[href],[tabindex="0"]')].filter(el=>el.getClientRects().length);
    const first=controls[0],last=controls[controls.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  });
  app.hidden = false;
  render();
})();
