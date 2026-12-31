import { step } from "./time";
const focus = [
  step("Setup", 300),
  step("Deep Focus", 1500, "sage"),
  step("Break", 300, "blue"),
];
export const pages = [
  [
    "",
    "Online Visual Timer",
    "Free Visual Timer for Classrooms & Focus | FreeVisualTimer",
    [step()],
    "How visual timers work",
    "The colored slice shows how much time remains. Each small tick represents a minute on the standard dial. Drag clockwise to add time or pick a preset.",
    "Why does 15 minutes fill a quarter?|One full turn represents an hour. For longer sessions the scale expands to fit.|Can I start without an account?|Yes. Choose a duration and press Start.|How do I hide the seconds?|Choose Hide Numbers below Start. The colored display keeps moving.|Can I use a projector?|Press F and mirror the window to your display.|What does Reset do?|It restores the selected step to its original duration.|Can I send my setup to someone?|Copy Share Link includes labels, colors and durations. Leave private details out.|Can I mute the alarm?|Select Silent for a visual cue at the end.|Will the timer work while asleep?|Keep your screen awake and the tab visible for timely alerts.",
  ],
  [
    "classroom-visual-timer",
    "Classroom Visual Timer",
    "Fullscreen Classroom Visual Timer for Smartboards",
    [
      step("Quiet Down", 120),
      step("Group Work", 900, "blue"),
      step("Clean Up", 180, "sage"),
    ],
    "From group work to clean-up",
    "Project the queue before class. Show students the green clean-up step and agree where materials go. Check visibility from the back row with F.",
    "How long is the whole lesson?|The three stages take 20 minutes.|Can I wait for students to settle?|Disable auto-advance before starting.|How do I extend group work?|Press +1 min during Group Work.|Can I reuse this lesson?|Save the queue on the classroom computer and load it before class.",
  ],
  [
    "adhd-visual-timer",
    "ADHD Visual Timer",
    "ADHD Visual Timer for Time Blindness & Task Initiation",
    [step("Launch", 300, "sage"), step("Focus", 1200, "blue")],
    "Make the first action small",
    "Use Launch to open one file or clear a work surface. During Focus, keep only the colored dial in view. This is a time-management aid and provides no medical advice.",
    "Why begin with five minutes?|It gives preparation its own visible boundary.|Can I avoid ticking digits?|This starter opens with numbers hidden.|Will the switch make a sound?|The default here is a silent visual cue.|What if twenty minutes feels too long?|Select Focus and choose a shorter preset before returning to Launch.",
  ],
  [
    "visual-routine-timer",
    "Visual Routine Timer",
    "Visual Routine Timer for Transitions & Daily Tasks",
    focus,
    "Build a repeatable sequence",
    "Select each step and edit its name above the dial. For a morning routine try breakfast, packing and shoes. Give each activity its own color.",
    "How many stages fit?|Add up to twelve steps.|Can I make classroom stations?|Name each stage after a table and set equal durations.|Can I repeat a focus cycle?|Add another work and rest pair or restart after the last break.|Where are saved queues kept?|The last twenty distinct saves stay in this browser.",
  ],
  ...(
    [
      [
        "kids-homework",
        "Kids’ Homework Timer",
        15,
        "Homework",
        "Pick a single worksheet. Let the child choose a color and use the last block to pack away pencils.",
        "What does one block mean?|Each of ten blocks lasts 90 seconds in this preset.|Can a child set it by touch?|Switch to Disk and drag the edge.|What if homework ends early?|Pause and review the work together.|How can I mark reading separately?|Add reading as a new queue step.",
      ],
      [
        "pomodoro-visual",
        "Visual Pomodoro Timer",
        25,
        "Focus",
        "Write down one outcome. Work until the dial empties, then step away for the green break.",
        "Does the rest start automatically?|Yes, after 25 minutes.|How long is one cycle?|Half an hour including rest.|Can I skip a rest?|Select Focus again and start another round.|How do I plan four cycles?|Append three more pairs to the queue.",
      ],
      [
        "exam-countdown",
        "Exam Countdown Timer",
        45,
        "Exam",
        "Confirm the official end time separately. Project the silent dial and reserve the final five minutes for checking answers.",
        "Can I run an hour test?|Choose 60m before starting.|Will a bell interrupt the room?|This page starts in silent mode.|Can I show the final minute?|Enable the one-minute warning for a visible cue.|How can I display the paper name?|Replace Exam above the dial with the subject.",
      ],
      [
        "study-focus",
        "Study & Deep Work Timer",
        50,
        "Study",
        "Close unrelated tabs. Set a checkpoint for the study block and use the ten-minute pause to stretch away from the desk.",
        "How much study fits in an hour?|Fifty minutes plus a ten-minute reset.|Can I pause for a question?|Press Space and resume when ready.|How do I split subjects?|Add a step for each topic in the queue.|Can I keep a thin time cue?|Choose Progress Bar for a horizontal view.",
      ],
      [
        "reading",
        "Quiet Reading Timer",
        20,
        "Quiet Reading",
        "Mark the opening page. Use the sage slice as a quiet reference and jot down a favorite line when the session ends.",
        "How much of the dial is green?|Twenty minutes occupies a third.|Can I finish a paragraph?|Add a minute before the end.|Can I use this at bedtime?|Choose dark mode and a silent ending.|How do I track pages read?|Record the last page on a bookmark. The timer tracks time only.",
      ],
      [
        "meditation-breathing",
        "Meditation & Breathing Timer",
        10,
        "Mindfulness",
        "Choose a comfortable seat and let your breath settle at its own pace. Hide digits and listen for the singing bowl.",
        "Does it pace each breath?|The dial measures the entire sitting.|Can I shorten my first sitting?|Pick 3m or 5m.|How can I preview the bowl?|Switch sounds and select Gentle Singing Bowl again.|Can I end without sound?|Use the silent option and keep the dial in sight.",
      ],
    ] as const
  ).map(([slug, name, m, label, guide, faq], i) => [
    "timers/" + slug + "-timer",
    name,
    name +
      " for " +
      [
        "Kids & Families",
        "Focused Work",
        "Silent Exams",
        "Long Sessions",
        "Books & Study",
        "Quiet Time",
      ][i] +
      " | FreeVisualTimer",
    [
      step(label, m * 60, i === 4 ? "sage" : "coral"),
      ...([1, 3].includes(i)
        ? [step("Break", i === 1 ? 300 : 600, "sage")]
        : []),
    ],
    "Plan your " + label.toLowerCase() + " session",
    guide,
    faq,
  ]),
  ...[5, 10, 15, 20, 25, 30].map((m, i) => [
    "timers/" + m + "-minute-visual-timer",
    m + " Minute Visual Timer",
    m +
      " Minute Visual Timer for " +
      [
        "Quick Cleanups",
        "Writing Sprints",
        "Class Stations",
        "Daily Practice",
        "Focus Sessions",
        "Team Meetings",
      ][i] +
      " | FreeVisualTimer",
    [step("", m * 60)],
    ...[
      [
        "A quick clean-up",
        "Assign a shelf to each group. When the coral slice reaches one tick, check the floor and return to seats.",
        "How many ticks start the cleanup?|Five small marks.|How do I signal inspection?|Enable the one-minute warning.|Can two teams take turns?|Build two five-minute steps.|What fits in the last minute?|Check for loose materials.",
      ],
      [
        "Write a rough draft",
        "Choose one prompt and keep typing until the slice disappears. Leave editing for another round.",
        "How long is each writing block?|In Blocks view each lasts one minute.|When should I wrap up?|A 20% warning leaves two minutes.|Can I name the prompt?|Enter a short title above the timer.|How do I start revision?|Reset and rename the task.",
      ],
      [
        "Rotate classroom stations",
        "Display the station name in fullscreen. Allow the last three minutes for recording results and moving tables.",
        "How many stations fit an hour?|Four equal rounds.|Which warning signals movement?|Choose 20% for three minutes.|Can I color code tables?|Give each queue stage a different accent.|How do I hold the rotation?|Turn off automatic advancement.",
      ],
      [
        "Practice a new skill",
        "Spend four minutes warming up. Repeat one exercise slowly and finish with a short note about tomorrow’s goal.",
        "How many sessions fit an hour?|Three without breaks.|Can I time warm-up separately?|Make a four-minute custom step.|What does half a session look like?|Ten minute marks remain.|How do I reduce clock watching?|Hide the digits during practice.",
      ],
      [
        "Protect a focus session",
        "Choose a deliverable and put messages aside. Use the last five minutes to save work and write down the next action.",
        "How do I mark the final five?|Set the percentage warning.|Is a break included here?|This preset ends after work.|Can I add recovery time?|Open the Pomodoro timer for a paired break.|How long is each calm block?|Two minutes and thirty seconds.",
      ],
      [
        "Keep a meeting on time",
        "Share the bar and divide the agenda into three ten-minute topics. Use the final minute to confirm who owns each action.",
        "Where does the disk start?|At the half-hour mark.|Can I separate agenda items?|Create three ten-minute queue steps.|What if discussion runs over?|Add a minute with the extension button.|How do I show time without a sound?|Project the bar and select Silent.",
      ],
    ][i],
  ]),
  ...[
    [
      "about",
      "About FreeVisualTimer",
      "How the Disappearing Dial Works",
      "FreeVisualTimer turns elapsed time into a change in area. A quarter circle can show fifteen minutes without requiring mental subtraction. We built the disk for shared classrooms, the strip for wide screens and blocks for predictable transitions.",
    ],
    [
      "contact",
      "Contact FreeVisualTimer",
      "Teacher Requests and Feedback",
      "Email hello@freevisualtimer.com with feature requests or issues. Tell us your device, browser, timer view and what happened. Teachers can describe a classroom routine without sharing student names or personal information.",
    ],
    [
      "privacy-policy",
      "Privacy Policy",
      "Storage and Cookie Choices",
      "The countdown runs in your browser. Preferences, routines and consent stay in local storage. Share links contain the task text and may appear in hosting logs and browser history. Avoid sensitive labels. With Accept, configured Google Analytics 4, Microsoft Clarity and Google AdSense may use cookies and device identifiers for usage measurement, session replay and ads. Campaign tags stay in session storage. Essential Only disables optional scripts. Use Cookie settings to change your choice and clear site data to remove local saves and cookies.",
    ],
    [
      "terms",
      "Terms of Use",
      "Visual Timer Conditions",
      "Use FreeVisualTimer for personal time management and classroom activities. It offers no diagnosis or medical advice. Browser suspension, muted devices or power loss can delay alerts. Use a separate clock for critical deadlines. The utility is provided as available without guarantees. Share only content you have permission to distribute.",
    ],
  ].map(([slug, name, title, guide]) => [
    slug,
    name,
    name + " | " + title + (name.includes("FreeVisualTimer") ? "" : " | FreeVisualTimer"),
    [],
    title,
    guide,
    "",
  ]),
] as [
  string,
  string,
  string,
  ReturnType<typeof step>[],
  string,
  string,
  string,
][];
