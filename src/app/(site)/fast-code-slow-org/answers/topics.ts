export const base = "/fast-code-slow-org/answers";
export const origin = "https://itayfoyerstein.com";
export const topics = [
  {
    "title": "AI return on investment",
    "slug": "ai-roi",
    "prompt": "Our developers are faster. What did the company gain?",
    "source": "https://dora.dev/research/2025/dora-report/",
    "label": "DORA · State of AI-assisted Software Development",
    "items": [
      {
        "q": "How do I measure ROI from AI coding tools?",
        "a": "Pick one recurring job, such as resolving an integration issue. Compare the cost per accepted fix before and after adoption, including review and rework. Report customer wait alongside cost so a cheap fix that arrives late stays visible.",
        "why": "A faster task is valuable when the business can use the capacity it releases. The investment decision depends on what happened to the saved time and what quality the customer received.",
        "points": [
          "Define an accepted result with the team that receives the work.",
          "Include licenses, support, verification and unsuccessful attempts in the cost period.",
          "Keep realized cash benefits and estimates of future value in separate columns."
        ],
        "example": "Suppose a pilot costs $2,000 and removes $2,500 of invoiced contractor work during the same period. The net return is $500, or 25% of the investment, assuming no other costs changed.",
        "next": "Ask Finance to confirm which benefits actually appear in spending records. Document the assumptions behind everything else.",
        "measure": "Report net return alongside accepted fixes per week and customer time to resolution.",
        "table": [
          [
            "Illustrative calculation",
            "Value"
          ],
          [
            "Avoided contractor invoices",
            "$2,500"
          ],
          [
            "Pilot expense",
            "$2,000"
          ],
          [
            "Net benefit",
            "$500"
          ],
          [
            "ROI",
            "$500 ÷ $2,000 = 25%"
          ]
        ]
      },
      {
        "q": "Can I count saved developer hours as cash savings?",
        "a": "Count cash only when spending actually falls. If a team frees ten hours and uses them to clear a backlog, describe the extra work it finished. Keep that capacity gain separate from changes to the payroll.",
        "why": "The question for Finance is whether the released time can actually be redeployed. Ten scattered minutes across many people may be difficult to turn into a useful block of work.",
        "points": [
          "Identify which role saved time and whether that role limits a current commitment.",
          "Ask the manager to name the work that moved into the available capacity.",
          "Check whether another team absorbed additional review or support work."
        ],
        "example": "A team finishes routine updates earlier and uses Friday afternoons to retire old integrations. That may reduce future maintenance work, even though the current payroll remains unchanged.",
        "next": "Take one claimed saving from last month. Follow the calendar and backlog to find what changed as a result.",
        "measure": "Show hours released, hours productively reassigned and verified expenditure reductions as three separate figures.",
        "table": []
      },
      {
        "q": "What should a credible AI pilot compare?",
        "a": "Compare similar tasks with and without assistance. Rotate the people doing them, agree on acceptance tests up front and include failed attempts. Write down what would change your purchasing decision before looking at the results.",
        "why": "A credible comparison makes it possible to explain why the groups differed. Task difficulty, familiarity with the codebase and reviewer availability can all influence the apparent benefit.",
        "points": [
          "Agree on comparable task categories before assigning the work.",
          "Use a reviewer who applies the same criteria to both sets of results.",
          "Keep onboarding time visible so the initial trial and ongoing operating cost can be distinguished."
        ],
        "example": "Compare adding similar fields to two established reports. Give both teams the same acceptance examples and include the time needed to address review comments. Avoid giving one team an unfamiliar reporting engine.",
        "next": "Ask a skeptical engineering manager to identify the strongest alternative explanation for a positive result. Adjust the design accordingly.",
        "measure": "Compare elapsed time, human effort and defects per accepted task within each task category.",
        "table": []
      },
      {
        "q": "How long should we run the pilot?",
        "a": "Cover an entire journey from request through release and enough customer use to expose rework. If the pilot ends before a release window, report what you learned about coding and leave delivery impact open.",
        "why": "A calendar deadline can end the experiment before its most important outcome becomes observable. Choose the duration around the decision you intend to make and the cadence of the work.",
        "points": [
          "Include ordinary and difficult cases rather than accepting the first few demonstrations.",
          "Allow time for reviewers to return work and for customers to encounter problems.",
          "Set an end date for spending even when the business result will arrive later."
        ],
        "example": "A billing team releases monthly. A two-week trial can show whether test preparation got easier, but the team still needs a billing cycle to observe reconciliation work.",
        "next": "Write down which evidence will be available at each checkpoint. Narrow the decision if the final evidence arrives after renewal.",
        "measure": "Track completed cycles, cases still awaiting customer use and corrections discovered after the original trial.",
        "table": []
      },
      {
        "q": "How do we handle teams that volunteer first?",
        "a": "Ask volunteers which tasks they selected and which they avoided. Repeat the trial with a team that maintains older code. Report each result separately before deciding whether either represents the wider organization.",
        "why": "An early adopter may have better documentation, more enthusiasm or easier tasks than the teams that follow. Those differences matter when forecasting the effort needed to expand.",
        "points": [
          "Record baseline performance and the amount of support the pilot team received.",
          "Include work the volunteers declined and capture why they declined it.",
          "Ask a less experienced team to repeat the task using only the documented guidance."
        ],
        "example": "A team that maintains a well-tested service reports faster changes. A second group works on a legacy integration where acceptance depends on a specialist. The two groups may need different rollout plans.",
        "next": "Invite the second group to choose a representative task before showing them the volunteer results.",
        "measure": "Compare the change from each team’s own baseline, training effort and frequency of specialist intervention.",
        "table": []
      },
      {
        "q": "AI adoption is high. Why is ROI still unclear?",
        "a": "Seat activity shows who used a tool. To assess value, take one heavily used workflow and trace its output into a customer action. Which users could do something sooner, and what did that change cost?",
        "why": "A usage target can be met even when teams apply the tool to work that would never have been funded on its own. Start by asking which commitment justified the original purchase.",
        "points": [
          "Separate required production work from exploration and optional cleanup.",
          "Look for the next person in the workflow and ask what changed for them.",
          "Inspect a case where usage was high but the business result was disappointing."
        ],
        "example": "Developers use an assistant daily to generate migration scripts. Operations still validates each migration manually, leaving customer onboarding dates unchanged. The next test could address validation rather than increasing tool usage.",
        "next": "Bring a recent onboarding case to the renewal meeting and identify the last step that determined the customer date.",
        "measure": "Track active seats alongside accepted migrations and time from contract signature to first use.",
        "table": []
      },
      {
        "q": "What if AI improves quality but costs more?",
        "a": "Estimate the cost of the defects the team expects to prevent. Label that estimate explicitly. Compare it with observed support cases and rework after release, then revisit the premium you agreed to pay.",
        "why": "Quality improvements matter most when they change a concrete consequence. A minor formatting correction and an avoided customer outage deserve separate treatment in an investment review.",
        "points": [
          "Group defects by customer impact and the effort needed to resolve them.",
          "Compare similar release volumes so a quiet month does not distort the comparison.",
          "Test the decision against both conservative and optimistic estimates of avoided work."
        ],
        "example": "Suppose additional review costs $600 per month and a typical correction takes $200 of staff time. Three avoided corrections would cover that premium if the estimates hold and no other costs change.",
        "next": "Have Support and Engineering review a sample of closed defects together and agree which ones the new process could plausibly prevent.",
        "measure": "Track repeat issues, correction hours and support contacts per release, with the uncertainty stated.",
        "table": []
      },
      {
        "q": "Should we renew every AI license?",
        "a": "Separate frequent users, occasional specialists and inactive seats. Ask each group for a recent task where the license mattered. Retain a specialist seat when its infrequent use justifies the cost, even if its activity chart looks quiet.",
        "why": "License management becomes easier once you know which capability each person needs. A team may depend on a specialized feature that a simple activity threshold would remove.",
        "points": [
          "Match each paid feature to an actual job and an accountable team owner.",
          "Check whether an existing tool already covers the same job adequately.",
          "Include the cost of switching and the availability of occasional access under your plan."
        ],
        "example": "A release engineer uses a premium feature only during a quarterly migration. Before cancelling, compare the renewal cost with the effort of performing the next migration without it.",
        "next": "Review a small group of upcoming renewals with managers. Agree on a date to reassess seats with no clear use case.",
        "measure": "Measure total subscription spend, seats with demonstrated value and delays caused by missing access.",
        "table": []
      },
      {
        "q": "How do I challenge a vendor’s productivity claim?",
        "a": "Ask what participants built, who reviewed it and when the clock stopped. Compare that endpoint with your own. A benchmark ending at a working prototype leaves the cost of production acceptance unanswered.",
        "why": "A benchmark can be accurate within its original setting and still offer little guidance for your purchase. The useful question is how closely its constraints resemble your own.",
        "points": [
          "Ask whether the comparison included failed runs and time spent checking the result.",
          "Find out how familiar participants were with the task and their existing tools.",
          "Request the distribution of outcomes so a few exceptional wins do not dominate the story."
        ],
        "example": "A vendor demonstrates a new service assembled from scratch. Your team spends most of its time changing an existing service while preserving customer-specific behavior. That difference changes what you need to test.",
        "next": "Give the vendor a sanitized maintenance exercise with agreed acceptance criteria and ask your own team to score the result.",
        "measure": "Record time to accepted change, revisions and assistance required from the vendor.",
        "table": []
      },
      {
        "q": "What would make me stop an AI rollout?",
        "a": "Set a limit on total cost per accepted change and a quality threshold before rollout. Pause expansion if either fails in comparable work. Investigate which task type caused the miss before withdrawing access across the company.",
        "why": "A stop rule protects the organization from expanding a weak use case simply because licenses have already been purchased. It also protects useful applications from being cancelled after an unrelated failure.",
        "points": [
          "Define which failures demand an immediate pause and which require investigation over several cases.",
          "Give a named manager authority to stop the specific workflow.",
          "Agree on the evidence needed to restart and who will examine it."
        ],
        "example": "An assistant handles routine documentation well but repeatedly changes the meaning of contractual language in release notes. Pause that category and retain the low-risk drafting workflow while the owner reviews examples.",
        "next": "Write a short decision record for the next expansion meeting. Include the fallback process and the cost of using it.",
        "measure": "Monitor threshold breaches, time to containment and successful repeat evaluations before restoring scope.",
        "table": []
      }
    ]
  },
  {
    "title": "Delivery and review",
    "slug": "delivery",
    "prompt": "The code is ready. Why is the customer still waiting?",
    "source": "https://dora.dev/guides/dora-metrics-four-keys/",
    "label": "DORA · Software delivery performance metrics",
    "items": [
      {
        "q": "Why is our roadmap slipping as coding gets faster?",
        "a": "Trace one missed commitment backward from customer access. Mark the last date each team could have acted. If earlier code would still have missed the same approval meeting, start by changing the approval window.",
        "why": "The schedule depends on the sequence of decisions and work that determines the earliest usable release. Faster implementation buys schedule flexibility only where the remaining steps can use it.",
        "points": [
          "Put actual timestamps beside requirements, code readiness, approval, deployment and access.",
          "Mark which steps ran together and which had to wait for a predecessor.",
          "Ask who controlled the first missed cutoff and what information they needed."
        ],
        "example": "A change finishes on Wednesday instead of Friday. Both dates fall after Tuesday’s customer migration window. The team gained two working days, but the account still waits until the following Tuesday.",
        "next": "Reconstruct one release with Product and Operations. Move the coding date backward on paper and recalculate the first possible customer date.",
        "measure": "Compare days from commitment to customer access and the share spent waiting for a decision.",
        "table": []
      },
      {
        "q": "How do I know if code review is the bottleneck?",
        "a": "Separate time waiting for a first response from time spent revising. Look at the oldest open requests and who can approve them. A queue concentrated around one specialist calls for a different remedy than repeated revisions across every team.",
        "why": "A long review interval can describe several different problems. Time spent clarifying an unclear requirement calls for a different investment from time waiting for a qualified person to open the request.",
        "points": [
          "Start the clock when the author considers the change ready, excluding drafts.",
          "Mark the first substantive review separately from automatic acknowledgments.",
          "Group requests by reviewer, risk and size before comparing them."
        ],
        "example": "A queue looks healthy at the median, yet every change touching billing waits for one engineer. The ordinary requests hide the delays affecting the most important customer commitments.",
        "next": "Open the five oldest requests with the team. Write one sentence for each explaining exactly what would allow it to move today.",
        "measure": "Track age of outstanding requests, time to first substantive review and rounds of revision for each group.",
        "table": []
      },
      {
        "q": "Should we set a review response deadline?",
        "a": "Try a response target for one class of change. Define a useful response as approval, a specific objection or a named next reviewer. Watch for empty acknowledgments that make the chart look better while work still waits.",
        "why": "A response deadline is useful when people can act on it without sacrificing careful review. It can become a distraction if reviewers interrupt important work to acknowledge every notification.",
        "points": [
          "Set different expectations for urgent repairs and routine changes.",
          "Make reviewer capacity visible and assign a backup for absences.",
          "Agree how authors should respond to a request for clarification."
        ],
        "example": "A team promises review within four working hours. Requests get an immediate emoji but sit until Friday. A scheduled review rotation gives authors a person to contact and reviewers a protected block of time.",
        "next": "Pilot the rotation on one service. Ask authors and reviewers where it created new interruptions before extending it.",
        "measure": "Compare time to a decision, total time to merge and corrections after release with the previous rotation.",
        "table": []
      },
      {
        "q": "What should we do about oversized AI pull requests?",
        "a": "Ask the author to separate behavior changes from cleanup and generated files. Give reviewers a short statement of what must remain true. If nobody can explain how to verify one part independently, reconsider the split.",
        "why": "Review size is partly a question of how many independent decisions the reader must reconstruct. A short change that mixes policy, data conversion and user interface behavior can still be difficult to assess.",
        "points": [
          "Ask for one sentence explaining the customer behavior that changes.",
          "Separate mechanical edits from decisions requiring domain expertise.",
          "Require examples showing what should happen before and after the change."
        ],
        "example": "A generated update renames fields throughout the repository while also changing how refunds are rounded. Reviewing the rounding rule alone makes it easier to compare the result against approved invoices.",
        "next": "Take the next large request and have its author propose a review order. Split it where separate acceptance is possible.",
        "measure": "Watch reviewer minutes, time waiting for clarification and the number of defects traced to misunderstood behavior.",
        "table": []
      },
      {
        "q": "How can we shorten a weekly release queue?",
        "a": "List changes that waited for the last window. Identify which genuinely needed coordinated rollout. Test a separate release path for one reversible change class, retaining the existing checks and a named rollback owner.",
        "why": "The release window may protect a real dependency such as a coordinated customer migration. Find the reason behind the queue before treating the calendar as wasted time.",
        "points": [
          "Separate changes that affect shared data from changes confined to one component.",
          "Identify who must be available if a rollout needs to be reversed.",
          "Ask which preparation can happen before the window opens."
        ],
        "example": "A copy update and a multi-account migration wait for the same Thursday meeting. The migration needs support coverage, while the copy update could follow a smaller approved process with the same content review.",
        "next": "Choose one low-impact category and agree on eligibility with the release owner. Run it through the existing checks on an earlier day.",
        "measure": "Track waiting days saved, emergency reversals and support workload for that category.",
        "table": []
      },
      {
        "q": "When is a feature really delivered?",
        "a": "Agree on an observable customer action. For a reporting feature, use the first successful export by an eligible account. Keep deployment, access and first use as separate dates so each team knows where to intervene.",
        "why": "Delivery dates carry different meanings in a customer conversation and an engineering review. The gap matters when someone makes a promise based on the wrong milestone.",
        "points": [
          "Specify which accounts qualify for the release and what permissions they need.",
          "Describe a successful outcome in language the customer would use.",
          "Separate availability from adoption when customers choose when to try a capability."
        ],
        "example": "An export is enabled for all administrators, but the analysts who prepare the monthly report lack access. Engineering can demonstrate the export while the buyer still relies on a manual spreadsheet.",
        "next": "Ask the account owner to name the intended user and demonstrate the task with representative permissions. Record any remaining dependency.",
        "measure": "Report time to availability, time to first successful use and the percentage of eligible accounts blocked by setup.",
        "table": []
      },
      {
        "q": "Why do urgent requests keep delaying planned work?",
        "a": "Review the last five interruptions. For each, name who accepted the urgency and what slipped. Give the next urgent request a visible tradeoff and a decision maker who can authorize that trade.",
        "why": "Urgency can hide a decision about whose commitment matters more. When the tradeoff is invisible, several people can believe their work still has the original delivery date.",
        "points": [
          "Separate incidents with immediate customer consequences from requests for preferential scheduling.",
          "Record which planned item lost capacity and who needs the revised date.",
          "Look for recurring requests that could be handled through a predictable service window."
        ],
        "example": "A sales demo request displaces integration testing twice in one month. A reusable demo environment might protect the next milestone better than asking engineers to estimate more precisely.",
        "next": "Review the interruption log with Sales and Product. Agree which requests can wait and who may authorize a change to the plan.",
        "measure": "Track interruption hours by cause, commitments displaced and the number of repeat requests for the same work.",
        "table": []
      },
      {
        "q": "Which dependency deserves executive attention?",
        "a": "Choose the one that could move a customer commitment and exceeds the teams’ authority. Ask for one precise decision, such as which integration gets the shared test environment first. Leave routine coordination with the teams.",
        "why": "Executive attention has value when the executive can make a choice that others cannot. A broad request to unblock a project gives the sponsor little information about the decision at stake.",
        "points": [
          "Show the date that will change if the dependency remains unresolved.",
          "Explain what the teams tried and where their authority ended.",
          "Offer two feasible options with the customer consequence of each."
        ],
        "example": "Two teams need the same migration specialist. One customer has a fixed cutover date while the other has room to move. The sponsor can choose which promise to renegotiate and who should communicate it.",
        "next": "Replace one red status item with a decision request that fits in a paragraph. Ask the sponsor to respond before the last useful date.",
        "measure": "Measure time awaiting executive choice and days of customer delay remaining after that choice.",
        "table": []
      },
      {
        "q": "How do I forecast delivery when reviews vary widely?",
        "a": "Group comparable work and show a typical review time alongside a slower case. Explain what made the slower case different. For a commitment that needs specialist review, use the relevant history when setting expectations.",
        "why": "A single average conceals how often a commitment falls into the slow end of the distribution. A useful forecast tells stakeholders what circumstances would move the date.",
        "points": [
          "Measure working time consistently across weekends, holidays and distributed teams.",
          "Separate first review from later rounds and include requests still open in your risk discussion.",
          "Name the uncertainty that could change the forecast most."
        ],
        "example": "Routine changes usually clear in a day, but a partner integration needs a reviewer who works on Tuesdays. A Wednesday submission should carry a different expectation even if the code is small.",
        "next": "Choose three upcoming commitments and classify their dependencies with the reviewer. Give Product a range and a date for updating it.",
        "measure": "Compare actual completion with the forecast range and investigate misses by dependency type.",
        "table": []
      },
      {
        "q": "How do we prevent a green sprint from hiding a late launch?",
        "a": "Close the sprint with two demonstrations. Show what the team completed and what a customer can now do. For any gap, record the remaining action, who owns it and the next date you will check.",
        "why": "A sprint review can show genuine progress while leaving the business commitment at risk. The person making a customer promise needs a view of everything remaining after implementation.",
        "points": [
          "Keep launch conditions visible alongside the stories that support them.",
          "Include provisioning, customer communication and required operational readiness in the walkthrough.",
          "Give unresolved conditions a latest useful date for intervention."
        ],
        "example": "All development tickets for single sign-on are closed. The customer still needs configuration instructions and a joint test with their administrator. Those items determine whether employees can sign in on Monday.",
        "next": "Ask someone outside the delivery team to complete the promised task in a representative account. Capture the first obstacle they encounter.",
        "measure": "Measure the gap between sprint completion and first successful customer use, grouped by the remaining obstacle.",
        "table": []
      }
    ]
  },
  {
    "title": "Decisions and ownership",
    "slug": "ownership",
    "prompt": "My managers own the work. Why do decisions come back to me?",
    "source": "https://www.atlassian.com/team-playbook/plays/daci",
    "label": "Atlassian · DACI decision-making framework",
    "items": [
      {
        "q": "Why does every decision escalate to the CTO?",
        "a": "Take the last escalation and ask the manager what would have happened if they had decided alone. Listen for unclear authority, missing information or fear of reversal. Each calls for a different conversation.",
        "why": "An escalation is often a rational response to the way the company handled the last difficult call. Before coaching confidence, examine what the organization taught the manager to expect.",
        "points": [
          "Ask who had the right to decide and who merely expected to be consulted.",
          "Identify any missing information that only you could access.",
          "Ask what happened the last time someone made a similar choice independently."
        ],
        "example": "A director asks for approval on every hiring priority because a previous decision was reversed in front of the team. The director may understand the priorities perfectly and still expect a public reversal.",
        "next": "Review the last escalation privately. Agree which part the director can decide next time and how you will handle disagreement.",
        "measure": "Count repeat escalations for the same reason and decisions delayed while the manager waited for you.",
        "table": []
      },
      {
        "q": "How do I delegate a decision without disappearing?",
        "a": "Name the decision, the limits and the point at which you want to hear about it. Ask the manager to repeat those terms using a real example. Schedule a review after the outcome is visible.",
        "why": "Delegation requires a clear boundary between support and approval. A manager who cannot tell the difference may continue waiting for permission even after you announce the transfer.",
        "points": [
          "Identify one category of decision and describe the outcome you expect.",
          "List exceptions that require consultation before acting and those that require notification afterward.",
          "Agree when you will review the result and what evidence to bring."
        ],
        "example": "A manager can reassign engineers within a team as long as the customer milestone holds. A change affecting another team’s commitment needs a separate discussion with that team’s owner.",
        "next": "Ask the manager to describe two borderline cases. Resolve differences in interpretation while the stakes are still low.",
        "measure": "Track decisions completed independently, interventions you initiated and the effect on the commitment the boundary was designed to protect.",
        "table": []
      },
      {
        "q": "Who decides when Product and Engineering disagree?",
        "a": "Identify the tradeoff first. A release date, a customer promise and a reliability exception may have different owners. Pick one approver for the disputed decision and give both teams a deadline for contributing evidence.",
        "why": "A disagreement often contains several decisions that belong to different people. Splitting them gives each person a legitimate way to contribute without allowing a disagreement to drift indefinitely.",
        "points": [
          "Ask Product to state the customer consequence of reducing scope or changing dates.",
          "Ask Engineering to identify constraints and feasible alternatives with their operational consequences.",
          "Agree who can accept the remaining business tradeoff within existing policy."
        ],
        "example": "Product wants a full launch before a conference. Engineering can support a limited cohort by then. The product owner chooses the cohort while the engineering owner retains responsibility for release readiness.",
        "next": "Write down the separate choices on a shared page. Have each owner confirm the choice they can make today.",
        "measure": "Measure time between the first documented disagreement and a decision both teams can execute, including any subsequent reopening.",
        "table": []
      },
      {
        "q": "What should an escalation include?",
        "a": "Ask for the decision needed, the recommended option, the cost of waiting and the latest useful response time. If the request lacks a recommendation, ask what the team would choose if you were away.",
        "why": "The recipient should be able to make a decision without reconstructing the entire project. The requester should retain ownership of execution once that decision arrives.",
        "points": [
          "Begin with the choice and the deadline rather than a chronology of meetings.",
          "Explain the practical consequence of each option for the affected customer or team.",
          "Distinguish facts already checked from assumptions the executive would be accepting."
        ],
        "example": "A team needs a specialist for two days. It recommends moving an internal migration by a week to preserve a customer launch. The sponsor can now evaluate a specific exchange of commitments.",
        "next": "Rewrite an escalation from your inbox in four sentences. Ask its author whether acting on the recommendation would actually unblock the team.",
        "measure": "Track follow-up questions before a decision, elapsed response time and cases still blocked after approval.",
        "table": []
      },
      {
        "q": "How can I tell whether I am overriding my managers?",
        "a": "Review your last three reversals. For each, identify a boundary the manager could have known beforehand. When the reason was personal preference, tell the manager explicitly whether they can make that choice next time.",
        "why": "Repeated reversals make formal delegation difficult to trust. The distinction worth investigating is whether you corrected a material risk, supplied new information or simply preferred a different implementation.",
        "points": [
          "Identify what the manager knew when making the original choice.",
          "Record whether you had previously communicated the constraint behind your objection.",
          "Ask whether you would have accepted the outcome if someone else had proposed it."
        ],
        "example": "A manager changes the rotation for customer support. You restore the previous schedule because it feels familiar, even though both satisfy coverage requirements. The team learns that scheduling still requires your approval.",
        "next": "At the next review, identify one decision you would personally make differently but can support. Explain why it remains within bounds.",
        "measure": "Compare manager-initiated approvals and executive reversals across the next few similar decisions.",
        "table": []
      },
      {
        "q": "Should two teams share ownership of an outcome?",
        "a": "They can share the goal. Give one person authority to resolve conflicts between their plans. Ask each team what it will deliver and who can renegotiate the interface when assumptions change.",
        "why": "Joint ownership works best when everyone understands what happens at the boundary. Problems surface when both teams meet their local targets while a customer waits for the combined outcome.",
        "points": [
          "Describe the outcome both teams can demonstrate together.",
          "Agree on the information or deliverable that crosses the boundary and how it will be accepted.",
          "Name the person who can change priorities when the plans conflict."
        ],
        "example": "The platform team delivers an API while the applications team finishes a screen against a mock. Neither owns the first successful transaction across both systems. Assigning an integration owner gives that milestone a home.",
        "next": "Schedule a short joint demonstration before the final release. Ask the teams to identify the first unresolved dependency together.",
        "measure": "Measure time from local completion to integrated success and the number of handoffs returned for clarification.",
        "table": []
      },
      {
        "q": "When should I step into a stalled decision?",
        "a": "Intervene when a decision crosses an agreed boundary or delay threatens a commitment the manager cannot renegotiate. State which exception brought you in. Hand the next ordinary decision back explicitly.",
        "why": "Stepping in too early can remove the manager’s chance to learn. Waiting too long can leave them carrying a business risk they lack authority to accept.",
        "points": [
          "Ask when the next delay will remove a viable option.",
          "Find out what the manager has already tried and what decision remains outside their scope.",
          "Choose the smallest intervention that restores the manager’s ability to act."
        ],
        "example": "A manager is negotiating access to shared infrastructure. When two customer contracts come into conflict, the CTO resolves the priority. The manager still arranges the schedule and communicates the plan.",
        "next": "Agree on an intervention threshold during your next one-to-one. Ask the manager to identify the first situation where it would apply.",
        "measure": "Review how often intervention restored local ownership and whether similar issues reached you again.",
        "table": []
      },
      {
        "q": "How do I make a decision stick after a meeting?",
        "a": "Write a sentence naming the choice, owner and condition for reopening it. Ask the people doing the work to describe what changes tomorrow. Different answers expose ambiguity while everyone is still available.",
        "why": "People can leave a meeting with the same words in their notes and different assumptions about what was decided. The clearest test is the first action each person intends to take.",
        "points": [
          "Record what the group explicitly ruled out as well as what it selected.",
          "Give the person implementing the choice an opportunity to challenge ambiguity.",
          "Describe the new evidence that would justify reopening the discussion."
        ],
        "example": "A leadership team agrees to focus on enterprise customers. Sales hears permission to promise custom integrations while Engineering hears a mandate to improve reliability. The implied work is very different.",
        "next": "Close the meeting by asking each function to name one action it will start and one it will stop. Reconcile conflicts immediately.",
        "measure": "Measure reopened decisions, time to the first agreed action and effort spent undoing conflicting interpretations.",
        "table": []
      },
      {
        "q": "What if a manager asks permission for everything?",
        "a": "Choose one reversible decision they already understand. Agree that they will inform you afterward. When they do, ask what they learned before offering a different solution. Your response sets expectations for the next decision.",
        "why": "A request for permission may be a request for protection. The conversation changes when the manager knows you will support a reasonable choice even if the outcome is imperfect.",
        "points": [
          "Ask what they expect you to add to the decision today.",
          "Check whether a policy or another executive still requires approval.",
          "Choose a small decision where the manager has enough context to act alone."
        ],
        "example": "A team lead asks before moving a retrospective because the VP attended the previous one. Agree that the lead owns the schedule and only needs to notify affected participants.",
        "next": "At the next request, ask for their proposed choice and reasoning. If it falls within scope, let them announce it and follow through.",
        "measure": "Count requests for advance permission in that category and review whether the team has adequate support when things go wrong.",
        "table": []
      },
      {
        "q": "How do I measure better delegation?",
        "a": "Track a recurring decision type for several cycles. Count how often the manager resolved it independently, how long it took and whether the result needed reversal. Check for decisions quietly deferred to avoid escalation.",
        "why": "Fewer escalations can mean better judgment, hidden delays or simple avoidance. A meaningful measure keeps the total number of decisions visible and checks what happened after the manager acted.",
        "points": [
          "Choose a repeatable decision type so complexity stays reasonably comparable.",
          "Record the decision date, who made the call and whether it held.",
          "Include pending items in the review so stalled decisions cannot disappear from the count."
        ],
        "example": "A director handles eight of ten staffing changes independently. Two requests remain untouched because they involve a difficult cross-team conversation. Reporting only the eight completed decisions would obscure the real coaching opportunity.",
        "next": "Review the complete list with the director, including the oldest open choice. Identify one authority gap to resolve.",
        "measure": "Compare independent decisions as a share of all eligible cases, pending age and reversals caused by missing context.",
        "table": []
      }
    ]
  },
  {
    "title": "AI agents and oversight",
    "slug": "agents",
    "prompt": "Which decisions can an agent make on its own?",
    "source": "https://www.anthropic.com/research/building-effective-agents",
    "label": "Anthropic · Building effective agents",
    "items": [
      {
        "q": "When should an AI agent ask a human?",
        "a": "Require a handoff when the next action exceeds delegated authority, evidence conflicts or reversal would be costly. Give the reviewer the proposed action, supporting evidence and the exact point of uncertainty.",
        "why": "A useful escalation gives a person a decision they can actually make. Asking for approval on every step can bury consequential requests in a queue of routine ones.",
        "points": [
          "Define a hard boundary for commitments such as issuing credit or changing a contract.",
          "Specify which source wins when two records disagree. Pause if neither is authoritative.",
          "Decide what happens if nobody responds. For an irreversible action, preserve the draft and wait."
        ],
        "example": "A customer asks for a refund. The invoice shows payment, but the account history shows a prior credit. The agent prepares the calculation and asks Finance whether the credit applies before touching the balance.",
        "next": "Replay five recent exceptions with the person who would receive the handoff. Let them flag missing evidence.",
        "measure": "Track unnecessary escalations, missed exceptions and time from handoff to a defensible decision.",
        "table": [
          [
            "Condition",
            "Decision"
          ],
          [
            "Within authority and reversible",
            "Proceed and record the action"
          ],
          [
            "Conflicting evidence",
            "Pause and request clarification"
          ],
          [
            "Binding commitment outside scope",
            "Require an authorized decision"
          ]
        ]
      },
      {
        "q": "Should we use an agent or a fixed workflow?",
        "a": "Draw the steps for three real requests. If the sequence and rules stay stable, start with a workflow. Consider an agent where the route depends on evidence discovered during the task and you can evaluate the result.",
        "why": "The important distinction is who chooses the next step. Giving software that discretion creates a management obligation to define how you will recognize a correct result.",
        "points": [
          "Use explicit rules for stable calculations, eligibility checks and required approvals.",
          "Allow exploration when different cases require different sources or sequences of investigation.",
          "Combine both approaches when investigation varies but the final action follows a clear policy."
        ],
        "example": "An invoice intake process checks required fields and routes known vendors by rule. An unfamiliar charge may require comparing correspondence, order history and delivery notes. An agent could collect evidence while a fixed rule still governs payment authorization.",
        "next": "Draw a line around the smallest step that requires judgment. Test it against previously resolved cases.",
        "measure": "Compare correct resolutions, handling cost and exceptions needing manual repair across the two designs.",
        "table": [
          [
            "Task",
            "Starting design"
          ],
          [
            "Stable sequence and explicit rules",
            "Fixed workflow"
          ],
          [
            "Variable investigation with a verifiable result",
            "Agent with bounded discretion"
          ],
          [
            "Investigation followed by a controlled action",
            "Agent plus approval workflow"
          ]
        ]
      },
      {
        "q": "Who owns an AI agent’s decision?",
        "a": "Name a business owner for the outcome and an operator who can stop execution. For a customer credit, write down who defines eligibility, who handles exceptions and who explains a disputed result to the customer.",
        "why": "When a customer challenges an outcome, a list of tools involved offers little help. Someone needs both the authority to correct the decision and the obligation to learn from it.",
        "points": [
          "Give the policy owner responsibility for defining acceptable outcomes and edge cases.",
          "Name an operator with permission to pause the affected workflow immediately.",
          "Agree who communicates the correction and verifies that downstream records reflect it."
        ],
        "example": "An agent downgrades a service plan after misreading a cancellation request. Operations restores access, the account owner speaks with the customer and the policy owner changes the verification rule.",
        "next": "Run a tabletop exercise. Ask who takes the first call, who can reverse the action and who signs off on restarting.",
        "measure": "Measure time to restore the intended state and recurrence of the same decision error.",
        "table": []
      },
      {
        "q": "What should an agent handoff contain?",
        "a": "Include the original request, actions already taken, unresolved choice and evidence for each option. Test the handoff by asking another person to continue the case without reading the full conversation.",
        "why": "A test suite built from easy successes can leave a manager blind to expensive exceptions. Design the sample around decisions that would change a rollout recommendation.",
        "points": [
          "Draw cases from different customer types and include requests missing one essential fact.",
          "Define acceptable end states in advance, including when several different paths are valid.",
          "Keep a separate set of unseen cases for the decision to expand access."
        ],
        "example": "A scheduling assistant finds a suitable time but cancels an existing appointment without authority. A score based solely on the new booking would miss the damage.",
        "next": "Ask an experienced operator to classify ten cases independently. Resolve disagreements in the rubric before scoring the agent.",
        "measure": "Report task success, incorrect actions and appropriate stops separately. Break out serious failures even when the overall average looks good.",
        "table": []
      },
      {
        "q": "What makes an agent evaluation realistic?",
        "a": "Include routine work, ambiguous requests and cases where stopping is correct. Score the outcome and any actions taken along the way. A correct final answer can still conceal an unnecessary change to a customer record.",
        "why": "An incomplete handoff transfers investigation costs to the most expensive part of the workflow. The reviewer needs enough context to make a choice and enough freedom to disagree.",
        "points": [
          "Separate verified facts from the agent’s interpretation and identify the source of each material fact.",
          "List completed actions so the next person knows which steps would create duplicates.",
          "Give a deadline and a safe fallback if the reviewer needs more information."
        ],
        "example": "An onboarding agent sees two accounts for one company. It presents both records, explains which fields disagree and confirms that no merge has occurred. The account manager can now choose whether to investigate or consolidate.",
        "next": "Have a colleague handle a sample using only the handoff. Record every follow-up question.",
        "measure": "Measure minutes spent rebuilding context, repeat contacts and cases returned to the original queue.",
        "table": []
      },
      {
        "q": "Do we need an independent check for generated code?",
        "a": "Use a check that can disagree with the implementation. For a pricing change, derive expected totals from approved examples before generating code. Ask a reviewer to inspect any disagreement between those totals and the result.",
        "why": "A green check can reflect a mistaken assumption shared by the code and its tests. Independence means the reviewer has access to a separate basis for deciding what should happen.",
        "points": [
          "Write acceptance examples with the product owner before asking for an implementation.",
          "Include a boundary condition where the obvious interpretation of the requirement is wrong.",
          "Choose review depth according to customer exposure and the cost of reversing an error."
        ],
        "example": "An agent applies a discount before tax and writes tests using the same assumption. An approved invoice example expects a different total. That disagreement gives the team a reason to stop and clarify the rule.",
        "next": "Take one recent change and ask someone outside the implementation to derive its expected output.",
        "measure": "Count discrepancies caught independently and defects that still reach customers, alongside review time.",
        "table": []
      },
      {
        "q": "Should we run one agent or several in parallel?",
        "a": "Run the same work both ways. Count coordination time, duplicate effort and conflicting edits, then compare accepted results. Add parallel workers only where the tasks can be separated and recombined reliably.",
        "why": "Parallel work only earns its keep when the combined result arrives sooner or costs less at the required quality. A busy coordination channel can hide an expensive integration queue.",
        "points": [
          "Choose tasks with clear boundaries, such as independently checking several product integrations.",
          "Give one owner responsibility for combining outputs and resolving disagreements.",
          "Include discarded work, retries and review in both sides of the comparison."
        ],
        "example": "Five agents prepare five connectors concurrently, but each invents a slightly different error format. A reviewer must normalize them before release. A shared interface agreed upfront might change the result.",
        "next": "Repeat a small batch with the interface fixed. Alternate which approach goes first to reduce learning effects.",
        "measure": "Compare elapsed time to acceptance, total spend and minutes spent reconciling incompatible outputs.",
        "table": []
      },
      {
        "q": "How do we limit repeated agent retries?",
        "a": "Set a time or cost allowance for the task and define what counts as new information. Stop when attempts repeat the same failure. Preserve the last useful evidence so a human can resume without starting over.",
        "why": "Retries make sense when the next attempt can use new evidence. Otherwise a small failure can absorb capacity while the customer receives no indication that progress has stopped.",
        "points": [
          "Distinguish temporary unavailability from missing information that only a person can supply.",
          "Set separate limits for elapsed time, spending and repeated attempts at the same action.",
          "Check whether the last action took effect before repeating anything that changes a record."
        ],
        "example": "A ticket creation request times out. Before trying again, the agent looks for a matching ticket. If the result remains uncertain, it passes the reference to an operator.",
        "next": "Review recent retry histories and mark the last attempt that introduced useful information. Use these examples to choose limits.",
        "measure": "Track cost per recovered task, duplicate records and time lost before escalation.",
        "table": []
      },
      {
        "q": "Which agent errors should leadership review?",
        "a": "Review cases that affected customers, exceeded authority or exposed a recurring gap in policy. Ask what the system was allowed to do and who accepted that boundary. Route isolated implementation bugs to the engineering owner.",
        "why": "The executive question is whether the organization authorized the right behavior. A technically correct action can still expose an operating rule nobody intended to apply at scale.",
        "points": [
          "Separate a failure to follow policy from a failure caused by following a poorly defined policy.",
          "Identify how many other cases were exposed to the same decision rule.",
          "Give material incidents a named owner and a condition for resuming normal operation."
        ],
        "example": "An agent closes tickets after a fixed period of silence, including accounts waiting on your own support team. Leadership needs to decide whose silence counts and whether affected cases should reopen.",
        "next": "Bring one incident to the operating review with the original rule, affected scope and two options for correction.",
        "measure": "Monitor repeat incidents by decision rule and time until affected customers receive a resolution.",
        "table": []
      },
      {
        "q": "How do I reduce the burden on human reviewers?",
        "a": "Classify the last twenty interventions by reason. Turn repeated factual checks into explicit tests where feasible. Reserve human judgment for ambiguous tradeoffs and sample completed work to see what the new checks missed.",
        "why": "The goal is to free expert attention while keeping enough independent scrutiny to notice when quality changes. Shortening the checklist alone can hide work in the support queue.",
        "points": [
          "Separate checks that always have one right answer from those requiring interpretation.",
          "Ask reviewers which evidence they repeatedly have to find outside the task.",
          "Sample accepted cases as well as rejections so false approvals remain visible."
        ],
        "example": "A senior engineer spends each morning comparing response fields against a contract. A repeatable comparison can surface differences, leaving the engineer to decide whether a change breaks an existing customer integration.",
        "next": "Choose one repeated check and run the proposed replacement alongside the reviewer for a week.",
        "measure": "Track human minutes per accepted case, material disagreements and defects discovered after approval.",
        "table": []
      }
    ]
  },
  {
    "title": "Developer productivity",
    "slug": "productivity",
    "prompt": "Activity is up. Is the team more effective?",
    "source": "https://www.microsoft.com/en-us/research/publication/the-space-of-developer-productivity/",
    "label": "Microsoft Research · The SPACE of Developer Productivity",
    "items": [
      {
        "q": "Should I measure engineers by commit count?",
        "a": "Use commits to locate work for inspection. Before drawing conclusions about a person, examine the change, its impact and the work others contributed. A reviewer who prevents an expensive mistake may author no commit at all.",
        "why": "A commit is a convenient unit for inspecting activity, but its size and value depend on how the engineer chose to package the work. Turning it into a target changes that choice.",
        "points": [
          "Look at the business problem the engineer helped resolve.",
          "Ask peers about design decisions, debugging support and review contributions.",
          "Compare expectations with the responsibilities of the person’s actual role."
        ],
        "example": "A senior developer removes a dependency with a small change after a week of investigation. A colleague generates dozens of routine updates. Counting commits alone would give the manager little basis for comparing their contributions.",
        "next": "Bring two very different changes to a manager calibration session. Ask what evidence would support a fair evaluation of each person.",
        "measure": "Use completed responsibilities, quality of outcomes and concrete examples of colleagues becoming more effective.",
        "table": []
      },
      {
        "q": "How do I keep productivity metrics from being gamed?",
        "a": "Ask how a team could improve the number while making a customer worse off. Pair the measure with a check for that behavior. For ticket throughput, inspect reopened work and changes in ticket size.",
        "why": "A measure becomes vulnerable when people can improve it by changing how they record work. Make that possibility part of the design discussion before introducing a target.",
        "points": [
          "Invite engineers to demonstrate a shortcut that would produce an impressive number.",
          "Choose a second observation that reveals the cost of that shortcut.",
          "Discuss unexpected changes privately with the team before attaching individual consequences."
        ],
        "example": "A support group closes tickets quickly by asking customers to submit a new request for every follow-up. Closure time falls while customers repeat their explanations to several people.",
        "next": "Examine five recently closed cases from the customer’s perspective. Trace related contacts across ticket numbers and revise the definition of resolution together.",
        "measure": "Compare reported closures with customers who reached a lasting resolution and the effort needed to get there.",
        "table": []
      },
      {
        "q": "What belongs on a team productivity dashboard?",
        "a": "Start with a customer outcome, a delivery interval, a quality signal and a question about friction. Assign each measure a decision it can change. Remove any number the team repeatedly reviews without acting on it.",
        "why": "A useful dashboard helps a team choose between specific interventions. Before adding a chart, explain the conversation it should start and who can act on the evidence.",
        "points": [
          "Show trends over comparable periods with release dates and staffing changes annotated.",
          "Make it possible to trace a surprising result back to a representative case.",
          "Keep team experience visible through a short recurring question about avoidable effort."
        ],
        "example": "An onboarding team displays successful activations, days to activation, failed imports and the main obstacle engineers describe. The group can decide whether to improve documentation or change the import process.",
        "next": "Ask the team to run the next weekly review using only the selected measures. Note where a missing signal blocked a decision.",
        "measure": "Track decisions made from the dashboard and whether the chosen intervention improved the intended customer result.",
        "table": []
      },
      {
        "q": "Why do developers say AI helps when delivery looks flat?",
        "a": "Ask which part of the day improved. Easier debugging or less repetitive typing can matter even when the release date stays fixed. Report the experience improvement separately and investigate the remaining wait.",
        "why": "A personal improvement and a flat release chart can both be accurate. They describe different parts of the same system and may justify different management decisions.",
        "points": [
          "Ask people to name a specific task that became easier and demonstrate the change.",
          "Follow the resulting work into review, integration and customer access.",
          "Find out how the team spent any time released by the tool."
        ],
        "example": "An engineer uses AI to understand an unfamiliar service in an afternoon. The release still waits for a partner test environment. The learning benefit may matter for future coverage even though this release date stayed fixed.",
        "next": "Interview one author and the person receiving their work. Compare what each experienced during the same change.",
        "measure": "Pair reported effort on the assisted task with total delivery time and review hours for similar changes.",
        "table": []
      },
      {
        "q": "Can I compare velocity across teams?",
        "a": "First compare what each team counts, how it estimates work and which interruptions it absorbs. For a shared business question, choose a common endpoint such as time to enable a new account and trace both teams’ contributions.",
        "why": "Different teams can assign very different point values to equivalent work. A comparison that ignores those conventions can reward estimation habits and obscure differences in service responsibilities.",
        "points": [
          "Review how each team handles bugs, investigations and unplanned support.",
          "Understand whether estimates capture technical uncertainty, effort or both.",
          "Choose a comparison that will influence an actual staffing or process decision."
        ],
        "example": "One team includes production incidents in its sprint estimates. Another handles incidents outside the backlog. Their completed points can diverge even when both spend the same time supporting customers.",
        "next": "Walk through one shared initiative with both managers. Mark where work waited, where it changed hands and where a decision was missing.",
        "measure": "Track each team’s forecast accuracy over time and the total time required to finish the shared customer commitment.",
        "table": []
      },
      {
        "q": "How do we recognize work that prevents incidents?",
        "a": "Keep a short record of risks identified, changes made and checks added. Review whether similar failures recur. Avoid claiming a precise number of incidents prevented when you cannot observe the alternative.",
        "why": "Preventive work becomes easier to evaluate when the reviewer can see the original failure path and how the team changed it. Precision about the intervention matters more than a dramatic estimate.",
        "points": [
          "Show the conditions under which the issue could occur.",
          "Explain how the change limits exposure or helps detect the problem earlier.",
          "Name the operational owner who will maintain the new check."
        ],
        "example": "An engineer discovers that two teams rely on different definitions of a valid address. They agree on examples and add a compatibility check before imports. The contribution is visible through the mismatch the check can now catch.",
        "next": "Ask the engineer to demonstrate one previously failing example and explain what would happen if the check stopped running.",
        "measure": "Monitor recurrence of the specific failure, coverage of relevant cases and maintenance effort for the prevention work.",
        "table": []
      },
      {
        "q": "How do I include mentoring in productivity discussions?",
        "a": "Ask what another engineer can now do independently. Look for a review they can approve or an incident they can lead. Use a concrete example of transferred responsibility in the performance conversation.",
        "why": "Mentoring is easier to recognize when it shifts responsibility sustainably. A long list of pairing sessions says little about what the person receiving help can now handle.",
        "points": [
          "Agree on a task the learner wants to own independently.",
          "Observe how the mentor moves from demonstrating to coaching to reviewing afterward.",
          "Ask the learner which parts still depend on someone else’s judgment."
        ],
        "example": "A senior engineer handles every partner release. A colleague shadows one release, leads the next with support and eventually coordinates a routine release independently. The team has gained a second person who can carry the responsibility.",
        "next": "Select one responsibility currently held by a single specialist. Agree what a successful independent attempt would look like and schedule it.",
        "measure": "Measure independent completions, exceptions requiring rescue and how reliably the team can cover an absence.",
        "table": []
      },
      {
        "q": "What does a rise in pull requests actually tell me?",
        "a": "Inspect a sample for size and purpose. More requests may reflect smaller changes, generated updates or repeated fixes. Compare the number of finished customer workflows before interpreting the rise as greater output.",
        "why": "Pull request volume becomes informative once you understand the unit behind it. A change in tooling or review conventions can alter that unit without changing customer output.",
        "points": [
          "Classify requests as new behavior, maintenance, mechanical changes or corrections.",
          "Check whether a single feature now spans more requests than before.",
          "Inspect the downstream effect on review time and specialist availability."
        ],
        "example": "A team starts splitting migrations into preparation, execution and cleanup. The request count triples for the same number of migrations. The smaller changes may still be worthwhile if they reduce risk or simplify review.",
        "next": "Choose two comparable releases and group requests by the customer capability they supported. Explain any shift in the mix.",
        "measure": "Compare accepted capabilities, requests per capability and rework after release before deciding whether to encourage further splitting.",
        "table": []
      },
      {
        "q": "How can I spot hidden review overload?",
        "a": "Ask each reviewer to list the work they postponed to handle reviews. Compare that list with queued requests and interruptions. Protect a review rotation for one week and check whether postponed work begins to move.",
        "why": "Review work is easy to overlook when dashboards track only authored changes. The cost may appear elsewhere as delayed design work, interrupted coaching or longer waits for decisions.",
        "points": [
          "List the services that depend on one person’s approval.",
          "Compare the demand for reviews with the time explicitly reserved for them.",
          "Ask what work gets interrupted when urgent requests arrive."
        ],
        "example": "A staff engineer clears every review within a day but repeatedly postpones the architecture work needed by another team. An excellent response-time chart can coexist with a growing dependency on that person.",
        "next": "Give a second reviewer responsibility for one well-understood class of changes. Protect the original reviewer’s design block and inspect the results together.",
        "measure": "Track interruptions, age of pending reviews and progress on the work reviewers previously postponed.",
        "table": []
      },
      {
        "q": "Which metric should we retire first?",
        "a": "Choose a number that prompts the same conversation regardless of whether it rises or falls. Ask the owner to describe the action a different reading would trigger. Archive it if no one can name one.",
        "why": "Every recurring measure consumes attention in preparation, explanation and discussion. Retiring one can make room for a question that changes the team’s priorities.",
        "points": [
          "Identify who uses the measure outside your meeting before removing it.",
          "Check whether the number supports a contractual or operational reporting obligation.",
          "Distinguish a useful background record from a chart that deserves weekly discussion."
        ],
        "example": "A team reports total lines changed every Friday. Nobody can identify a decision it informed, but a release owner occasionally uses it during investigations. The team can retain access while removing the weekly slide.",
        "next": "Run two reviews without the chart. Ask participants which decision was harder and what information they actually needed.",
        "measure": "Measure preparation time saved, requests to restore the information and any decisions delayed by its absence.",
        "table": []
      }
    ]
  },
  {
    "title": "AI adoption and roles",
    "slug": "adoption",
    "prompt": "We bought the tools. What has to change in the team?",
    "source": "https://dora.dev/ai/capabilities-model/",
    "label": "DORA · AI Capabilities Model",
    "items": [
      {
        "q": "Where should an AI transformation begin?",
        "a": "Find a recurring customer problem with a clear finish line. Ask the people doing the work to demonstrate one case. Choose a small step where assistance could change the result and record today’s performance before introducing it.",
        "why": "A good starting point gives the business a way to judge progress without waiting for an organization-wide rollout. Choose work where the person receiving the result can describe a useful improvement.",
        "points": [
          "Find an existing queue with enough similar cases to compare.",
          "Choose an owner who can change the way the work is done.",
          "Agree what information the tool may use and who accepts its output."
        ],
        "example": "A customer success team spends hours collecting onboarding status from several departments. The first pilot prepares a draft status summary, leaving the account owner to verify missing commitments before sharing it.",
        "next": "Observe two complete cases with the team. Sketch the current steps and identify one judgment that should remain with a person.",
        "measure": "Track time to a verified update, missing commitments and the amount of correction required by the account owner.",
        "table": []
      },
      {
        "q": "Who should lead AI adoption across departments?",
        "a": "Give one executive responsibility for the business outcome. Put an operating manager in charge of changing the workflow and an engineering lead in charge of technical quality. Agree who resolves conflicts between the two.",
        "why": "Cross-functional adoption often requires one department to invest effort for another department’s benefit. The sponsor needs authority to resolve that imbalance and make the tradeoff explicit.",
        "points": [
          "Put the business result on one executive’s agenda with a date for review.",
          "Identify the manager responsible for staffing, training and handling exceptions.",
          "Give technical owners a clear route for raising quality concerns before expansion."
        ],
        "example": "Sales wants faster proposal preparation, but Product must maintain current capability descriptions. A commercial sponsor can fund that maintenance work and decide which proposal types qualify for the first rollout.",
        "next": "Ask each department what it must contribute and what it expects to gain. Resolve the largest mismatch before assigning work.",
        "measure": "Track accepted outputs across departments, work transferred between teams and decisions waiting for sponsor intervention.",
        "table": []
      },
      {
        "q": "What should an AI champion actually do?",
        "a": "Ask the champion to demonstrate a task, document where the tool failed and help a colleague repeat the successful version. Assess the role by whether another team can use the practice independently.",
        "why": "A champion creates value by making a useful practice repeatable. If every difficult request still goes through that person, the organization has created another dependency.",
        "points": [
          "Reserve time for observing colleagues doing the actual work.",
          "Capture examples where the tool should be avoided or where a human check is essential.",
          "Give the champion a path to escalate recurring process or access issues."
        ],
        "example": "A product operations specialist demonstrates how to summarize interview notes. A colleague repeats the process and discovers that minority opinions disappear from the summary. Together they add a check against the original notes.",
        "next": "Ask each champion to bring a colleague to the next demonstration. Have the colleague lead the exercise using an unfamiliar case.",
        "measure": "Count independent users completing the task correctly, recurring requests for help and defects discovered during peer review.",
        "table": []
      },
      {
        "q": "How should the staff engineer’s role change?",
        "a": "Ask the staff engineer to turn repeated review comments into examples, tests and decision rules. Protect time for architecture and coaching. Check after a month which routine questions still require their personal attention.",
        "why": "When senior engineers spend their day repairing generated work, the organization loses access to their judgment on larger decisions. Examine which interventions genuinely require that level of expertise.",
        "points": [
          "Separate recurring implementation corrections from architectural decisions with lasting consequences.",
          "Give teams examples of acceptable changes and the reasoning behind the examples.",
          "Rotate routine review responsibility with support from the specialist."
        ],
        "example": "A staff engineer repeatedly corrects how teams handle partial failures in integrations. A worked example and a shared test can give teams a way to identify the ordinary mistakes before requesting specialist input.",
        "next": "Ask the engineer to classify last week’s interruptions. Choose one repeated correction to teach and one complex decision to protect time for.",
        "measure": "Track specialist minutes per routine change, repeated corrections and progress on the architectural work that had been displaced.",
        "table": []
      },
      {
        "q": "How do junior engineers learn when agents write the first draft?",
        "a": "Have the engineer predict the result and describe a failure case before running the tool. Then ask them to explain one generated change and repair a failing example. Use the explanation to choose the next coaching exercise.",
        "why": "The learning objective is the ability to reason about unfamiliar behavior when assistance is wrong or unavailable. A polished submission can conceal gaps in that understanding.",
        "points": [
          "Ask the learner to state an expectation before reading the generated solution.",
          "Choose an example where the happy path works but an important boundary case fails.",
          "Have the learner explain how they would investigate a customer report independently."
        ],
        "example": "An assistant creates a report that groups transactions by date. The junior engineer tests a record near midnight and discovers that the customer’s local day differs from the server date. The learning comes from explaining the discrepancy.",
        "next": "Use one recent change for a short teach-back. Let the learner choose the next test and explain its value.",
        "measure": "Observe independent debugging, accuracy of predictions and whether similar issues require less coaching on subsequent tasks.",
        "table": []
      },
      {
        "q": "What should we teach before prompting techniques?",
        "a": "Teach people to define an acceptable result, identify information they may use and recognize when to stop. Practice with a deliberately incomplete request. A good performance includes asking for missing context.",
        "why": "The biggest training gap may be the ability to recognize an incomplete assignment. Better wording alone cannot supply a business rule that nobody has decided.",
        "points": [
          "Ask participants to identify the recipient and the decision the output will inform.",
          "Require one acceptable example and one plausible result that would be unacceptable.",
          "Practice distinguishing information the person can verify from a choice requiring someone else’s authority."
        ],
        "example": "A manager asks for a list of inactive customers. The exercise changes when participants realize that inactivity could mean no logins, no transactions or no activity by the account administrator.",
        "next": "Give several participants the same ambiguous task. Compare their definitions before allowing them to use the tool and agree on a common test.",
        "measure": "Score missing requirements detected, unsupported assumptions and corrections needed before the recipient can use the result.",
        "table": []
      },
      {
        "q": "What if experienced engineers reject the tool?",
        "a": "Ask them to bring a task where assistance made the work harder. Observe the attempt together and record the extra steps. Decide whether to improve context, narrow the use case or leave that task manual.",
        "why": "Resistance can contain useful information about the real cost of a workflow. Experienced staff are often responsible for consequences that a demonstration leaves outside the room.",
        "points": [
          "Separate objections about output quality from objections about control over the work.",
          "Ask where the tool interrupts concentration or demands additional verification.",
          "Offer a trial on a task the engineer considers representative and worth improving."
        ],
        "example": "A maintainer rejects generated changes because the assistant assumes newer behavior than a supported legacy version allows. A compatibility example may solve the problem, or the team may choose a different use case.",
        "next": "Let the maintainer define a fair acceptance test. Review one assisted and one familiar manual attempt together, including the time spent checking both.",
        "measure": "Compare accepted results, time lost correcting assumptions and willingness to reuse the approach on similar work.",
        "table": []
      },
      {
        "q": "When should a pilot become standard practice?",
        "a": "Ask a second team to repeat the workflow without the pilot lead. Check quality, support time and exception handling. Expand once the receiving team can explain how to recover when the tool produces an unusable result.",
        "why": "A pilot can succeed because an expert quietly handles every unusual case. Standard practice needs a support model that still works when that expert is unavailable.",
        "points": [
          "List exceptions the pilot team resolved informally and document their handling.",
          "Test whether training materials work for someone unfamiliar with the project.",
          "Agree which conditions trigger a return to the previous process."
        ],
        "example": "A sales team approves AI-generated account briefs after a product specialist quietly checks every feature claim. A second team has no such specialist. The rollout decision depends on establishing a repeatable source of verified product information.",
        "next": "Run one ordinary operating cycle with the original pilot team observing instead of intervening. Capture each point where the receiving team needs help.",
        "measure": "Track independent completion, exception backlog and support minutes per accepted output across both teams.",
        "table": []
      },
      {
        "q": "How do we keep AI experiments from multiplying?",
        "a": "Maintain a short list of the decisions each trial will inform. Combine trials that answer the same question using comparable work. Close those without an owner or a credible next decision.",
        "why": "Local experiments are useful when teams face genuinely different work. Duplication becomes expensive when several groups repeat the same trial without learning from each other.",
        "points": [
          "Ask each sponsor to name the decision, the alternative and the latest useful result date.",
          "Group trials by workflow and acceptance criteria so similar questions become visible.",
          "Preserve the reason a trial ended, including negative results that could save another team time."
        ],
        "example": "Three groups evaluate meeting summaries. Two need internal action lists and can share a test set. The third needs customer-approved commitments and should retain a distinct evaluation because the consequence of error differs.",
        "next": "Review the current portfolio in one meeting. Pair owners of overlapping trials and ask what evidence they can share.",
        "measure": "Track duplicated evaluation hours, trials reaching decisions and evidence reused by a second team.",
        "table": []
      },
      {
        "q": "What belongs in a 30-day adoption review?",
        "a": "Bring one accepted result, one rejected attempt and the total human time spent on both. Ask which responsibility changed hands, what still needs expert judgment and whether the next investment should be training, tooling or process redesign.",
        "why": "A month is a useful point to examine behavior that changed since launch. It may still be too early to make claims about customer retention or revenue.",
        "points": [
          "Compare the original workflow with how staff actually complete the task today.",
          "Ask who now handles exceptions and what work that person has postponed.",
          "Identify one decision that can be made with the evidence available today."
        ],
        "example": "A team prepares customer proposals faster, but a product director spends evenings correcting feature descriptions. The next investment might be maintaining an approved source of product information and assigning responsibility for it.",
        "next": "Ask the author and reviewer to reconstruct the same proposal together. Decide whether to continue, narrow the scope or test a different process.",
        "measure": "Compare end-to-end time, reviewer effort and accepted proposals with the baseline. Name any business result that still needs observation.",
        "table": []
      }
    ]
  },
  {
    "title": "Product and engineering",
    "slug": "product",
    "prompt": "We shipped the feature. Did it solve the problem?",
    "source": "https://martinfowler.com/articles/bottlenecks-of-scaleups/03-product-v-engineering.html",
    "label": "Martin Fowler’s site · Product v Engineering",
    "items": [
      {
        "q": "How do Product and Engineering agree on done?",
        "a": "Write one sentence describing what an eligible customer can accomplish. Add an example that should work and one that should fail. Ask both teams to demonstrate the same outcome at release review.",
        "why": "The definition of done becomes useful when it settles a disagreement about a real release. A statement that everyone interprets differently leaves the hardest decision until the launch meeting.",
        "points": [
          "Identify the intended user and what must already be true of their account.",
          "Describe the business result they can verify after completing the task.",
          "Agree who can accept a limitation and how affected customers will hear about it."
        ],
        "example": "A bulk import processes every valid row but silently drops invalid ones. Engineering considers the upload successful while the customer needs a list of missing records before reconciliation. Add that list to the acceptance example.",
        "next": "Choose a feature due this month. Ask Product and Engineering to write the acceptance example independently and compare their versions.",
        "measure": "Count releases reopened for misunderstood requirements and the time from technical completion to customer acceptance.",
        "table": []
      },
      {
        "q": "What should a product manager specify for an AI coding agent?",
        "a": "Describe the user, desired behavior, boundaries and examples of unacceptable results. Include what must stay unchanged. Invite an engineer to identify ambiguities before handing the task to the agent.",
        "why": "An agent can fill gaps in an assignment with assumptions that look plausible during a demo. Make the expensive assumptions visible before anyone begins reviewing code.",
        "points": [
          "Use examples drawn from actual product rules with identifying details removed.",
          "Name the existing behavior customers depend on and the exceptions that matter.",
          "Give the agent a clear point at which it must return an open question."
        ],
        "example": "A request to show overdue invoices sounds simple until a customer has an approved payment extension. Include an invoice with an extension and specify which date determines overdue status. Leave unresolved policy choices with the product owner.",
        "next": "Ask an engineer to propose two different implementations that would satisfy the wording. Tighten any requirement where their outcomes differ materially.",
        "measure": "Track questions resolved before implementation, changes rejected for misunderstood intent and revisions after the product demonstration.",
        "table": []
      },
      {
        "q": "How do we avoid building more features nobody uses?",
        "a": "Ask which existing behavior the feature should replace. Find a customer willing to try the new path and agree how you will observe it. Defer expansion until you understand why that customer adopted or abandoned it.",
        "why": "Lower implementation cost makes it tempting to test every idea by shipping it. The cost of supporting, explaining and maintaining each additional option still belongs in the product decision.",
        "points": [
          "Identify a customer who already spends time or money on the problem.",
          "Describe what they would stop doing if the new capability worked.",
          "Decide what level of repeat use would justify expanding support."
        ],
        "example": "A team builds an AI reporting assistant for managers who export a spreadsheet every Monday. Managers try it once but keep exporting because Finance needs the original format. The underlying approval process has not changed.",
        "next": "Observe the next reporting cycle with one manager. Find the exact step where the old workflow becomes necessary again.",
        "measure": "Track repeat completion of the customer task, use of the old workaround and requests for manual assistance.",
        "table": []
      },
      {
        "q": "How do I distinguish a discovery problem from a delivery problem?",
        "a": "Ask the team to describe the customer action and the evidence that it matters. If they disagree, revisit discovery. If they agree, walk through the steps still preventing a customer from taking that action.",
        "why": "The distinction determines who needs to be in the room. A faster team cannot resolve uncertainty about the buyer’s problem, and additional interviews may do little for a release waiting on configuration.",
        "points": [
          "Ask for evidence from a customer who encountered the problem recently.",
          "Check whether the team can demonstrate the desired end state together.",
          "Find the earliest point where progress depends on information or authority the team lacks."
        ],
        "example": "Customers request a dashboard, but interviews reveal they need an exception alert before a deadline. That calls for discovery. If the alert already works and awaits administrator approval, the immediate problem is delivery.",
        "next": "Pick a delayed initiative and write the single unanswered question preventing progress. Assign it to the person best placed to resolve it.",
        "measure": "Measure time to validate the next assumption or clear the specific delivery dependency.",
        "table": []
      },
      {
        "q": "Who owns adoption after the release?",
        "a": "Name one person who will review usage and interview customers who stopped. Give that person access to engineering and customer success. Agree in advance what finding would trigger a product change.",
        "why": "An adoption owner needs enough authority to act on evidence. Simply assigning the task of reporting usage leaves nobody accountable for improving the experience when customers struggle.",
        "points": [
          "Define the eligible population and the action indicating meaningful use.",
          "Agree who investigates customers who begin but fail to finish.",
          "Reserve capacity to respond to early findings after the launch team moves on."
        ],
        "example": "A new permissions feature is available to every administrator. Few use it because the setup guide assumes knowledge of an internal term. The adoption owner coordinates a wording change with Product and verifies it with new administrators.",
        "next": "Schedule a review now for the first group of eligible accounts. Assign someone to bring examples of successful and unsuccessful attempts.",
        "measure": "Track activation among eligible accounts, repeat use where appropriate and the time needed to address the largest obstacle.",
        "table": []
      },
      {
        "q": "What should we cut when a launch date is fixed?",
        "a": "Keep the smallest end-to-end path that delivers the promised benefit to a defined customer group. Defer additional variants first. Ask the customer owner to confirm that the reduced version still solves the original problem.",
        "why": "A fixed date forces a choice about scope, audience or the promise itself. Cutting isolated tasks from every component can leave the team with several incomplete paths.",
        "points": [
          "Start with the customer event that makes the date meaningful.",
          "Preserve the required quality, access and support conditions for the chosen audience.",
          "List deferred scenarios explicitly so Sales knows what it can still promise."
        ],
        "example": "A partner needs to demonstrate one completed order at a conference. Supporting one approved currency and one product category may meet the need. Removing order confirmation to keep every currency would undermine the demonstration.",
        "next": "Ask the commercial owner to walk through the reduced version and state exactly what they can show a customer. Confirm who accepts the exclusions.",
        "measure": "Measure successful completion for the promised audience and record additional work required to support the reduced scope.",
        "table": []
      },
      {
        "q": "How do we measure a feature used only once a quarter?",
        "a": "Measure successful completion among accounts that had a reason to use it during the quarter. In between, check readiness with a representative task. Daily usage would answer a different question.",
        "why": "Frequency should reflect the customer’s opportunity to use the feature. An account with nothing to reconcile this quarter tells you very little about the quality of the reconciliation workflow.",
        "points": [
          "Define eligibility using the underlying business event and a relevant window.",
          "Track whether the task was completed before the customer’s deadline.",
          "Include customers who needed help or finished through an older process."
        ],
        "example": "A quarterly reporting feature is available to 100 accounts. Only 30 have a report due. If 24 finish inside the product, completion among eligible accounts is 80%. The remaining 70 accounts need a separate observation window.",
        "next": "Ask Customer Success to validate the eligibility list before reviewing the adoption chart. Interview one account that used a workaround.",
        "measure": "Track eligible completion, support-assisted completion and time to a successful report by reporting cycle.",
        "table": []
      },
      {
        "q": "When should customer feedback interrupt a sprint?",
        "a": "Ask whether waiting would make a meaningful commitment impossible to meet. If so, name the displaced work and get agreement from its owner. Otherwise, bring the evidence to the next prioritization decision.",
        "why": "The right response depends on the cost of waiting and the cost of interrupting work already underway. A customer’s seniority alone gives the team little information about either.",
        "points": [
          "Confirm the customer deadline and whether a workable alternative exists.",
          "Estimate which other commitment would be displaced and who would feel the effect.",
          "Distinguish a request from one account from an issue affecting several accounts."
        ],
        "example": "A customer asks for a new export layout before a quarterly review. An existing report plus a short manual conversion could meet the deadline. A missing required field might justify interrupting the sprint instead.",
        "next": "Write both options in the same customer language and ask the account owner to verify the consequences before the team switches work.",
        "measure": "Compare interruptions accepted, commitments protected and planned work delayed by those interruptions.",
        "table": []
      },
      {
        "q": "What if Sales promised a feature Engineering never estimated?",
        "a": "Confirm the exact customer outcome and date before debating the implementation. Ask Engineering for the smallest credible option. Give one commercial owner responsibility for reconciling that option with the customer.",
        "why": "The first priority is to restore a credible conversation with the customer. An internal debate over who made the mistake can consume the time still available to find a workable option.",
        "points": [
          "Recover the exact wording the customer heard and any assumptions about availability.",
          "Separate the business outcome from the specific implementation mentioned in the conversation.",
          "Decide who has authority to revise the commitment and by when."
        ],
        "example": "Sales promises automated exports by month end. The customer needs a dependable file for a board meeting. A managed export could cover the immediate event while Engineering estimates the recurring capability, provided the customer accepts that arrangement.",
        "next": "Hold a short review with the account owner and engineering lead. Leave with one message, one owner and a response deadline.",
        "measure": "Track promises made before feasibility review, time to clarification and customer acceptance of revised commitments.",
        "table": []
      },
      {
        "q": "How do I run a useful product and engineering retrospective?",
        "a": "Pick a single customer request and reconstruct the decisions from first conversation through use. Have each function mark where it waited for the other. Change one handoff and revisit it with the next comparable request.",
        "why": "A joint retrospective is most useful when it exposes a decision both teams remember differently. Starting with a shared timeline keeps the conversation anchored in observable work.",
        "points": [
          "Ask each function to mark when it believed the request was ready.",
          "Compare the original acceptance example with what the customer eventually received.",
          "Identify the earliest moment someone could have detected the gap."
        ],
        "example": "Product believed a customer import was ready after a sample upload. Engineering was waiting for an example of duplicate handling. Both teams reported progress while neither owned obtaining that example from the customer.",
        "next": "Agree on a required example for the next import request and assign someone to obtain it before implementation. Schedule a brief follow-up after release.",
        "measure": "Compare clarification rounds, waiting time at the chosen handoff and changes required after customer feedback.",
        "table": []
      }
    ]
  },
  {
    "title": "Cost per accepted task",
    "slug": "cost",
    "prompt": "What did the work cost after review and retries?",
    "source": "https://www.finops.org/framework/capabilities/unit-economics/",
    "label": "FinOps Foundation · Unit Economics",
    "items": [
      {
        "q": "How much does an accepted AI task really cost?",
        "a": "Divide the cost of all attempts, human review and rework by accepted tasks. For example, $40 of tool usage plus $160 of review across eight accepted tasks equals $25 each. Include the failed attempts in the $40.",
        "why": "The denominator matters because a draft may be produced several times before anyone can use it. The budget owner needs a price for the work the receiving team accepts.",
        "points": [
          "Specify who accepts the task and what would cause it to reopen.",
          "Include time spent on abandoned attempts in the same accounting period.",
          "Separate tasks with very different review requirements before averaging them."
        ],
        "example": "Suppose the eight accepted tasks in the calculation include two that reopen. If the cost stays at $200 and only six remain accepted, the current cost rises to about $33.33 per accepted task before any additional repair effort.",
        "next": "Ask the receiving team to reconcile last week’s accepted list against reopened work. Recalculate after corrections are complete.",
        "measure": "Report cost per accepted task, acceptance on the first attempt and the time window used to detect reopened work.",
        "table": [
          [
            "Illustrative inputs",
            "Amount"
          ],
          [
            "Tool usage and review",
            "$40 + $160 = $200"
          ],
          [
            "Eight accepted tasks",
            "$25 each"
          ],
          [
            "Six remaining accepted tasks",
            "$33.33 each, rounded"
          ]
        ]
      },
      {
        "q": "Can a one-dollar agent run be expensive?",
        "a": "Yes. At an illustrative $150 per engineering hour, twenty minutes of review adds $50. The accepted result costs at least $51 before retries or other overhead. Compare that with the same task completed another way.",
        "why": "The price of a run tells you how much it costs to obtain a proposal. The cost of deciding whether to trust that proposal may determine the business case.",
        "points": [
          "Count the time a person spends preparing context before the run.",
          "Check how many attempts the reviewer discarded before accepting one.",
          "Compare the assisted process with the time needed by the same role working directly."
        ],
        "example": "Suppose the manual version takes twelve minutes at the same hourly rate, or $30. The $51 assisted version costs $21 more. It would need a separate benefit, such as a demonstrable improvement in quality, to justify that difference.",
        "next": "Time three comparable tasks from initial request through acceptance. Ask reviewers to record interruptions as well as hands-on corrections.",
        "measure": "Compare human minutes, total cost and acceptance quality across the two methods.",
        "table": []
      },
      {
        "q": "How do I price the time spent supervising agents?",
        "a": "Sample complete work sessions. Record minutes spent clarifying, checking, correcting and restarting tasks. Multiply by the appropriate hourly cost for each role. Keep unattended machine time separate from active supervision.",
        "why": "Supervision can be hard to see because it arrives in small fragments between other responsibilities. The person approving the budget should know which scarce roles absorb those fragments.",
        "points": [
          "Separate active checking from time when the agent runs independently.",
          "Record which decisions require an expert and which a trained operator could handle.",
          "Use an agreed internal hourly cost consistently across the comparison."
        ],
        "example": "A reviewer spends six minutes on each of ten drafts. At an illustrative $120 per hour, that is $120 of supervision. If two drafts require an additional fifteen minutes each, supervision rises to $180.",
        "next": "Have reviewers keep a lightweight tally during one representative shift. Reconcile it with the accepted tasks and any work left open.",
        "measure": "Report supervision cost per accepted result and the share requiring the most constrained role.",
        "table": []
      },
      {
        "q": "Should failed attempts count against the team’s budget?",
        "a": "Include them in the cost of producing accepted work. Separate learning experiments from recurring production failures so the next budget review can distinguish an intentional trial from a repair that keeps coming back.",
        "why": "Budgeting only successful attempts understates what it takes to deliver a usable result. Charging every experiment to routine operations can also make a promising workflow appear permanently expensive.",
        "points": [
          "Tag planned experiments before they run and specify what they are meant to teach.",
          "Assign retries caused by recurring defects to the workflow that generated them.",
          "Set a review point for failure categories that consume substantial expert time."
        ],
        "example": "A team tests five extraction approaches on a new document format. That initial comparison belongs in the learning budget. Repeated failures on the chosen format during ordinary work belong in operating cost.",
        "next": "Sample a week of failed jobs and assign each to exploration, missing input or implementation repair. Ask an owner to address the largest avoidable category.",
        "measure": "Track recurring failure cost, planned trial spend and accepted output for the same period.",
        "table": []
      },
      {
        "q": "Which unit should finance and engineering agree on?",
        "a": "Use a unit a business owner can recognize, such as an accepted integration or a resolved support case. Define what qualifies and when a reopened case loses credit. Keep very different task types in separate groups.",
        "why": "A useful cost unit survives a conversation between a budget owner and the person doing the work. Both should agree on whether a particular case belongs in the count.",
        "points": [
          "Define the start and end of the task and who accepts the result.",
          "Decide how to handle partial work, cancellations and repeated submissions.",
          "Separate simple requests from cases requiring specialist judgment or coordination."
        ],
        "example": "A help desk receives three messages about the same account setup. Measuring cost per reply rewards the additional exchange. Measuring cost per successfully configured account gives Finance a clearer way to compare two service designs.",
        "next": "Bring five ambiguous cases to a joint review. Have both sides classify them independently and revise the definition wherever they disagree.",
        "measure": "Monitor cost per agreed unit, disputed classifications and the mix of simple and complex cases.",
        "table": []
      },
      {
        "q": "How do we allocate shared AI platform costs?",
        "a": "Show direct usage first. For shared costs, choose an allocation rule that teams can reproduce and disclose the amount still unassigned. Check whether a different reasonable split would change the investment decision.",
        "why": "Shared costs can change which workflow appears attractive without changing the company’s total bill. Leaders need to see which expenses would actually disappear if a team stopped using the platform.",
        "points": [
          "Separate directly attributable consumption from fixed commitments shared across teams.",
          "Select a basis that reflects use of the shared service, such as accepted jobs.",
          "Show the incremental cost of the next task separately from the fully allocated average."
        ],
        "example": "A platform costs $1,000 per month before usage. A team running 30% of jobs receives $300 under a volume allocation. If it leaves and the contract stays fixed, the company still owes the full $1,000.",
        "next": "Ask Finance to calculate the result under two plausible allocations. Identify decisions that change solely because of the accounting rule.",
        "measure": "Report direct cost, shared allocation and actual avoidable spend for each proposed change.",
        "table": []
      },
      {
        "q": "When is a more expensive model worth testing?",
        "a": "Choose a task where mistakes consume substantial expert time. Run the same cases through both options and compare accepted cost, review minutes and failure severity. Keep the cheaper model for work where the difference is immaterial.",
        "why": "The model decision depends on the cost of failure and the kind of work involved. An expensive option can be sensible for one narrow task while offering little value elsewhere.",
        "points": [
          "Hold task inputs and acceptance criteria constant across both options.",
          "Ask reviewers to assess outputs without seeing which model produced them when practical.",
          "Include cases where both models fail and a person finishes the task."
        ],
        "example": "A model costs $2 more per task but saves five minutes of review at $60 per hour. The potential saving is $3 per task before other costs, provided the quality and review reduction hold in ordinary use.",
        "next": "Run a small comparison on difficult cases and a separate one on routine work. Decide whether the extra routing complexity is worthwhile.",
        "measure": "Track total accepted cost, serious errors and expert review minutes by task category.",
        "table": []
      },
      {
        "q": "What is the break-even point for automation?",
        "a": "Divide one-time setup cost by the saving per accepted task. A hypothetical $3,000 setup saving $6 per task breaks even after 500 tasks before recurring overhead. If savings are zero or negative, volume alone cannot recover setup cost.",
        "why": "A break-even volume becomes useful only when you know how many qualifying tasks the organization actually sees. Include the adoption ramp and the expected useful life of the automation.",
        "points": [
          "Subtract recurring costs from the gross saving before calculating a payback date.",
          "Count only work the automation can handle at the required quality.",
          "Check how much the result changes if adoption grows more slowly than planned."
        ],
        "example": "At 100 eligible tasks a month and $6 saved per task, gross monthly savings reach $600. With $100 of monthly overhead, $500 remains. Recovering the original $3,000 takes six months at that steady volume.",
        "next": "Ask Operations to confirm recent eligible volume and Finance to check setup and maintenance assumptions. Recalculate with half the expected usage.",
        "measure": "Track realized net savings, cumulative setup cost recovered and months remaining to break even.",
        "table": []
      },
      {
        "q": "How do we avoid counting the same benefit twice?",
        "a": "Trace each claimed benefit back to the hours or expense it represents. If saved hours funded extra delivery, report that delivery as the use of the capacity. Add cash savings only where a separate expense actually fell.",
        "why": "Double counting often starts when different functions tell accurate stories about the same improvement. Finance needs a way to recognize the underlying resource once while preserving both perspectives.",
        "points": [
          "Give each benefit an owner, a period and a traceable source.",
          "Distinguish a change in available capacity from a reduction in invoices or payroll.",
          "Separate observed revenue from estimates of what an earlier release might eventually generate."
        ],
        "example": "A team frees forty hours and uses them to deliver an integration. Engineering reports the capacity gain while Sales reports the customer launch. Adding the salary equivalent to the launch value would count the same resource twice unless an independent expense also disappeared.",
        "next": "Create one row for each underlying change. Ask every team claiming value to link its evidence to that row.",
        "measure": "Track verified expense reductions, redeployed hours and incremental business outcomes in separate categories.",
        "table": []
      },
      {
        "q": "What should I investigate when the AI bill doubles?",
        "a": "Break the change into task volume, attempts per task and cost per attempt. Inspect the largest contributor first. Rising volume with stable accepted cost calls for a different decision than repeated failed attempts on unchanged demand.",
        "why": "A larger invoice is a signal to investigate the economics of the work. The correct response depends on whether the company bought more useful output or paid more to achieve the same result.",
        "points": [
          "Reconcile billed usage with accepted jobs for comparable periods.",
          "Check whether the mix shifted toward larger inputs or more difficult cases.",
          "Separate price changes from changes in the number of attempts."
        ],
        "example": "A bill rises from $500 to $1,000 as accepted jobs increase from 100 to 250. Average cost falls from $5 to $4 per job. A spending cap alone could interrupt useful growth if demand is genuine.",
        "next": "Choose the workflow with the largest absolute increase. Inspect a successful case and an expensive failure before changing limits.",
        "measure": "Compare cost per accepted job, retry spend, total volume and the value of the additional demand.",
        "table": []
      }
    ]
  },
  {
    "title": "Executive reporting",
    "slug": "board",
    "prompt": "What can I tell the board about business impact?",
    "source": "https://www.atlassian.com/team-playbook/plays/goals-signals-measures",
    "label": "Atlassian · Goals, signals and measures",
    "items": [
      {
        "q": "What should a CTO report to the board about AI?",
        "a": "Lead with a business commitment, the observed change and the investment needed next. Include a quality check and one uncertainty. Put tool usage in supporting material unless the board is deciding whether to renew licenses.",
        "why": "A board update should help directors allocate resources or challenge an assumption. Start by deciding whether you need a decision, advice or simply visibility into a material change.",
        "points": [
          "Use the same business unit and time period for the baseline and current result.",
          "Separate measured outcomes from the explanation you believe accounts for them.",
          "State the consequence of delaying the investment or continuing the current approach."
        ],
        "example": "A team prepares integrations faster, but customers still wait for validation. The CTO could ask for a limited investment in partner testing and commit to reporting the change in customer activation time at the next review.",
        "next": "Rewrite the opening slide as a question directors can answer. Remove any chart that would leave their decision unchanged.",
        "measure": "Track the customer outcome, cost per accepted result and quality threshold associated with the board’s decision.",
        "table": []
      },
      {
        "q": "How do I answer the CEO when commits double but revenue stays flat?",
        "a": "Say which link you can demonstrate between engineering work and customer behavior. If you can show earlier release but no usage change, say so. Propose one customer segment to investigate before forecasting revenue.",
        "why": "The CEO is asking whether the extra activity changed the economics of the product. The answer may depend on a commercial step outside Engineering’s direct control.",
        "points": [
          "Connect a sample of changes to capabilities available to a defined customer group.",
          "Check whether those customers used the capability and what they previously did instead.",
          "Ask Sales or Customer Success when a commercial effect could reasonably appear."
        ],
        "example": "A team delivers an integration requested by several prospects. Existing customers adopt it, but prospects still need procurement approval. The CTO can report usage and the remaining commercial dependency without counting expected contracts as revenue.",
        "next": "Choose one promised outcome and build a short timeline with Product and Sales. Mark the first point where evidence runs out.",
        "measure": "Report eligible accounts, completed customer actions and subsequent paid conversions over an appropriate sales cycle.",
        "table": []
      },
      {
        "q": "How do I present inconclusive results without losing support?",
        "a": "Name the decision that remains open and the evidence that would resolve it. Ask for a bounded extension tied to a release or customer observation. State what you will stop funding if the evidence remains weak.",
        "why": "An inconclusive result is useful when it narrows the uncertainty behind the next investment. Explain which part of the original hypothesis survived and which part the trial could not test.",
        "points": [
          "Describe the observation that prevented a clear conclusion.",
          "Separate a small sample from a test that measured the wrong outcome.",
          "Cap the additional time and resources needed to resolve the uncertainty."
        ],
        "example": "A pilot shows faster preparation for quarterly reporting, but no customer has completed a reporting cycle yet. Extending observation through the upcoming deadline could answer the adoption question without purchasing more licenses.",
        "next": "Bring two options to the sponsor. Compare the cost of waiting for evidence with the cost of expanding prematurely.",
        "measure": "Track cases reaching the relevant endpoint, outstanding uncertainties and the date by which leadership will make the next decision.",
        "table": []
      },
      {
        "q": "What is a good headline for an AI investment update?",
        "a": "Use a sentence that contains the result and the decision. For example, “Review still takes two days, so we will test reviewer availability before expanding licenses.” Replace the example with your own observation.",
        "why": "The headline sets the question the room will spend time answering. A headline about tool activity tends to invite questions about usage, even when the difficult choice concerns delivery capacity.",
        "points": [
          "Name the customer or operating result before discussing the technology.",
          "Include the comparison period wherever a number might otherwise mislead.",
          "End with the choice management can make or the evidence it still needs."
        ],
        "example": "Imagine a slide titled “AI adoption reaches 90%.” A more useful version might read “New accounts still wait a week for setup. We need a decision on who owns validation.” Both claims would need supporting records.",
        "next": "Read the headline to a colleague without showing the slide. Ask what they believe changed and what decision they think you need.",
        "measure": "Check whether directors identify the intended decision and whether the meeting ends with an owner and date.",
        "table": []
      },
      {
        "q": "How do I report an improvement when several things changed?",
        "a": "List the other changes alongside the result, including staffing, scope and release policy. Describe the improvement as observed during the period. Use a comparison group or staggered rollout before estimating AI’s contribution.",
        "why": "Credibility depends on distinguishing the size of an observed improvement from confidence about its cause. A precise percentage can be persuasive even when the comparison cannot support attribution.",
        "points": [
          "Build a timeline of changes to tools, staffing, customer mix and working practices.",
          "Look for comparable work that experienced some changes but received the tool later.",
          "Explain what difference you would expect if the tool were the main contributor."
        ],
        "example": "A team adopts a coding assistant and removes a weekly approval meeting in the same month. Delivery time falls. Examining work that never needed that meeting may help separate the two effects.",
        "next": "Ask an analyst or another manager to challenge the comparison. Include their strongest alternative explanation in the board notes.",
        "measure": "Show the observed change by work type, sample size and remaining uncertainty about the cause.",
        "table": []
      },
      {
        "q": "Should AI adoption be an executive objective?",
        "a": "Use adoption as a milestone when the immediate question is whether teams can use the capability. Pair it with an outcome such as successful onboarding time. Revisit the adoption target once access and training are established.",
        "why": "Adoption can be a useful temporary objective when a company needs to establish access or proficiency. Once basic capability exists, the executive decision shifts toward which work deserves continued investment.",
        "points": [
          "Define a meaningful use case rather than counting every login.",
          "Limit the target to roles that have an appropriate task and approved access.",
          "Give the adoption objective an expiry date and a successor outcome measure."
        ],
        "example": "A support organization wants agents to learn a drafting assistant. During training, a verified practice case demonstrates competence. After rollout, the relevant question becomes whether customers receive accurate answers with less waiting.",
        "next": "Ask the sponsor what action they would take if adoption reached the target and service quality stayed unchanged. Record the answer before launch.",
        "measure": "Track demonstrated proficiency, use on eligible cases and the customer result the investment was intended to change.",
        "table": []
      },
      {
        "q": "What do I say when the board asks about headcount savings?",
        "a": "Show which tasks disappeared, which responsibilities remain and how much capacity was redeployed. Identify any actual changes to hiring plans separately. Avoid converting scattered minutes into a staffing commitment without a workable coverage plan.",
        "why": "A staffing decision requires evidence about coverage across the working week. An improvement distributed across several specialties may provide capacity without removing the need for any one role.",
        "points": [
          "Map the remaining responsibilities, including exception handling and supervision.",
          "Check peak demand and the skills required when the automated process fails.",
          "Show separately which positions are funded, open, deferred or already removed from the plan."
        ],
        "example": "Ten specialists each save four hours a week. The forty hours span different languages, customers and on-call duties. Treating them as one interchangeable position would overlook how the service is staffed.",
        "next": "Ask Operations to design a feasible coverage schedule using the measured workload. Ask Finance which proposed changes would affect actual spending.",
        "measure": "Compare overtime, service coverage, verified hiring changes and unresolved exceptions before making a staffing commitment.",
        "table": []
      },
      {
        "q": "How should I explain delivery risk in one slide?",
        "a": "Name the customer promise, the unresolved dependency and the last useful decision date. Show the consequence of waiting and the option you recommend. Include who can make the decision before the window closes.",
        "why": "A risk slide earns its place when someone in the room can still influence the result. Describing the problem without the decision window leaves directors unsure whether intervention would help.",
        "points": [
          "Put the affected customer milestone and its date at the top.",
          "Show which assumption is uncertain and what evidence would settle it.",
          "Compare a recommended response with the consequence of keeping the current plan."
        ],
        "example": "A partner must approve an interface by Friday to make a joint launch. Leadership can authorize a smaller launch today or accept the risk of waiting. The slide should explain which customers each option would cover.",
        "next": "Test the slide with someone unfamiliar with the project. Ask them to state the decision, owner and deadline after one reading.",
        "measure": "Measure time to decision, remaining recovery time and whether the chosen action protected the intended milestone.",
        "table": []
      },
      {
        "q": "Which leading indicator should I show before revenue arrives?",
        "a": "Choose the nearest observable step a customer must take for the revenue hypothesis to hold. For a paid integration, that might be successful setup by an eligible account. Explain what evidence would weaken the connection.",
        "why": "A leading indicator is a hypothesis about what happens before a business result. Its value depends on whether you can later check the relationship with actual customer behavior.",
        "points": [
          "Choose a step close enough to purchase or renewal to have a clear rationale.",
          "Define the group eligible to take that step and when revenue could follow.",
          "Identify a plausible reason customers might complete the step without buying."
        ],
        "example": "Trial customers successfully connect their first data source. That may suggest progress toward a paid deployment, but some may only need a one-time export. Repeat use by the intended team could clarify the distinction.",
        "next": "Follow one cohort from initial setup through the next commercial decision. Compare customers who progressed with those who stopped.",
        "measure": "Track completion of the proposed signal and subsequent conversion among customers with and without that signal.",
        "table": []
      },
      {
        "q": "What should a CEO ask at the next AI review?",
        "a": "Ask each leader to bring one example of a customer outcome that changed, the cost of getting there and a decision they need from you. Compare those examples before committing to a company-wide expansion.",
        "why": "A useful executive review creates a shared way to compare investments across functions. Giving each department the same questions makes hidden dependencies and conflicting incentives easier to discuss.",
        "points": [
          "Ask what a customer or employee can do today that was difficult before.",
          "Ask which team absorbed new work and how much capacity it required.",
          "Ask what finding would lead the sponsor to narrow or stop the initiative."
        ],
        "example": "Sales prepares proposals earlier while Legal spends more time resolving inconsistent terms. The CEO can ask both leaders to bring one proposal and agree on the outcome they jointly own, such as time to a customer-ready offer.",
        "next": "Send the questions before the next review. Reserve the final ten minutes for one resource decision and a date to check its effect.",
        "measure": "Monitor end-to-end outcomes, effort across departments and whether agreed actions changed the next review.",
        "table": []
      }
    ]
  },
  {
    "title": "Choosing outside help",
    "slug": "advisory",
    "prompt": "Can we fix this ourselves, or do we need help?",
    "source": "https://www.atlassian.com/team-playbook/plays/project-kickoff",
    "label": "Atlassian · Project kickoff",
    "items": [
      {
        "q": "When should I hire an AI transformation consultant?",
        "a": "Consider outside help when a specific decision spans functions and repeated internal attempts have stalled. Write down what the adviser must help you decide. If the issue is a missing product skill, targeted training may be enough.",
        "why": "An outside adviser is most useful when an independent view can change a decision the organization has struggled to make. An engagement still needs someone inside the company who can act on the findings.",
        "points": [
          "Describe the business consequence of leaving the issue unresolved.",
          "Document the internal attempts and the specific disagreement that prevented progress.",
          "Identify the executive who can commit resources or change decision rights."
        ],
        "example": "Product and Engineering disagree about expanding an AI pilot. One team measures faster drafting while the other counts review effort. An adviser could help both agree on a common unit of value and design a fair comparison.",
        "next": "Write a one-page brief naming the decision, available evidence and deadline. Ask a potential adviser how they would challenge your assumptions.",
        "measure": "Assess whether the decision was made, implemented and reviewed against the business outcome in the brief.",
        "table": []
      },
      {
        "q": "Do we need leadership coaching or delivery consulting?",
        "a": "Choose coaching when the recurring issue is how a leader delegates, challenges or intervenes. Choose delivery consulting when the work requires redesigning queues, responsibilities or release decisions. Test the distinction against one recent delay.",
        "why": "The best starting point is the smallest intervention that could change a recurring outcome. Sometimes a leader’s behavior and a structural constraint reinforce each other, requiring a sequence of interventions.",
        "points": [
          "Ask whether a different manager operating under the same rules would face the same issue.",
          "Check whether the current manager already has authority to make the necessary change.",
          "Determine whether success requires personal practice, a cross-team agreement or both."
        ],
        "example": "A VP reviews every release because policy requires a signature. Coaching alone cannot remove that rule. If policy already permits team approval and the VP still intervenes, observing the next delegation conversation may be more useful.",
        "next": "Map the last approval delay and identify who could have changed the result. Choose an intervention focused on that person or rule.",
        "measure": "Compare approval delays, manager-initiated reversals and the team’s ability to handle the next similar case.",
        "table": [
          [
            "Main constraint",
            "First intervention"
          ],
          [
            "Leader repeatedly overrides decisions",
            "Coaching"
          ],
          [
            "Policy requires unnecessary approvals",
            "Process review"
          ],
          [
            "Both conditions apply",
            "Clarify authority, then practice delegation"
          ]
        ]
      },
      {
        "q": "What should I ask an adviser before hiring them?",
        "a": "Give them a real decision with identifying details removed. Ask what evidence they would request, who they would involve and what would change their recommendation. Listen for a concrete way to test their explanation.",
        "why": "An adviser’s questions reveal how they reason under uncertainty. A polished solution offered before the situation is understood gives you little evidence about how the person will respond to surprises.",
        "points": [
          "Ask which assumptions in your description they would test first.",
          "Request an example of evidence that would lead them to recommend doing less.",
          "Clarify what your own managers will need to do between meetings."
        ],
        "example": "Describe a release that took six weeks despite a week of development. A useful conversation might explore the customer deadline, missing approvals and whether earlier release would have changed customer behavior before proposing a reorganization.",
        "next": "Give each candidate the same brief. Compare how clearly they explain the next decision, what they need to learn and the limits of their approach.",
        "measure": "Record unresolved assumptions, internal time required and the specific output you could evaluate after the first session.",
        "table": []
      },
      {
        "q": "What does a useful first session produce?",
        "a": "Aim to leave with a shared description of the problem, a named decision owner and a test you can run on live work. Agree when you will inspect the result and who will bring the evidence.",
        "why": "A first meeting should reduce uncertainty enough for someone to act. An attractive description of the problem is useful only if the people involved can recognize the next opportunity to test it.",
        "points": [
          "Separate the facts everyone accepts from the explanations still in dispute.",
          "Identify one decision that falls within the participants’ authority.",
          "Choose a test small enough to run during ordinary work without a separate project."
        ],
        "example": "A director believes managers lack initiative. The group discovers that managers disagree about which customer commitments they may renegotiate. They select one low-impact scheduling choice and agree who will make it next time.",
        "next": "End the session with a written experiment. Include what the manager will do, who will observe it and what finding would change the diagnosis.",
        "measure": "Track whether the experiment happened, what decision changed and whether the original delay appeared again.",
        "table": []
      },
      {
        "q": "Who needs to attend a delivery workshop?",
        "a": "Invite the person who experienced the delay, the person who can change the relevant rule and someone who knows the customer commitment. Add others only when they control information or authority the group lacks.",
        "why": "The right group can reconstruct what happened and authorize a practical change. Too many observers may turn a working session into a status presentation, especially when junior participants need to describe difficult decisions.",
        "points": [
          "Invite someone who handled the work directly and can bring a specific example.",
          "Include the owner of the rule or shared resource that constrained progress.",
          "Give absent stakeholders a clear way to provide evidence and receive the decision."
        ],
        "example": "An integration stalled while waiting for partner approval. The engineer, partner manager and release owner can reconstruct the handoff. A senior sponsor may only need to join for the final priority decision.",
        "next": "Send an agenda naming the choice the workshop should produce. Ask every invitee what unique fact or authority they bring.",
        "measure": "Assess whether the group reached an executable decision and how many additional approvals remained after the workshop.",
        "table": []
      },
      {
        "q": "What can we share without exposing client details?",
        "a": "Start with roles, relative dates and the sequence of decisions. Replace names with functional labels and omit customer records, source code and private correspondence. Check your organization’s sharing rules before providing any documents.",
        "why": "A useful discussion can often begin with the structure of a decision. The adviser needs to understand who knew what, which options existed and what prevented action. Specific identities may add little to that analysis.",
        "points": [
          "Replace organization and customer names with roles or broad categories.",
          "Remove unusual combinations of details that could identify a person indirectly.",
          "Share only what the current question requires and use an approved channel."
        ],
        "example": "Instead of forwarding a customer email, describe a partner deadline, two conflicting commitments and the roles authorized to change them. Use relative dates such as two working days before launch.",
        "next": "Prepare a short summary from scratch and ask the internal information owner to review it. Withhold anything whose sharing status is unclear.",
        "measure": "Check whether the adviser can explain the decision accurately and flag any follow-up request needing separate authorization.",
        "table": []
      },
      {
        "q": "How do I scope a short transformation sprint?",
        "a": "Limit the work to one recurring workflow and one team boundary. Define the starting measure, the change you are willing to try and the decision at the end. Document which teams and systems remain outside scope.",
        "why": "A short engagement needs a finish line that the internal sponsor can observe. Broad ambitions such as changing culture should be translated into a specific behavior or operating decision the team can test.",
        "points": [
          "Choose a workflow likely to occur again during the engagement.",
          "State which policies the sponsor can change and which constraints remain fixed.",
          "Name the person who will continue the work after the adviser leaves."
        ],
        "example": "A company wants faster customer onboarding. A manageable sprint could focus on the handoff between implementation and data validation, leaving pricing, contracts and unrelated product changes outside scope.",
        "next": "Write entry and exit conditions for the sprint. Agree which real cases the team will inspect and how to proceed if volume is too low.",
        "measure": "Compare waiting time at the chosen boundary, returned cases and the internal owner’s ability to repeat the review.",
        "table": []
      },
      {
        "q": "How do I compare proposals with different fees?",
        "a": "Put each proposal against the same decision and time horizon. Include internal preparation, leadership hours and follow-up work. Ask which deliverables your team can reuse independently and what evidence would justify another engagement.",
        "why": "Two proposals may use the same language while assigning very different amounts of work to your managers. Compare the full commitment required to reach a decision your organization can implement.",
        "points": [
          "List the decisions and working materials included in each proposal.",
          "Estimate preparation, attendance and implementation hours for every internal role.",
          "Clarify what happens if evidence contradicts the original diagnosis midway through the engagement."
        ],
        "example": "A $4,000 proposal requires thirty internal hours. A $5,000 alternative needs ten. At an illustrative $100 per internal hour, total resource costs are $7,000 and $6,000 respectively, before any differences in quality or scope.",
        "next": "Ask both candidates to describe their first week using the same case. Check which assumptions drive the largest cost difference.",
        "measure": "Compare total resource cost, time to a usable decision and internal effort required to sustain the change.",
        "table": []
      },
      {
        "q": "When should we solve the problem internally?",
        "a": "Start internally when the team agrees on the constraint, has authority to change it and can observe the outcome. Assign an owner and a review date. Reconsider outside help if the same unresolved tradeoff returns.",
        "why": "Outside help adds coordination cost. When a capable internal owner already understands the problem, a small experiment can reveal whether independent facilitation or additional expertise would materially change the result.",
        "points": [
          "Confirm that the people affected agree on the outcome they want.",
          "Check whether the owner controls the necessary time, information and decision rights.",
          "Specify which disagreement or missing skill would justify seeking external help."
        ],
        "example": "Two teams agree that integration requests arrive without examples. They can add a shared intake example and test it on the next three requests. An adviser becomes more relevant if the teams cannot agree who should maintain it.",
        "next": "Give the internal owner a bounded trial and a review date. Avoid extending the trial automatically if the same problem persists.",
        "measure": "Track time to first change, repeated obstacles and the evidence available for deciding whether to continue independently.",
        "table": []
      },
      {
        "q": "How will I know when to end an engagement?",
        "a": "Ask the internal owner to run the next decision review independently. If the team can identify the issue, test a change and interpret the result without the adviser, discuss a handover. Agree what would warrant a return.",
        "why": "The end of an engagement is a test of whether the organization can adapt when the next case looks different. A successful handover includes knowing when to seek help again.",
        "points": [
          "Ask the internal owner to explain the reasoning behind the current practice.",
          "Observe a review in which the adviser does not direct the conversation.",
          "Agree which changes in circumstances would justify another independent assessment."
        ],
        "example": "A team has learned to resolve priority disputes during release planning. A new customer commitment creates an unfamiliar conflict. The manager applies the agreed principles, records the decision and schedules a check without waiting for the adviser.",
        "next": "Run the final meeting as an internal working session. Ask the adviser to identify remaining dependencies and assign each to a named owner.",
        "measure": "Review independently resolved decisions, recurrence of the original issue and reliance on outside intervention after handover.",
        "table": []
      }
    ]
  }
];
