# -SpeakFlow-a-voice-first-project-workflow-builder


The concept: You talk through a project the way you'd brief a colleague, and a team of AI agents turns it into a structured workflow with phases, tasks, owners, dependencies, timelines, and risks. You refine it by voice, then push it to your tools.

How it works

You say something like: "We're launching a mobile app in 10 weeks. Two developers, one designer, and a part-time QA. We need auth, payments, and a dashboard."

A pipeline of specialized agents handles it:

Listener agent: transcribes speech and extracts goals, constraints, team, deadlines, and tech stack.
Clarifier agent: asks short follow-up questions out loud, such as "Is payments using a third-party provider like Stripe?" or "Any hard launch date?"
Planner agent: breaks the project into phases, epics, and tasks.
Dependency and scheduling agent: orders tasks, finds the critical path, and assigns time estimates based on team capacity.
Risk agent: flags problems like "QA is only part-time, so testing could bottleneck weeks 8 to 10."
Integration agent: exports the workflow to Jira, Asana, Notion, Trello, or a calendar.
Voice editing

After the first draft, you keep talking to it:

"Move design review before development starts."
"Split the payments task into backend and UI."
"What happens if the designer is out for a week?"
"Read me the critical path."

The agents update the workflow, re-run scheduling and risk checks, and confirm the change aloud ("Done. Launch date shifts by 3 days.").

Key features
Live visual canvas: a flowchart or Gantt view updates in real time while you speak.
Human-in-the-loop checkpoints: agents never push to external tools without your spoken approval.
Templates and memory: it learns your team's habits, such as sprint length and review steps, and reuses them.
Meeting mode: it listens to a planning meeting and drafts the workflow from the discussion, with action items per speaker.
Scenario simulation: "What if we cut the dashboard?" generates an alternate plan side by side.
