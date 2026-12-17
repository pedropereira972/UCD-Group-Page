// Edit this list to update the "Week by week" timeline.
// status: "done", "current" or "upcoming".
// badges: optional extra labels next to the title, e.g. deadlines.
// updates: optional posts for that week. Line breaks in `body` are kept.
const WEEKS = [
  {
    week: "Week 0",
    dates: "26–30 Oct",
    title: "Brief released",
    description: "Form teams; pick your practice, place and access to participants.",
    status: "done",
  },
  {
    week: "Week 1",
    dates: "2–6 Nov",
    title: "Research plan",
    description:
      "Practice, users, other actors, fieldwork plan. Autoethnography, traveller booklets, stakeholder interview.",
    status: "done",
    badges: ["Website due Sun 8 Nov"],
    updates: [
      {
        date: "Nov 5",
        title: "Research plan week 1",
        body: `In this lab, we choose the four dimensions for the project:

Dim 1. Mobility practice
Leisure and night-time trips
Dim 2. Mode
Public transport (Metro, bus, train, ferry) + combinations of modes
Dim 3. User group
Students and university staff (specifically students)
Dim 4. SID dimensions
Practices & Routines + Relationships & Commons`,
      },
    ],
  },
  {
    week: "Week 2",
    dates: "9–13 Nov",
    title: "Research synthesis",
    description:
      "Personas, trip/journey maps showing where decisions and impacts happen, and a system map.",
    status: "done",
    badges: ["Lab assessment 1"],
    updates: [
      {
        date: "Nov 11",
        title: "Fieldwork done",
        body: `Interviews: 12 travellers with the Your Journey booklet, 3 per member, all with signed consent (see Interviews).
Stakeholders: two bus drivers (8 and 12 years of experience), an Uber driver and a taxi driver (see Stakeholders).
Travel diaries: all four members' night trips are on the Night trips page.
Next: the synthesis (personas, scenarios, CI models).`,
      },
    ],
  },
  {
    week: "Week 4",
    dates: "23–27 Nov",
    title: "Synthesis, prototypes and first tests",
    description:
      "CI models, our concept (Night Shuttle Vote), a paper and an interactive prototype, each tested with students.",
    status: "done",
    updates: [
      {
        date: "Nov 25",
        title: "Two prototypes, two Wizard of Oz tests",
        body: `CI models: a flow and a cultural model for each of the 12 students, combined into one of each (see CI models).
Round 1 (23 Nov): paper prototype, tested with 3 students. 2 of 3 found another way home when the shuttle didn't run.
Round 2 (25 Nov): interactive prototype, tested with 2 students. Showing the route fixed the "where does it stop?" problem, but the backup options were dead ends: 0 of 2 got home in the app.
Next: the high-fidelity prototype and its evaluation plan (see Prototypes and Wizard of Oz).`,
      },
    ],
  },
  {
    week: "Week 6",
    dates: "7–11 Dec",
    title: "Final prototype test",
    description: "High-fidelity prototype designed in Penpot, tested with students, then a usability questionnaire.",
    status: "done",
    updates: [
      {
        date: "Dec 12",
        title: "Round 3 results",
        body: `Wizard of Oz test (10–11 Dec): 4 students, all 12 tasks completed without help. When the shuttle didn't fill, 4 of 4 found another way home in the app.
Questionnaire (12 Dec): SUS score 90.6 out of 100 (8-item version), likelihood to use 4.5 out of 5, trust in sharing a car with verified students 4.5 out of 5.
Still to fix: 3 of 4 found the backup step right after voting confusing (see Wizard of Oz).`,
      },
    ],
  },
  {
    week: "Week 7",
    dates: "14–18 Dec",
    title: "Final delivery",
    description: "Final presentation with a video prototype and a demo of the final prototype.",
    status: "current",
    badges: ["Final presentation"],
    updates: [
      {
        date: "Dec 17",
        title: "Final delivery is online",
        body: `Video prototype, results, how the design changed across the three rounds, and the slides are on the Final delivery page.
The final prototype is also a working web app on the Prototypes page.`,
      },
    ],
  },
];
