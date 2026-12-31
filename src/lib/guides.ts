type Guide = {
  heading: string;
  steps: string[];
  settings: string[][];
  answers: string[];
};
function guide(content: string): Guide {
  const [heading, a, b, c, d, e, ...answers] = content.trim().split("\n");
  return {
    heading,
    steps: [a, b, c],
    settings: [d, e].map((row) => row.split("|")),
    answers,
  };
}
export const guides: Record<string, Guide> = {
  "": guide(`
Choose a display for the job
Try a short rehearsal before timing a real task. Type “Sort the mail” above the dial, choose five minutes and press Start. Watch the edge move toward twelve. If the narrow slice is hard to see across a room, switch to Progress Bar while it runs. The bar uses its entire width for the five minutes you picked.
Match the display to the question you want to answer. The disk shows how many minutes fit before a deadline. The bar shows what fraction of this particular task remains. Calm Blocks divides the same interval into ten equal pieces. For a ten minute task, each piece gives you a minute to finish one small action.
Decide what happens at zero before you begin. For mail, place anything unfinished in a tray and write down when you will return. If sorting and replying need separate limits, open Routine Queue and give each activity a name and a duration. Save the sequence after trying it once.
Shared desk|Disk with digits|Soft Classroom Bell with a one minute warning gives partners time to swap notes.
Short solo task|Progress Bar|Choose Silent and turn warnings off when the screen stays in view throughout.
Try comparing the 15m and 30m presets before starting to see the difference in area.
A saved routine stays in this browser, so copy a link if you plan to switch devices.
The minute marks around the disk remain available for an occasional check.
Enter fullscreen after selecting the right display in your computer settings.
For a fresh duration, pick another preset before you restart.
Open the link yourself to check the starting step before sharing.
Check the sound selector again on a shared computer.
Background tabs can also delay alerts. Use an independent alarm for important deadlines.
`),
  "classroom-visual-timer": guide(`
Run a twenty minute group lesson
Before students arrive, place a question card, a sheet of paper and a marker at each table. Put the timer where students can see it without turning away from their partners. Ask someone at the furthest desk to read the task name. If the projector washes out the colored slice, try the dark display and compare again.
Start Quiet Down once everyone has a seat. In the first two minutes, have each table choose a reader and a recorder. When Group Work appears, the reader explains the prompt and everyone offers one idea. Ask the recorder to circle the strongest example when three minutes remain in the blue stage.
Use the green stage for returning materials. The reader collects cards, the recorder puts the answer sheet in a tray and everyone else checks the floor. Give one closing instruction while the timer still shows Clean Up. After class, ask which transition took longest and adjust that step before the next group arrives.
Busy activity tables|Progress Bar|Use Soft Classroom Bell and a 20% warning so groups can finish the sentence they are discussing.
Quiet partner work|Disk with digits|Choose Silent and leave warnings off. Point to the task label when partners should exchange roles.
Allow extra time outside the queue to hand out equipment or demonstrate a new activity. The first two minutes are for settling at tables.
Wait until every table has a reader, then use Next step to start the discussion together. This also works when demonstrations vary in length.
Use the extension while the countdown is running. Selecting a step again resets its time, so avoid clicking the stage name during a discussion.
If another teacher uses a different computer, send a share link with generic group names. Have them test the sound on their own speakers.
`),
  "adhd-visual-timer": guide(`
Start with one action you can see
Suppose the task on your list says “finish report.” Replace Launch with “Find last week’s figures.” Put a blank document beside the source file and start the green step. Your only decision during these five minutes is which figures belong in the document. If you finish early, use the remaining time to write a heading.
Give the blue step a stopping point you can recognize, such as “Draft three observations.” Keep a scrap of paper next to the keyboard. If you remember an unrelated errand, write two words on the paper so you can come back to it later. Leave the report open and return to the next observation.
When the color disappears, mark the line where you stopped. Compare what fit into the session with what you expected to finish. If finding the figures took most of the available time, name that search as a separate task tomorrow. Keep the first action small enough that you know where to put your hands when you sit down.
Quiet start|Sage disk with numbers hidden|Keep Silent selected and warnings off for a single visual change between preparation and writing.
Looking away often|Calm Blocks|Try Warm Marimba at low volume and a 20% warning to leave four minutes for closing notes during Focus.
Try a different action if the first one depends on someone else. For example, list the missing figures while you wait for a reply.
Use Show Numbers briefly to check a deadline, then hide them again. You can also change the display without restarting the current step.
If you prefer a sound, preview it before starting. Disable automatic advancement if you want to choose when to move from preparation to work.
Try ten minutes for one paragraph. At the end, decide whether another paragraph fits before your next commitment or belongs in a later session.
`),
  "visual-routine-timer": guide(`
Work backward from a departure time
Imagine you need to leave at eight. Breakfast takes fifteen minutes, packing takes seven and shoes take three. Count back twenty five minutes, then allow another five for a missing folder or a slow start. That puts the first activity at seven thirty. The timer measures each interval once you press Start, so arrange a separate reminder for breakfast.
Adapt the three sample stages in order. Select Setup, replace its label with Breakfast and choose fifteen minutes. Rename Deep Focus to Pack bag and enter seven minutes under Custom. Change Break to Shoes and choose three minutes. Return to Breakfast before saving. Read the names aloud to check that each one describes an action everyone understands.
Run through the transitions once with automatic advancement turned off. Notice whether packing includes finding lunch and filling a bottle. If those jobs need a separate cue, use the last stage for filling the bottle and append Shoes with the plus button. Save the revised version and compare the total with your departure deadline.
Independent morning|Progress Bar|Choose Warm Marimba and a one minute warning to signal the last few bites before clearing breakfast.
Adult led transitions|Calm Blocks|Use Silent with warnings off. Start each stage manually when the next set of materials is ready.
If the sequence gets longer, split it at a natural stopping point. Save separate routines for leaving the house and arriving at school.
Give students a moment to read the new table name. Include walking time in each stage or wait to start until everyone is seated.
Check the order before pressing Start. Each additional pair adds its full duration, so reserve time for a longer pause between groups of cycles.
Clearing site data removes them. Keep a bookmark for routines you use every day and avoid putting anyone’s personal details in a shared label.
`),
  "timers/kids-homework-timer": guide(`
Turn a worksheet into three small jobs
Place the worksheet, pencil and eraser on the table before starting. Ask the child to point to the first question they recognize. Agree on a stopping rule together, such as “We will try the first row and put a star next to anything we want to ask about.” Leave the rest of the packet in the folder.
Use the first two blocks to read the directions and do one example together. For the next six blocks, let the child work independently or explain the steps aloud. If a question takes longer than expected, mark it and move along. Each block represents time available for work, so a difficult problem can take several blocks.
With two pieces left, invite the child to choose an answer to explain. Ask how they got there and which part they would like to show their teacher. Use the final piece to put the sheet back in the folder. If another assignment is waiting, stand up for a short break before choosing a new goal.
Working side by side|Calm Blocks without digits|Use Silent and turn warnings off. Point to the last two pieces when it is time to review.
Working across the room|Progress Bar|Choose Soft Classroom Bell with a one minute warning so an adult can come back for packing.
Try saying “two pieces for reading the directions” instead of asking the child to calculate seconds. Watch the first piece fade together before working independently.
Show where the five and ten marks sit first. After the child picks a length, check the digits together before hiding them again.
Let the child choose whether to stop or use another minute to check a tricky answer. Keep the agreed finish time for the session.
Rename the existing stages for homework and reading, remove any unused sample steps and select the first activity again before pressing Start.
`),
  "timers/pomodoro-visual-timer": guide(`
Give work and recovery separate rules
Choose a unit of work that leaves evidence at the end of the first interval. For example, replace “work on website” with “write answers to three customer questions.” Put the questions on screen, open a blank draft and decide where to collect distractions. A sticky note beside the keyboard is enough for a short list.
Start the work interval with the first question already visible. Write a rough answer before opening reference material. If a message arrives, record the sender on your note and return to the unfinished sentence. At the five minute warning, review the draft for missing facts and leave a comment wherever you need a source.
When Break appears, stand up and move far enough from the screen to change what you are looking at. Refill a glass or walk to a window. Choose something you can leave immediately when the break ends. Back at the desk, read the comments and decide whether fact checking deserves another full work interval.
Writing at a desk|Disk with numbers hidden|Choose Gentle Singing Bowl and a 20% warning to reserve the last five minutes for a first review.
Moving during rest|Progress Bar|Choose Soft Classroom Bell with warnings off. Check that the bell carries to the place where you will stretch.
Keep automatic advancement checked for a continuous cycle. Switch it off if you need to finish saving a file before your rest begins.
Four full cycles occupy two hours. Leave extra space in your calendar for any longer pause you want between the second and third cycles.
If you regularly work through the green step, consider choosing the single 25 minute preset and planning a separate stopping point for rest.
Give each work step a specific outcome and use the same color for all breaks. Return to the first question before saving the sequence.
`),
  "timers/exam-countdown-timer": guide(`
Rehearse the display before handing out papers
Check the room from the left corner, the back row and any seat close to a bright window. Ask a colleague to read the digits from each position. Select fullscreen, silence device notifications and run a short trial with Custom set to ten seconds. Watch the finish cue and confirm that the projector stays on throughout.
Restore the authorized duration after the rehearsal. Write the official start and end times on the board and tell candidates which clock the proctor will follow. Explain what the visual warning means and when answers must stop. Start the countdown with the spoken instruction, after papers are ready and any separate reading period has ended.
Keep the proctor’s clock in view. If the display freezes or a cable comes loose, announce the remaining time according to the exam procedure. Have a second person restore the screen while supervision continues. Use a separate display for a group with a different finish time so that candidates always know which countdown applies to them.
Large examination hall|Disk with digits|Keep Silent selected. Use a one minute warning only if it matches the announcements allowed for the paper.
Projector with limited contrast|Progress Bar with digits|Choose Silent and disable warnings. Compare the empty track and fill from the most distant seat.
Verify the display reads 60:00 before the start signal. A full circle is expected for that duration and begins shrinking as soon as timing starts.
Check the sound menu after any rehearsal or device change. A silent timer cannot suppress unrelated alerts from messaging apps or the operating system.
A percentage warning on a 45 minute paper appears with nine minutes remaining. Use the independent clock for an exact five minute announcement.
Use a short subject and paper code that fits at the back of the hall. Keep student names and individual arrangements off the shared screen.
`),
  "timers/study-focus-timer": guide(`
Build a study hour around one hard question
Take a question from a past assignment and write it at the top of a blank page. Put your notes face down. For the opening ten minutes, sketch a solution from memory and put a small circle beside any step that feels uncertain. You now have a short list of places where checking a reference will be useful.
Spend the next thirty minutes testing the sketch. Open one reference at a time, compare its worked example with your attempt and explain any difference in the margin. If you find a second method, try it on the same numbers. Save interesting side questions on another sheet so they can become prompts for a later hour.
At the ten minute warning, close the reference and reconstruct the hardest step on clean paper. Write a question for your next session about anything that still needs work. Once the break begins, put the pencil down and leave the desk. When you return, check whether you can describe that step without reading the original explanation.
Solving on paper|Disk with visible minutes|Use Warm Marimba and a 20% warning. The final ten minutes are for checking your reasoning without notes.
Studying in a library|Progress Bar|Select Silent with a 20% warning and prop the screen beside the reference book where you can see it.
Allow an additional few minutes before the hour to collect books or download files. Starting with materials ready protects the entire attempt from interruptions.
Use the shortcut after leaving the task label field. Note the line you reached before stepping away so you can resume at the right calculation.
For two short topics, try two equal 25 minute steps followed by a ten minute break. Each warning is relative to its own stage.
Keep the timer in a narrow window alongside your notes. Check that the bar and remaining digits both fit before you begin working through examples.
`),
  "timers/reading-timer": guide(`
Make room for an uninterrupted chapter
Pick the book and find your place before pressing Start. Put a slip of paper inside the cover for words or questions you want to return to. For shared reading, choose a point where each reader can hand over naturally, such as a scene change or the start of a new page with dialogue.
Spend the opening minutes recalling what happened just before the bookmark. Read forward without stopping to look up every unfamiliar word. If one matters to the story, note its page number and keep going until you reach the end of the paragraph. Decide from the surrounding sentences whether you still need to check it.
For a reading circle, reserve the final four minutes for a quiet response. Invite readers to find a line that changed their picture of a character or setting. Each person can mark a page to share later. For solitary reading, turn off the warning and use the whole interval for the book, saving the note for after zero.
Independent reading|Sage disk without numbers|Select Silent with warnings off and place the screen beyond the edge of the book for an occasional glance.
Reading circle|Calm Blocks|Try Warm Marimba and a 20% warning. The final two blocks give readers time to find and mark a passage.
The green area reaches the ten minute mark halfway through. If you prefer to see a full shape at the start, switch to the bar.
For a fixed classroom schedule, stop at the nearest sentence and slide the bookmark under the next line so the starting point is easy to find.
Dim the device separately if the page still looks bright. Keep a paper bookmark ready so there is no need to reopen the screen after finishing.
For books with illustrations or very short pages, a brief note about the last event may be more useful than comparing page totals across evenings.
`),
  "timers/meditation-breathing-timer": guide(`
Set up a quiet ten minute sitting
Place the screen on a stable surface where you can see it without holding it. Choose a seat and decide whether you want to look at the dial or close your eyes. Preview the sound from the seat you will use. A volume that seems gentle across a room can feel quite different beside a cushion.
Start by noticing where your feet meet the floor and where your hands rest. Let the first minute pass without trying to count breaths. If you want a point of attention, choose an ordinary sensation such as air passing the tip of your nose. When you notice a sound outside, return to that sensation whenever you are ready.
Leave space for a gradual ending. With the one minute warning enabled, look around the room and notice the light before standing. If you prefer to keep your eyes closed, let the bowl mark the end and take a few moments afterward. For a group sitting, agree who will speak first so everyone knows what follows the tone.
Eyes closed|Disk with numbers hidden|Choose Gentle Singing Bowl and leave warnings off. Check that your audio is playing through the intended speaker.
Shared quiet space|Calm Blocks|Select Silent with a one minute warning. Keep your gaze soft and let the last block signal the transition.
There is no prescribed length for an inhale or exhale. The colored area tells you how much of the sitting remains regardless of breathing rhythm.
Try a shorter interval when sharing a room between activities. Include time before and after the countdown for getting seated and putting the space back in order.
Start at a low device volume and test from your usual position. If you change from headphones to speakers, listen again before beginning the sitting.
With the visual cue alone, leave the screen in front of you. A companion can also watch the countdown and quietly signal the finish to the group.
`),
  "timers/5-minute-visual-timer": guide(`
Clear a work area before the next activity
Point to one finished example before the timer starts. A ready art table might have brushes in the wash tub, caps on markers and a clear space for the next sheet of paper. Put a labeled container within reach of each group. Give one person the job of carrying supplies so everyone else can stay near their table.
Use the opening minute to collect loose items into the middle. During the next two minutes, sort them by destination and send the carrier to the supply shelf. At two minutes remaining, compare the table with your example. Decide which unfinished job can be done safely before the class moves and which supplies need an adult.
When the warning appears, switch from sorting to looking. Check under chairs, count the scissors and make sure the walkway is clear. At zero, have each group show a ready signal. If the same item keeps turning up late, move its storage container closer before the next lesson and see whether the trip takes less time.
Large art room|Progress Bar|Choose Soft Classroom Bell and a one minute warning. A full bar makes this short interval easy to see across tables.
Quiet desk reset|Calm Blocks|Choose Silent and disable warnings. Each pair of blocks gives you one minute for a separate drawer or pile.
That small slice can disappear against a bright wall. Switch to the bar without stopping the cleanup if students cannot tell how much color is left.
On this preset the percentage option also leaves one minute. Tell the class beforehand that the amber cue means checking the workspace rather than starting another trip.
Name the first stage for collecting and the second for returning supplies. Include a handover at the same tray so materials do not travel in opposite directions.
Leave spills or broken equipment for an adult to handle. If a table finishes early, ask the group to point out one item another team might overlook.
`),
  "timers/10-minute-visual-timer": guide(`
Get a first paragraph onto the page
Write one question at the top of your document. For a project update, try “What changed since Friday?” Put three facts underneath it and move the cursor to a fresh line. Set the task label to the intended reader, such as “Update for volunteers,” so the audience is visible each time you glance at the timer.
Give the first two minutes to a plain opening sentence and a list of details worth including. Spend the middle six turning those details into a paragraph. If you need to confirm a date or spelling, put a question mark in brackets and continue with the next sentence. Keep the draft window large enough to see the opening line.
When two minutes remain, read the paragraph once from the reader’s point of view. Add the next action and who will take it. Save the file with a recognizable name. Leave a short list of facts to verify before sending anything. If the draft ends mid thought, write a few words about where the next paragraph should go.
Writing alone|Calm Blocks|Choose Warm Marimba with a 20% warning so the last two pieces become a cue to write the closing sentence.
Group freewriting|Progress Bar|Try Silent with a one minute warning. Ask everyone to underline one sentence they would be willing to share.
Use the disappearing pieces to pace broad phases of writing. There is no need to finish a sentence or produce a fixed number of words in each piece.
If you tend to edit while drafting, turn the warning off and let the entire session run. Reserve another short interval for reading what you wrote.
Keep the full question inside the document if it is long. A couple of words above the dial can remind you of the intended audience or tone.
Try reading aloud during the second pass. Mark sentences where you lose the thread, then check the details you left in brackets during the first round.
`),
  "timers/15-minute-visual-timer": guide(`
Fit a hands-on investigation into a quarter hour
Set out a tray of objects, a ruler and a recording card at each station. Leave a completed sample where arriving students can see it. Choose a direction for moving around the room and show the class where to place finished cards. Run the clock only after everyone knows which table comes next.
Use three minutes for predictions. Ask partners to arrange the objects from shortest to longest without touching the ruler. Give them nine minutes to measure, record and compare. One student reads the scale while the other writes the result, then they exchange jobs. If their answers differ, have them check where the zero mark lines up.
As the last three minutes begin, ask students to circle the measurement that surprised them. Put the ruler back, mix up the objects and take the recording card to the next station. If the path between tables is crowded, release groups one at a time. Start the next round once the last group has reached its tray.
Hands-on stations|Disk with digits|Select Soft Classroom Bell and a 20% warning. The quarter circle shows the full round and the final three ticks cover movement.
Paired homework sprint|Calm Blocks|Choose Silent with a 20% warning. Trade notebooks for the last two blocks and check one answer together.
That calculation assumes movement happens inside each round. If you give separate instructions between tables, plan three complete rounds and keep extra time for the demonstration.
Ask groups to finish recording before they stand. A single visible cue can start the reset while the teacher controls when each table actually moves.
Match each color to a printed table sign and include the station name as well. Students can follow the written label if two colors look similar.
Use the pause to replace missing materials or explain an unexpected result. Give the next signal only after the incoming group has space to start.
`),
  "timers/20-minute-visual-timer": guide(`
Practice a difficult passage in four phases
Choose a short passage you can play from beginning to end in under a minute. Mark the first and last notes on the page and decide what you want to hear more clearly. For example, listen for an even gap between two chords. Place the display beside the music stand where it will stay visible while both hands are occupied.
Use the first two blocks to play a familiar pattern. Spend the next four on the awkward change, starting one beat before it and continuing one beat beyond. After each attempt, decide whether to slow down or try the same speed again. Keep the tempo steady enough to hear what changes between attempts.
With eight minutes left, put the passage back into its surrounding phrase. Play through without stopping for small slips. When four minutes remain, try one last complete run and pencil a reminder beside the most useful starting note. Tomorrow, begin there before listening to a previous recording so you can compare the two attempts fairly.
Instrument practice|Calm Blocks|Select Silent with a 20% warning. Each piece represents two minutes and the final pair marks time for a complete run.
Vocabulary rehearsal|Disk with digits|Use Gentle Singing Bowl and a one minute warning. Put the hardest cards on top of the deck for tomorrow.
Leave room between sessions for changing materials and noting what to repeat. Two sessions with time to compare attempts can be enough for a single practice period.
Follow it with eight minutes of isolated work, four minutes in context and four minutes of review. Save the sequence once the proportions suit the exercise.
In the four phase plan, the halfway point falls during isolated work. Finish the current repetition before deciding whether the passage is ready to join the surrounding phrase.
Try looking over only when you reach a rest in the music. If even the changing color draws attention, turn the display slightly away from the stand.
`),
  "timers/25-minute-visual-timer": guide(`
Finish one piece of work before taking a break
For a single Pomodoro work block, choose a result you can inspect when the clock runs out. Suppose you have a spreadsheet of survey responses. Define the job as “Group the first thirty comments by topic.” Duplicate the sheet, name the new column and close the inbox before pressing Start. Leave the original responses untouched.
Give the first five minutes to reading a handful of rows and choosing a few broad categories. Spend fifteen minutes labeling the next responses. If a comment fits several topics, flag it and keep moving. Avoid changing your entire category list halfway through the task. Write possible changes in a separate note for the review.
At the warning, filter for flagged comments and decide which ones need a second opinion. Save the file and record the last row you checked. If you finish the batch early, review a sample for consistency. When time runs out, step away before opening another batch. Use the last row number to estimate how much will fit next time.
Detailed screen work|Progress Bar|Try Warm Marimba with a 20% warning. Keep the shrinking strip beside the sheet and begin review when one fifth remains.
Shared office|Disk with numbers hidden|Choose Silent and a one minute warning. Keep the filename visible so you can confirm the correct copy was saved.
Leave that warning enabled when comparing several batches. Using the same review window helps you judge how many rows you can handle in the working portion.
This makes it useful before a meeting or appointment. Allow time outside the countdown to close your laptop, move rooms or prepare for the next commitment.
If you prefer a flexible pause, choose a separate five minute timer when you leave the desk. Decide on a return time before checking messages.
The first two blocks cover setup and the last two cover review in this example. The six in between give you fifteen uninterrupted minutes for the main task.
`),
  "timers/30-minute-visual-timer": guide(`
Leave a meeting with an agreed decision
Write the decision the group needs to make above the timer. “Choose a workshop date” gives everyone a clearer finish line than “Planning.” Ask one person to keep notes and another to watch time. Put the possible dates, room availability and any fixed constraints on screen before inviting people to compare their options.
Give the first ten minutes to facts. Ask each person to name one constraint that would rule out a date. During the next ten, narrow the list to two choices and discuss the tradeoffs. If a new topic comes up, add it to a separate list with a name beside it so someone can follow up afterward.
Use the final ten minutes to choose a date, identify a backup and assign the room booking. Read the decision aloud while everyone can still correct the notes. If agreement depends on a missing answer, decide who will get it and by when. Close with a short recap that someone who missed the meeting can understand.
Remote planning call|Progress Bar|Select Silent and a 20% warning. With six minutes remaining, move from debating the options to confirming the decision in writing.
In person roundtable|Disk with digits|Choose Soft Classroom Bell and a one minute warning. Give the note taker the final minute to read back assignments.
The edge reaches twenty after the first topic and ten after the second. Point out those two landmarks so presenters know when to hand over.
Name them Facts, Options and Decision. Use automatic advancement for a firm schedule or wait between stages if a different presenter needs to share a screen.
Check that everyone can stay before extending the meeting. If the end time is fixed, record the unresolved point and arrange a smaller follow up with the people involved.
Share the timer window and confirm a remote participant can see the empty part of the track. Leave a separate notes document available for recording the final agreement.
`),
};
