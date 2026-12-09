'use strict';

// Fictional, read-only notebooks for the explorable proposal. Each page has
// structured content, context and a discussion, rather than an image attachment.
(() => {
  const page = (intro, heading, columns, rows, note) => ({ intro, heading, columns, rows, note });
  window.openLetterSpaceContent = {
    car: {
      title: 'Choosing our next family car',
      intro: 'A shared notebook for the decision: what we need, what we have learned, and what still needs a test drive.',
      facts: [['Budget ceiling', '$32,000'], ['Shortlist', '3 possibilities'], ['Priority', 'Family space']],
      pages: [
        page('We have narrowed the search to three fictional models. The comparison keeps everyday needs beside the tradeoffs, so a promising listing does not become the whole decision.', 'Compare the tradeoffs', ['Option', 'Strength', 'Check in person'], [['Cedar Hatch', 'Lower running costs', 'Rear-seat space'], ['Vista Wagon', 'Room for people + luggage', 'Parking and visibility'], ['Atlas Compact', 'Easy city driving', 'Cargo with seats in use']], 'Keep Vista and Cedar on the shortlist until we have tried both car seats. A bigger vehicle is only useful if the space works for us.'),
        page('Our requirements are the reference point for every comparison. Nice extras can wait until the essentials are covered.', 'Needs and preferences', ['Priority', 'Why it matters', 'How to check'], [['Must have', 'Two car seats fit comfortably', 'Bring both seats'], ['Must have', 'Comfort on long drives', 'Drive beyond the dealership'], ['Prefer', 'Simple physical controls', 'Try common tasks while parked']], 'A low sticker price is only part of the picture. Keep insurance, maintenance, and energy costs beside it.'),
        page('Use the same questions for each visit. Keep impressions here while they are still fresh, then return to the shortlist.', 'Visit notes', ['Try this', 'Cedar', 'Vista'], [['Install both car seats', 'To check', 'To check'], ['Load everyday luggage', 'To check', 'To check'], ['Compare cabin noise', 'To check', 'To check']], 'Bring the things we actually carry. Photos and specifications cannot answer every practical question.')
      ]
    },
    party: {
      title: 'An evening in the garden',
      intro: 'The invitation, menu, guest notes, and plan for the evening belong together. This is our shared reference as the details take shape.',
      facts: [['When', 'Saturday · 5 PM'], ['Who', '24 guests'], ['Feeling', 'Relaxed + outdoors']],
      pages: [
        page('A warm, informal invitation sets the tone. The same colors and language carry through to the menu and table cards.', 'The creative direction', ['Element', 'Direction', 'Used in'], [['Palette', 'Sage, peach, marigold', 'Invitation + tables'], ['Words', 'Come as you are', 'Guest invitation'], ['Details', 'Backyard · casual · outdoors', 'Invitation footer']], 'Keep the invitation short. Put parking, weather, and food details on the practical notes page.'),
        page('The evening has a loose rhythm, with plenty of time between the main moments. These notes give everyone the same picture.', 'An easy rhythm', ['Time', 'What is happening', 'Useful note'], [['5:00', 'Drinks in the garden', 'Water and lemonade out first'], ['6:00', 'Dinner together', 'Family-style serving'], ['7:30', 'Cake + lawn games', 'Clear space near the patio'], ['9:00', 'Goodbyes', 'Pack leftovers for guests']], 'If rain moves us indoors, keep the same sequence and use the kitchen island for serving.'),
        page('Favor food that can be made ahead and shared. The menu and shopping notes stay together, so changes do not get lost in a chat.', 'Menu notebook', ['Dish', 'Prepare', 'Serving note'], [['Summer flatbreads', 'Toppings the day before', 'Finish just before dinner'], ['Tomato + bean salad', 'Morning of the party', 'Keep dressing separate'], ['Fruit + cake', 'Cake the day before', 'Slice fruit that afternoon']], 'Confirm guest preferences before finalizing ingredients. Keep the final shopping list with the menu.')
      ]
    },
    trip: {
      title: 'Five days along the coast',
      intro: 'A travel notebook with the route, a flexible daily plan, and the details we will want when we are away from home.',
      facts: [['Length', '5 days'], ['Route', '3 main stops'], ['Pace', 'Room to wander']],
      pages: [
        page('Begin in Portland, spend time around Cannon Beach, and continue south to Newport. The map is a guide to the shape of the trip; the daily notes hold the details.', 'Stops along the way', ['Stop', 'Stay', 'Why here'], [['Portland', 'First night', 'Arrive and settle in'], ['Cannon Beach', 'Two nights', 'Beach time and short outings'], ['Newport', 'Final night', 'A different stretch of coast']], 'Leave departure times flexible. Check the actual route and conditions before setting out.'),
        page('One main idea per day leaves room for discoveries, weather changes, and a long lunch. Keep alternatives beside the original plan.', 'The day-by-day notebook', ['Day', 'Main idea', 'If plans change'], [['1', 'Arrival + a quiet dinner', 'Keep the evening open'], ['2', 'Beach morning', 'Café and a bookshop'], ['3', 'Explore nearby viewpoints', 'Stay close to town'], ['4–5', 'Newport + journey home', 'Shorten the final outing']], 'Save restaurant ideas as options, not obligations. The point is a good trip, not completing a list.'),
        page('The useful, easily forgotten details: lodging, packing, and what needs checking before we leave. Example entries below are placeholders, not reservations.', 'Before we go', ['Detail', 'Current note', 'Where it belongs'], [['Lodging', 'Compare two flexible options', 'Where to stay conversation'], ['Weather', 'Pack layers + a rain shell', 'Packing list'], ['Documents', 'Keep booking details together', 'Trip sources']], 'No bookings have been made in this example. The space shows where confirmations would live.')
      ]
    },
    fitness: {
      title: 'A rhythm that fits real life',
      intro: 'Activity, personal observations, and everyday routines in one notebook. All entries are fictional examples of how a personal space could work.',
      facts: [['This week', '5 active days'], ['Focus', 'Consistency'], ['Notes', 'Private to this project']],
      pages: [
        page('The chart is one part of the story. Notes about time, energy, and what felt manageable give the numbers context.', 'The week, with context', ['Day', 'Activity', 'Personal note'], [['Monday', 'Lunch walk', 'Easy to fit between meetings'], ['Tuesday', 'Strength session', 'Prepared everything beforehand'], ['Thursday', 'Longer walk', 'Good chance to get outside'], ['Weekend', 'A quieter pace', 'Left room for other plans']], 'A missed day is useful context for the next plan. Keep observations beside the chart.'),
        page('Small routines are easier to understand when the cue and the practical setup are written down together.', 'Routine notes', ['Routine', 'Helpful cue', 'Make it easier'], [['Lunch walk', 'After lunch', 'Keep shoes by the door'], ['Strength session', 'An open evening', 'Set out equipment first'], ['Bedtime routine', 'End of the evening', 'Leave tomorrow’s notes ready']], 'These are fictional personal notes, not a health assessment or prescribed plan.'),
        page('Collect familiar meals and keep the practical details nearby. The useful part is remembering what works on a busy day.', 'Recipe shelf', ['Idea', 'Useful for', 'Prepare ahead'], [['Roasted vegetables + grains', 'Lunch leftovers', 'Cook an extra portion'], ['Tomato and chickpea pasta', 'A quick evening meal', 'Keep pantry ingredients together'], ['Soup + toast', 'A flexible lunch', 'Freeze a few portions']], 'Keep ingredient preferences with the recipe notes so they follow future meal conversations.')
      ]
    },
    budget: {
      title: 'Understand the month',
      intro: 'A readable financial notebook: the worksheet, a visual breakdown, and the assumptions behind the numbers. Every amount here is invented.',
      facts: [['Income', '$5,200'], ['Planned spending', '$4,350'], ['Remaining', '$850']],
      pages: [
        page('Start with the whole picture, then look at the categories. Notes explain why a number changed and which costs are recurring.', 'The planned breakdown', ['Category', 'Amount', 'Assumption'], [['Home', '$2,000', 'Includes a one-time repair'], ['Everyday', '$1,250', 'Groceries + regular spending'], ['Travel', '$600', 'Lower than last month'], ['Other', '$500', 'Memberships + miscellaneous']], 'The $850 remainder is income minus planned spending. It has not yet been assigned a purpose in this example.'),
        page('A change in the total is easier to interpret when its reason is recorded. Separate one-time events from changes to the usual pattern.', 'Notes behind the movement', ['Change', 'What happened', 'Next comparison'], [['Home costs', 'One-time repair', 'Compare a month without the repair'], ['Travel', 'Fewer planned outings', 'Keep the trip fund separate'], ['Savings', 'Existing plan unchanged', 'Review after known expenses']], 'Discuss scenarios against the same worksheet so assumptions remain visible.'),
        page('Record known costs before they become surprises. These are planning notes, not bills or payment instructions.', 'Looking ahead', ['Expense', 'Timing', 'Working note'], [['Home maintenance', 'Next month', 'Get an estimate'], ['Annual memberships', 'Later this quarter', 'Check renewal dates'], ['Family trip', 'Seasonal', 'Keep the total with travel notes']], 'Keep actual statements and account details out of a public example like this one.')
      ]
    },
    learning: {
      title: 'How learning becomes understanding',
      intro: 'Questions grow into connected notes. The idea map, reading shelf, examples, and conversations make a small personal wiki to return to.',
      facts: [['Main ideas', 'Practice · feedback · spacing'], ['Format', 'Connected notes'], ['Next question', 'Can I explain it?']],
      pages: [
        page('The map groups three useful ideas. Each note connects an explanation with an example and a question to revisit.', 'Connect the ideas', ['Idea', 'In plain language', 'Example question'], [['Practice', 'Try recalling an idea', 'What can I explain without looking?'], ['Feedback', 'Check what I understood', 'Where did my explanation break down?'], ['Spacing', 'Return after some time', 'What stayed with me?']], 'Keep uncertainty visible. A useful notebook can contain questions as well as polished answers.'),
        page('A reading shelf should include why something matters and the notes it connects to, not just a list of titles.', 'Reading and connections', ['Entry', 'Working note', 'Connects to'], [['Introduction to memory', 'Define the main terms', 'Practice'], ['Lecture notes', 'Capture the examples', 'Feedback'], ['Questions for next time', 'Keep the unclear parts', 'Spacing']], 'These are sample reading entries, not citations to published research.'),
        page('Use a short explanation to find gaps. Keep the first attempt so a later revision shows what changed.', 'An explanation in progress', ['Prompt', 'Example response', 'Follow-up'], [['What is the idea?', 'Return to a topic over time', 'Why might that help?'], ['An everyday example?', 'Revisit vocabulary on different days', 'What would I compare?'], ['What is unclear?', 'How far apart should sessions be?', 'Read and test an approach']], 'Link the next conversation back to this exercise so the question has a durable place.')
      ]
    },
    schedule: {
      title: 'Schedule Matrix · project handbook',
      intro: 'The working preview, design decisions, source files, and discussions share one workspace. The app is embedded in the story of what we are building.',
      facts: [['Preview', 'Sample week'], ['Files', 'Folder attached'], ['Design goal', 'Easy to scan']],
      pages: [
        page('The preview puts people and dates in a stable grid. Use the notes below to understand the choices behind the layout.', 'What the preview demonstrates', ['Part', 'Behavior', 'Reason'], [['People', 'Stay in the left column', 'Keep each row recognizable'], ['Assignments', 'Use consistent colors', 'Scan the week quickly'], ['Dates', 'Stay above the grid', 'Keep time in view']], 'The assignments are fictional. This embedded example illustrates the layout; it does not change a real schedule.'),
        page('Write down a decision once and keep it beside the preview. Later conversations can build on the same context.', 'Design decision log', ['Decision', 'Reason', 'Still to explore'], [['Compact rows', 'Show more people at once', 'Long assignment labels'], ['Consistent colors', 'Make work types familiar', 'Meaning without color'], ['Visible dates', 'Reduce mental tracking', 'A longer date range']], 'A visual preview is most useful when the explanation and open questions are close by.'),
        page('The attached folder makes the project files available here. Moving from the preview to a file should preserve the project context.', 'File guide', ['File', 'Purpose', 'Related work'], [['app.js', 'Render the example interface', 'The layout conversation'], ['styles.css', 'Spacing, colors, and type', 'Design notes'], ['sample-schedule.json', 'Fictional assignment data', 'The working preview']], 'This proposal never reads your computer. Folder access is illustrated with sample files only.')
      ]
    },
    migration: {
      title: 'A shared migration playbook',
      intro: 'A technical wiki for the move: the system picture, the runbook, inventory, and the reasoning behind the sequence.',
      facts: [['Approach', 'Pilot before moving'], ['Reference', 'One shared runbook'], ['Scope', 'Example environment']],
      pages: [
        page('The phases are a map of the work. Each one links to the evidence and instructions that make the next step understandable.', 'Phase reference', ['Phase', 'Question to answer', 'Keep with it'], [['Inventory', 'What depends on what?', 'System inventory'], ['Pilot', 'Does the approach work?', 'Test notes'], ['Move', 'What is the sequence?', 'Runbook'], ['Verify', 'What proves completion?', 'Validation notes']], 'Record the criteria for moving forward before beginning a phase. This is an illustrative plan, not an executable migration.'),
        page('The runbook records the sequence and the reason for it. Keep recovery considerations with the step they relate to.', 'Runbook outline', ['Step', 'Purpose', 'Evidence'], [['Confirm inventory', 'Know the affected systems', 'Reviewed dependency list'], ['Review pilot', 'Understand the observed behavior', 'Pilot findings'], ['Follow move sequence', 'Keep the agreed order', 'Change notes'], ['Validate', 'Check the expected result', 'Recorded checks']], 'Actual commands, credentials, and environment-specific recovery procedures would belong in a controlled project.'),
        page('An inventory becomes more useful when relationships are visible. Keep the source and the unanswered questions beside each entry.', 'Example dependencies', ['Component', 'Depends on', 'Working note'], [['Application', 'Database + identity', 'Confirm connection settings'], ['Database', 'Storage + backup', 'Document recovery checks'], ['Reporting', 'Application data', 'Compare a sample report']], 'Use these entries to demonstrate organization. No actual system inventory is published here.')
      ]
    },
    review: {
      title: 'The quarter, with the story attached',
      intro: 'A report space that combines a clear narrative, charts, source notes, and discussion. Readers can follow a conclusion back to its assumptions.',
      facts: [['Period', 'January–March'], ['Data', 'Illustrative'], ['Deliverable', 'Review + narrative']],
      pages: [
        page('The illustrative series rises across the quarter. The report keeps interpretation and limitations next to the chart.', 'Read the example series', ['Month', 'Illustrative index', 'Context'], [['January', '52', 'Starting point'], ['February', '67', 'An increase in the example'], ['March', '86', 'Highest point in the series']], 'These values are invented to show how a chart and its explanation can live on the same page.'),
        page('A useful outline connects the main argument to supporting material. Each section has a clear job for the reader.', 'Narrative outline', ['Section', 'Purpose', 'Supporting material'], [['Overview', 'Explain the main finding', 'Quarter chart'], ['What changed', 'Give the result context', 'Monthly notes'], ['Questions', 'Separate certainty from uncertainty', 'Discussion'], ['Next review', 'Name what to revisit', 'Working notes']], 'Keep the conclusion proportionate to the evidence. A visually clear chart still needs context.'),
        page('The workbook and its assumptions stay with the report. Readers should be able to see where an example number came from.', 'Workbook guide', ['Area', 'Contents', 'Reading note'], [['Inputs', 'Monthly example values', 'No live business data'], ['Summary', 'Quarter-level view', 'Same units throughout'], ['Notes', 'Assumptions and definitions', 'Read before comparing']], 'A source is part of the project’s knowledge, not a disconnected file to hunt for later.')
      ]
    },
    website: {
      title: 'Morrow · website notebook',
      intro: 'The site preview sits alongside its structure, content, and design decisions. A project can hold the thing we are making and the thinking that shapes it.',
      facts: [['Direction', 'Warm + understated'], ['Structure', 'Collection · story · contact'], ['Files', 'Folder attached']],
      pages: [
        page('A quiet storefront for everyday objects. The preview explores the visual direction while the notes explain how the page should read.', 'The page, section by section', ['Section', 'Purpose', 'Content direction'], [['Opening', 'Establish the feeling', 'A short promise + hero object'], ['Collection', 'Help people browse', 'Useful names and clear details'], ['Our story', 'Explain the approach', 'Materials, process, people']], 'The preview is a design example. It has no checkout, product inventory, or live business behind it.'),
        page('The site map connects pages to visitor questions. Keep the navigation simple enough that the structure explains itself.', 'Pages and purpose', ['Page', 'Visitor question', 'Related material'], [['Home', 'What is Morrow?', 'Opening copy + objects'], ['Collection', 'What can I explore?', 'Product information'], ['Our story', 'How is it made?', 'Materials + process'], ['Contact', 'How do I get in touch?', 'Contact information']], 'Use the same names in navigation, content notes, and conversations to keep the project coherent.'),
        page('Source files, copy, and design notes are different parts of the same work. The folder adds capabilities without creating another workspace.', 'Working material', ['Material', 'Role', 'Connected to'], [['Page structure', 'Content order', 'Site map'], ['Styles', 'Type, spacing, and color', 'Design direction'], ['Content notes', 'Words and image descriptions', 'Page preview']], 'Open the project sources to see how a file and its related conversation remain connected.')
      ]
    },
    studio: {
      title: 'Hello, Neighbor · brand field guide',
      intro: 'A small brand wiki: visual direction, the brief behind it, language, and reusable assets. The identity becomes a system people can understand and use.',
      facts: [['Character', 'Warm + curious'], ['Voice', 'Plainspoken'], ['Palette', 'Plum · clay · sage']],
      pages: [
        page('The moodboard is the starting point. The notes turn an attractive composition into a shared visual language.', 'The visual language', ['Element', 'Choice', 'How to use it'], [['Color', 'Plum with warm neutrals', 'Give key moments emphasis'], ['Typography', 'Expressive headings, quiet body', 'Keep longer passages readable'], ['Shape', 'Simple, friendly forms', 'Repeat a few recognizable motifs']], 'Let the identity feel welcoming. Leave enough space for the content to breathe.'),
        page('The brief makes the intent explicit so future choices have something to return to. Keep useful examples beside abstract adjectives.', 'From intention to expression', ['Intention', 'What it sounds like', 'What it looks like'], [['Welcoming', 'Come on in', 'Open layouts + warm color'], ['Curious', 'What will you discover?', 'Unexpected but simple details'], ['Clear', 'Say the useful thing first', 'A strong reading order']], 'A friendly brand still needs clear information. Use the personality to support the message.'),
        page('A reusable identity needs more than a logo file. Keep usage notes, color values, and examples with the assets.', 'Asset library', ['Asset', 'Variant', 'Usage note'], [['Wordmark', 'Light + dark', 'Preserve clear space'], ['Palette', 'Plum, clay, sand, sage', 'Check contrast in context'], ['Type sample', 'Heading + body pairing', 'Keep a consistent scale'], ['Motif', 'Simple star form', 'Use sparingly for emphasis']], 'These example assets illustrate a connected brand reference, with the decisions behind each one close at hand.')
      ]
    },
    podcast: {
      title: 'Small Things · episode notebook',
      intro: 'An audio project can have a readable home too: the episode shape, transcript excerpts, show notes, cover direction, and related conversations.',
      facts: [['Episode', '01'], ['Theme', 'Noticing the everyday'], ['Format', 'Conversation + reflection']],
      pages: [
        page('The episode map makes the conversation easier to navigate. The waveform is illustrative; the chapter notes explain the story.', 'Episode chapters', ['Chapter', 'Focus', 'Working note'], [['Opening', 'A small observation', 'Begin with a concrete scene'], ['Conversation', 'Why we miss familiar things', 'Leave room for an example'], ['Takeaway', 'Something to notice tomorrow', 'End with an open invitation']], 'This is a visual audio notebook. No recording or playback is attached to this public concept.'),
        page('A transcript is a useful place to read closely, flag a passage, and connect a moment to the final show notes.', 'Excerpt notebook', ['Moment', 'Sample line', 'Editorial note'], [['Opening', '“I walked past it every day.”', 'Keep the scene specific'], ['Conversation', '“What changed was my attention.”', 'Connect to the central theme'], ['Closing', '“What might you notice tomorrow?”', 'A gentle closing question']], 'These lines are fictional draft excerpts, written for this example.'),
        page('The outline keeps the episode’s purpose visible while details evolve. Link each point to a chapter or useful excerpt.', 'Show-note outline', ['Part', 'Include', 'Connects to'], [['Introduction', 'The episode’s central question', 'Opening chapter'], ['Highlights', 'Two or three concrete moments', 'Transcript excerpts'], ['Reflection', 'A question for the listener', 'Closing chapter']], 'The cover, episode, and written notes should feel like parts of the same piece.')
      ]
    }
  };
})();
