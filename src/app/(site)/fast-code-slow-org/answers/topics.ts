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
        "a": "Pick one recurring job, such as resolving an integration issue. Compare the cost per accepted fix before and after adoption, including review and rework. Report customer wait alongside cost so a cheap fix that arrives late stays visible."
      },
      {
        "q": "Can I count saved developer hours as cash savings?",
        "a": "Count cash only when spending actually falls. If a team frees ten hours and uses them to clear a backlog, describe the extra work it finished. Keep that capacity gain separate from changes to the payroll."
      },
      {
        "q": "What should a credible AI pilot compare?",
        "a": "Compare similar tasks with and without assistance. Rotate the people doing them, agree on acceptance tests up front and include failed attempts. Write down what would change your purchasing decision before looking at the results."
      },
      {
        "q": "How long should we run the pilot?",
        "a": "Cover an entire journey from request through release and enough customer use to expose rework. If the pilot ends before a release window, report what you learned about coding and leave delivery impact open."
      },
      {
        "q": "How do we handle teams that volunteer first?",
        "a": "Ask volunteers which tasks they selected and which they avoided. Repeat the trial with a team that maintains older code. Report each result separately before deciding whether either represents the wider organization."
      },
      {
        "q": "AI adoption is high. Why is ROI still unclear?",
        "a": "Seat activity shows who used a tool. To assess value, take one heavily used workflow and trace its output into a customer action. Which users could do something sooner, and what did that change cost?"
      },
      {
        "q": "What if AI improves quality but costs more?",
        "a": "Estimate the cost of the defects the team expects to prevent. Label that estimate explicitly. Compare it with observed support cases and rework after release, then revisit the premium you agreed to pay."
      },
      {
        "q": "Should we renew every AI license?",
        "a": "Separate frequent users, occasional specialists and inactive seats. Ask each group for a recent task where the license mattered. Retain a specialist seat when its infrequent use justifies the cost, even if its activity chart looks quiet."
      },
      {
        "q": "How do I challenge a vendor’s productivity claim?",
        "a": "Ask what participants built, who reviewed it and when the clock stopped. Compare that endpoint with your own. A benchmark ending at a working prototype leaves the cost of production acceptance unanswered."
      },
      {
        "q": "What would make me stop an AI rollout?",
        "a": "Set a limit on total cost per accepted change and a quality threshold before rollout. Pause expansion if either fails in comparable work. Investigate which task type caused the miss before withdrawing access across the company."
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
        "a": "Trace one missed commitment backward from customer access. Mark the last date each team could have acted. If earlier code would still have missed the same approval meeting, start by changing the approval window."
      },
      {
        "q": "How do I know if code review is the bottleneck?",
        "a": "Separate time waiting for a first response from time spent revising. Look at the oldest open requests and who can approve them. A queue concentrated around one specialist calls for a different remedy than repeated revisions across every team."
      },
      {
        "q": "Should we set a review response deadline?",
        "a": "Try a response target for one class of change. Define a useful response as approval, a specific objection or a named next reviewer. Watch for empty acknowledgments that make the chart look better while work still waits."
      },
      {
        "q": "What should we do about oversized AI pull requests?",
        "a": "Ask the author to separate behavior changes from cleanup and generated files. Give reviewers a short statement of what must remain true. If nobody can explain how to verify one part independently, reconsider the split."
      },
      {
        "q": "How can we shorten a weekly release queue?",
        "a": "List changes that waited for the last window. Identify which genuinely needed coordinated rollout. Test a separate release path for one reversible change class, retaining the existing checks and a named rollback owner."
      },
      {
        "q": "When is a feature really delivered?",
        "a": "Agree on an observable customer action. For a reporting feature, use the first successful export by an eligible account. Keep deployment, access and first use as separate dates so each team knows where to intervene."
      },
      {
        "q": "Why do urgent requests keep delaying planned work?",
        "a": "Review the last five interruptions. For each, name who accepted the urgency and what slipped. Give the next urgent request a visible tradeoff and a decision maker who can authorize that trade."
      },
      {
        "q": "Which dependency deserves executive attention?",
        "a": "Choose the one that could move a customer commitment and exceeds the teams’ authority. Ask for one precise decision, such as which integration gets the shared test environment first. Leave routine coordination with the teams."
      },
      {
        "q": "How do I forecast delivery when reviews vary widely?",
        "a": "Group comparable work and show a typical review time alongside a slower case. Explain what made the slower case different. For a commitment that needs specialist review, use the relevant history when setting expectations."
      },
      {
        "q": "How do we prevent a green sprint from hiding a late launch?",
        "a": "Close the sprint with two demonstrations. Show what the team completed and what a customer can now do. For any gap, record the remaining action, who owns it and the next date you will check."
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
        "a": "Take the last escalation and ask the manager what would have happened if they had decided alone. Listen for unclear authority, missing information or fear of reversal. Each calls for a different conversation."
      },
      {
        "q": "How do I delegate a decision without disappearing?",
        "a": "Name the decision, the limits and the point at which you want to hear about it. Ask the manager to repeat those terms using a real example. Schedule a review after the outcome is visible."
      },
      {
        "q": "Who decides when Product and Engineering disagree?",
        "a": "Identify the tradeoff first. A release date, a customer promise and a reliability exception may have different owners. Pick one approver for the disputed decision and give both teams a deadline for contributing evidence."
      },
      {
        "q": "What should an escalation include?",
        "a": "Ask for the decision needed, the recommended option, the cost of waiting and the latest useful response time. If the request lacks a recommendation, ask what the team would choose if you were away."
      },
      {
        "q": "How can I tell whether I am overriding my managers?",
        "a": "Review your last three reversals. For each, identify a boundary the manager could have known beforehand. When the reason was personal preference, tell the manager explicitly whether they can make that choice next time."
      },
      {
        "q": "Should two teams share ownership of an outcome?",
        "a": "They can share the goal. Give one person authority to resolve conflicts between their plans. Ask each team what it will deliver and who can renegotiate the interface when assumptions change."
      },
      {
        "q": "When should I step into a stalled decision?",
        "a": "Intervene when a decision crosses an agreed boundary or delay threatens a commitment the manager cannot renegotiate. State which exception brought you in. Hand the next ordinary decision back explicitly."
      },
      {
        "q": "How do I make a decision stick after a meeting?",
        "a": "Write a sentence naming the choice, owner and condition for reopening it. Ask the people doing the work to describe what changes tomorrow. Different answers expose ambiguity while everyone is still available."
      },
      {
        "q": "What if a manager asks permission for everything?",
        "a": "Choose one reversible decision they already understand. Agree that they will inform you afterward. When they do, ask what they learned before offering a different solution. Your response sets expectations for the next decision."
      },
      {
        "q": "How do I measure better delegation?",
        "a": "Track a recurring decision type for several cycles. Count how often the manager resolved it independently, how long it took and whether the result needed reversal. Check for decisions quietly deferred to avoid escalation."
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
        "a": "Require a handoff when the next action exceeds delegated authority, evidence conflicts or reversal would be costly. Give the reviewer the proposed action, supporting evidence and the exact point of uncertainty."
      },
      {
        "q": "Should we use an agent or a fixed workflow?",
        "a": "Draw the steps for three real requests. If the sequence and rules stay stable, start with a workflow. Consider an agent where the route depends on evidence discovered during the task and you can evaluate the result."
      },
      {
        "q": "Who owns an AI agent’s decision?",
        "a": "Name a business owner for the outcome and an operator who can stop execution. For a customer credit, write down who defines eligibility, who handles exceptions and who explains a disputed result to the customer."
      },
      {
        "q": "What should an agent handoff contain?",
        "a": "Include the original request, actions already taken, unresolved choice and evidence for each option. Test the handoff by asking another person to continue the case without reading the full conversation."
      },
      {
        "q": "What makes an agent evaluation realistic?",
        "a": "Include routine work, ambiguous requests and cases where stopping is correct. Score the outcome and any actions taken along the way. A correct final answer can still conceal an unnecessary change to a customer record."
      },
      {
        "q": "Do we need an independent check for generated code?",
        "a": "Use a check that can disagree with the implementation. For a pricing change, derive expected totals from approved examples before generating code. Ask a reviewer to inspect any disagreement between those totals and the result."
      },
      {
        "q": "Should we run one agent or several in parallel?",
        "a": "Run the same work both ways. Count coordination time, duplicate effort and conflicting edits, then compare accepted results. Add parallel workers only where the tasks can be separated and recombined reliably."
      },
      {
        "q": "How do we limit repeated agent retries?",
        "a": "Set a time or cost allowance for the task and define what counts as new information. Stop when attempts repeat the same failure. Preserve the last useful evidence so a human can resume without starting over."
      },
      {
        "q": "Which agent errors should leadership review?",
        "a": "Review cases that affected customers, exceeded authority or exposed a recurring gap in policy. Ask what the system was allowed to do and who accepted that boundary. Route isolated implementation bugs to the engineering owner."
      },
      {
        "q": "How do I reduce the burden on human reviewers?",
        "a": "Classify the last twenty interventions by reason. Turn repeated factual checks into explicit tests where feasible. Reserve human judgment for ambiguous tradeoffs and sample completed work to see what the new checks missed."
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
        "a": "Use commits to locate work for inspection. Before drawing conclusions about a person, examine the change, its impact and the work others contributed. A reviewer who prevents an expensive mistake may author no commit at all."
      },
      {
        "q": "How do I keep productivity metrics from being gamed?",
        "a": "Ask how a team could improve the number while making a customer worse off. Pair the measure with a check for that behavior. For ticket throughput, inspect reopened work and changes in ticket size."
      },
      {
        "q": "What belongs on a team productivity dashboard?",
        "a": "Start with a customer outcome, a delivery interval, a quality signal and a question about friction. Assign each measure a decision it can change. Remove any number the team repeatedly reviews without acting on it."
      },
      {
        "q": "Why do developers say AI helps when delivery looks flat?",
        "a": "Ask which part of the day improved. Easier debugging or less repetitive typing can matter even when the release date stays fixed. Report the experience improvement separately and investigate the remaining wait."
      },
      {
        "q": "Can I compare velocity across teams?",
        "a": "First compare what each team counts, how it estimates work and which interruptions it absorbs. For a shared business question, choose a common endpoint such as time to enable a new account and trace both teams’ contributions."
      },
      {
        "q": "How do we recognize work that prevents incidents?",
        "a": "Keep a short record of risks identified, changes made and checks added. Review whether similar failures recur. Avoid claiming a precise number of incidents prevented when you cannot observe the alternative."
      },
      {
        "q": "How do I include mentoring in productivity discussions?",
        "a": "Ask what another engineer can now do independently. Look for a review they can approve or an incident they can lead. Use a concrete example of transferred responsibility in the performance conversation."
      },
      {
        "q": "What does a rise in pull requests actually tell me?",
        "a": "Inspect a sample for size and purpose. More requests may reflect smaller changes, generated updates or repeated fixes. Compare the number of finished customer workflows before interpreting the rise as greater output."
      },
      {
        "q": "How can I spot hidden review overload?",
        "a": "Ask each reviewer to list the work they postponed to handle reviews. Compare that list with queued requests and interruptions. Protect a review rotation for one week and check whether postponed work begins to move."
      },
      {
        "q": "Which metric should we retire first?",
        "a": "Choose a number that prompts the same conversation regardless of whether it rises or falls. Ask the owner to describe the action a different reading would trigger. Archive it if no one can name one."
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
        "a": "Find a recurring customer problem with a clear finish line. Ask the people doing the work to demonstrate one case. Choose a small step where assistance could change the result and record today’s performance before introducing it."
      },
      {
        "q": "Who should lead AI adoption across departments?",
        "a": "Give one executive responsibility for the business outcome. Put an operating manager in charge of changing the workflow and an engineering lead in charge of technical quality. Agree who resolves conflicts between the two."
      },
      {
        "q": "What should an AI champion actually do?",
        "a": "Ask the champion to demonstrate a task, document where the tool failed and help a colleague repeat the successful version. Assess the role by whether another team can use the practice independently."
      },
      {
        "q": "How should the staff engineer’s role change?",
        "a": "Ask the staff engineer to turn repeated review comments into examples, tests and decision rules. Protect time for architecture and coaching. Check after a month which routine questions still require their personal attention."
      },
      {
        "q": "How do junior engineers learn when agents write the first draft?",
        "a": "Have the engineer predict the result and describe a failure case before running the tool. Then ask them to explain one generated change and repair a failing example. Use the explanation to choose the next coaching exercise."
      },
      {
        "q": "What should we teach before prompting techniques?",
        "a": "Teach people to define an acceptable result, identify information they may use and recognize when to stop. Practice with a deliberately incomplete request. A good performance includes asking for missing context."
      },
      {
        "q": "What if experienced engineers reject the tool?",
        "a": "Ask them to bring a task where assistance made the work harder. Observe the attempt together and record the extra steps. Decide whether to improve context, narrow the use case or leave that task manual."
      },
      {
        "q": "When should a pilot become standard practice?",
        "a": "Ask a second team to repeat the workflow without the pilot lead. Check quality, support time and exception handling. Expand once the receiving team can explain how to recover when the tool produces an unusable result."
      },
      {
        "q": "How do we keep AI experiments from multiplying?",
        "a": "Maintain a short list of the decisions each trial will inform. Combine trials that answer the same question using comparable work. Close those without an owner or a credible next decision."
      },
      {
        "q": "What belongs in a 30-day adoption review?",
        "a": "Bring one accepted result, one rejected attempt and the total human time spent on both. Ask which responsibility changed hands, what still needs expert judgment and whether the next investment should be training, tooling or process redesign."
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
        "a": "Write one sentence describing what an eligible customer can accomplish. Add an example that should work and one that should fail. Ask both teams to demonstrate the same outcome at release review."
      },
      {
        "q": "What should a product manager specify for an AI coding agent?",
        "a": "Describe the user, desired behavior, boundaries and examples of unacceptable results. Include what must stay unchanged. Invite an engineer to identify ambiguities before handing the task to the agent."
      },
      {
        "q": "How do we avoid building more features nobody uses?",
        "a": "Ask which existing behavior the feature should replace. Find a customer willing to try the new path and agree how you will observe it. Defer expansion until you understand why that customer adopted or abandoned it."
      },
      {
        "q": "How do I distinguish a discovery problem from a delivery problem?",
        "a": "Ask the team to describe the customer action and the evidence that it matters. If they disagree, revisit discovery. If they agree, walk through the steps still preventing a customer from taking that action."
      },
      {
        "q": "Who owns adoption after the release?",
        "a": "Name one person who will review usage and interview customers who stopped. Give that person access to engineering and customer success. Agree in advance what finding would trigger a product change."
      },
      {
        "q": "What should we cut when a launch date is fixed?",
        "a": "Keep the smallest end-to-end path that delivers the promised benefit to a defined customer group. Defer additional variants first. Ask the customer owner to confirm that the reduced version still solves the original problem."
      },
      {
        "q": "How do we measure a feature used only once a quarter?",
        "a": "Measure successful completion among accounts that had a reason to use it during the quarter. In between, check readiness with a representative task. Daily usage would answer a different question."
      },
      {
        "q": "When should customer feedback interrupt a sprint?",
        "a": "Ask whether waiting would make a meaningful commitment impossible to meet. If so, name the displaced work and get agreement from its owner. Otherwise, bring the evidence to the next prioritization decision."
      },
      {
        "q": "What if Sales promised a feature Engineering never estimated?",
        "a": "Confirm the exact customer outcome and date before debating the implementation. Ask Engineering for the smallest credible option. Give one commercial owner responsibility for reconciling that option with the customer."
      },
      {
        "q": "How do I run a useful product and engineering retrospective?",
        "a": "Pick a single customer request and reconstruct the decisions from first conversation through use. Have each function mark where it waited for the other. Change one handoff and revisit it with the next comparable request."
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
        "a": "Divide the cost of all attempts, human review and rework by accepted tasks. For example, $40 of tool usage plus $160 of review across eight accepted tasks equals $25 each. Include the failed attempts in the $40."
      },
      {
        "q": "Can a one-dollar agent run be expensive?",
        "a": "Yes. At an illustrative $150 per engineering hour, twenty minutes of review adds $50. The accepted result costs at least $51 before retries or other overhead. Compare that with the same task completed another way."
      },
      {
        "q": "How do I price the time spent supervising agents?",
        "a": "Sample complete work sessions. Record minutes spent clarifying, checking, correcting and restarting tasks. Multiply by the appropriate hourly cost for each role. Keep unattended machine time separate from active supervision."
      },
      {
        "q": "Should failed attempts count against the team’s budget?",
        "a": "Include them in the cost of producing accepted work. Separate learning experiments from recurring production failures so the next budget review can distinguish an intentional trial from a repair that keeps coming back."
      },
      {
        "q": "Which unit should finance and engineering agree on?",
        "a": "Use a unit a business owner can recognize, such as an accepted integration or a resolved support case. Define what qualifies and when a reopened case loses credit. Keep very different task types in separate groups."
      },
      {
        "q": "How do we allocate shared AI platform costs?",
        "a": "Show direct usage first. For shared costs, choose an allocation rule that teams can reproduce and disclose the amount still unassigned. Check whether a different reasonable split would change the investment decision."
      },
      {
        "q": "When is a more expensive model worth testing?",
        "a": "Choose a task where mistakes consume substantial expert time. Run the same cases through both options and compare accepted cost, review minutes and failure severity. Keep the cheaper model for work where the difference is immaterial."
      },
      {
        "q": "What is the break-even point for automation?",
        "a": "Divide one-time setup cost by the saving per accepted task. A hypothetical $3,000 setup saving $6 per task breaks even after 500 tasks before recurring overhead. If savings are zero or negative, volume alone cannot recover setup cost."
      },
      {
        "q": "How do we avoid counting the same benefit twice?",
        "a": "Trace each claimed benefit back to the hours or expense it represents. If saved hours funded extra delivery, report that delivery as the use of the capacity. Add cash savings only where a separate expense actually fell."
      },
      {
        "q": "What should I investigate when the AI bill doubles?",
        "a": "Break the change into task volume, attempts per task and cost per attempt. Inspect the largest contributor first. Rising volume with stable accepted cost calls for a different decision than repeated failed attempts on unchanged demand."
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
        "a": "Lead with a business commitment, the observed change and the investment needed next. Include a quality check and one uncertainty. Put tool usage in supporting material unless the board is deciding whether to renew licenses."
      },
      {
        "q": "How do I answer the CEO when commits double but revenue stays flat?",
        "a": "Say which link you can demonstrate between engineering work and customer behavior. If you can show earlier release but no usage change, say so. Propose one customer segment to investigate before forecasting revenue."
      },
      {
        "q": "How do I present inconclusive results without losing support?",
        "a": "Name the decision that remains open and the evidence that would resolve it. Ask for a bounded extension tied to a release or customer observation. State what you will stop funding if the evidence remains weak."
      },
      {
        "q": "What is a good headline for an AI investment update?",
        "a": "Use a sentence that contains the result and the decision. For example, “Review still takes two days, so we will test reviewer availability before expanding licenses.” Replace the example with your own observation."
      },
      {
        "q": "How do I report an improvement when several things changed?",
        "a": "List the other changes alongside the result, including staffing, scope and release policy. Describe the improvement as observed during the period. Use a comparison group or staggered rollout before estimating AI’s contribution."
      },
      {
        "q": "Should AI adoption be an executive objective?",
        "a": "Use adoption as a milestone when the immediate question is whether teams can use the capability. Pair it with an outcome such as successful onboarding time. Revisit the adoption target once access and training are established."
      },
      {
        "q": "What do I say when the board asks about headcount savings?",
        "a": "Show which tasks disappeared, which responsibilities remain and how much capacity was redeployed. Identify any actual changes to hiring plans separately. Avoid converting scattered minutes into a staffing commitment without a workable coverage plan."
      },
      {
        "q": "How should I explain delivery risk in one slide?",
        "a": "Name the customer promise, the unresolved dependency and the last useful decision date. Show the consequence of waiting and the option you recommend. Include who can make the decision before the window closes."
      },
      {
        "q": "Which leading indicator should I show before revenue arrives?",
        "a": "Choose the nearest observable step a customer must take for the revenue hypothesis to hold. For a paid integration, that might be successful setup by an eligible account. Explain what evidence would weaken the connection."
      },
      {
        "q": "What should a CEO ask at the next AI review?",
        "a": "Ask each leader to bring one example of a customer outcome that changed, the cost of getting there and a decision they need from you. Compare those examples before committing to a company-wide expansion."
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
        "a": "Consider outside help when a specific decision spans functions and repeated internal attempts have stalled. Write down what the adviser must help you decide. If the issue is a missing product skill, targeted training may be enough."
      },
      {
        "q": "Do we need leadership coaching or delivery consulting?",
        "a": "Choose coaching when the recurring issue is how a leader delegates, challenges or intervenes. Choose delivery consulting when the work requires redesigning queues, responsibilities or release decisions. Test the distinction against one recent delay."
      },
      {
        "q": "What should I ask an adviser before hiring them?",
        "a": "Give them a real decision with identifying details removed. Ask what evidence they would request, who they would involve and what would change their recommendation. Listen for a concrete way to test their explanation."
      },
      {
        "q": "What does a useful first session produce?",
        "a": "Aim to leave with a shared description of the problem, a named decision owner and a test you can run on live work. Agree when you will inspect the result and who will bring the evidence."
      },
      {
        "q": "Who needs to attend a delivery workshop?",
        "a": "Invite the person who experienced the delay, the person who can change the relevant rule and someone who knows the customer commitment. Add others only when they control information or authority the group lacks."
      },
      {
        "q": "What can we share without exposing client details?",
        "a": "Start with roles, relative dates and the sequence of decisions. Replace names with functional labels and omit customer records, source code and private correspondence. Check your organization’s sharing rules before providing any documents."
      },
      {
        "q": "How do I scope a short transformation sprint?",
        "a": "Limit the work to one recurring workflow and one team boundary. Define the starting measure, the change you are willing to try and the decision at the end. Document which teams and systems remain outside scope."
      },
      {
        "q": "How do I compare proposals with different fees?",
        "a": "Put each proposal against the same decision and time horizon. Include internal preparation, leadership hours and follow-up work. Ask which deliverables your team can reuse independently and what evidence would justify another engagement."
      },
      {
        "q": "When should we solve the problem internally?",
        "a": "Start internally when the team agrees on the constraint, has authority to change it and can observe the outcome. Assign an owner and a review date. Reconsider outside help if the same unresolved tradeoff returns."
      },
      {
        "q": "How will I know when to end an engagement?",
        "a": "Ask the internal owner to run the next decision review independently. If the team can identify the issue, test a change and interpret the result without the adviser, discuss a handover. Agree what would warrant a return."
      }
    ]
  }
];
