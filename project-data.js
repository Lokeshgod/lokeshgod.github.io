export const projects = {
  "odyssey": {
    "name": "Project Odyssey",
    "category": "Long-horizon software engineering",
    "company": "Stream processing",
    "subtitle": "I tested whether an event processor could recover from a crash without counting an update twice.",
    "intro": "A replay can look like a new event, especially after a restart. I wrote tests that changed earlier inputs, moved data between partitions, and brought the processor back online. Then I checked which results it kept, withdrew, or added.",
    "focus": [
      "Revision-aware event-time interval joins and differential output",
      "Exactly-once producer sequencing and payload-sensitive replay",
      "Partition watermarks, late-event handling, and safe compaction",
      "Checksum-protected snapshots, durable restart recovery, and concurrency",
      "Deterministic public APIs and indexed mixed workloads"
    ],
    "examples": [
      {
        "title": "Recovering a temporal join",
        "type": "Stream processing",
        "detail": "I revised earlier events and checked that the processor withdrew outdated results. I also tested whether it remembered the latest revision after compaction and restart.",
        "evidence": "My reference scored 1.0 across 49 local cases. The untouched starter scored 0.0."
      },
      {
        "title": "What I changed after review",
        "type": "Design revision",
        "detail": "The first version let an agent solve too much of the problem in isolation. I revised it so that a decision about one operation affected what happened after a restart.",
        "evidence": "I combined replay, recovery, and revision checks in the same test sequences."
      }
    ],
    "grader": [
      "Separate correctness cases by state transitions, recovery, concurrency, and performance",
      "Test cross-feature sequences in addition to individual capabilities",
      "Normalize graded partial credit against a nonblank starter baseline",
      "Use unseen identities, partition moves, corrupt snapshots, and process restarts to reject shortcuts"
    ],
    "stack": [
      "Python",
      "Linux",
      "pytest-style verifiers",
      "Checksums",
      "Concurrency",
      "JSON-lines CLI"
    ],
    "evidence": "My first submission fell short of the platform’s long-horizon requirement. I tested the revision locally and don’t have a hosted result or an agent solve rate for it.",
    "outcome": "My reference passed all 49 checks across 12 test groups.",
    "metric": "49 / 49",
    "metricCaption": "Local checks passed"
  },
  "pluto": {
    "name": "Project Pluto",
    "category": "Terminal-based coding agents",
    "company": "AfterQuery",
    "subtitle": "I built Terminal-Bench tasks for coding agents working in Linux.",
    "intro": "I start with a problem a developer could actually run into at the command line. The agent gets a working environment and a description of what needs to change. I leave it to the agent to inspect the files, choose a fix, and test it.",
    "focus": [
      "Terminal-driven inspection, implementation, debugging, and testing",
      "Repeatable Linux environments and bounded task scope",
      "Clear success criteria grounded in observable behavior",
      "Failing starter vs passing reference testing",
      "Prevention of hardcoded-output and environment-leakage shortcuts"
    ],
    "examples": [
      {
        "title": "Setting up a terminal task",
        "type": "Task design",
        "detail": "I wrote the instructions around what the finished program should do. Then I put the tools and dependencies the agent needed into a repeatable Linux environment.",
        "evidence": "I kept my solution and the hidden checks outside the files the agent could edit."
      },
      {
        "title": "Testing the starting code and the fix",
        "type": "Grading",
        "detail": "I ran the same tests on the starting code and my reference solution. That gave me a way to spot tests that passed before anyone fixed the bug.",
        "evidence": "I used edge cases to catch partial fixes that worked on the example alone."
      }
    ],
    "grader": [
      "Test actual execution rather than existence of files or string matching",
      "Fix toolchain versions and eliminate unnecessary external services",
      "Exercise edge cases and regressions",
      "Keep solution and grader source out of the editable agent environment"
    ],
    "stack": [
      "Linux",
      "Shell",
      "Python",
      "Docker task configurations",
      "Terminal-Bench style environments"
    ],
    "evidence": "Before I give a task to an agent, I run the starting code and check why it fails. A missing dependency can look just like the bug I’m trying to test.",
    "outcome": "I packaged the environment, wrote a reference solution, and built the grader.",
    "metric": "Linux",
    "metricCaption": "Terminal-Bench tasks"
  },
  "terminus": {
    "name": "Project Terminus — Edition 2",
    "category": "Systems engineering for AI agents",
    "company": "Snorkel AI benchmark ecosystem",
    "subtitle": "I designed a Go task around applying systemd policies safely and consistently.",
    "intro": "My main question was what would happen if someone ran the tool twice. I set up a separate filesystem for testing, applied several layers of policy, then checked for unexpected changes to files, ownership, and symlinks.",
    "focus": [
      "Layered host/role policy resolution and deletion semantics",
      "Template unit instances and symlink correctness",
      "Unmanaged-path conflict detection and safe adoption",
      "Atomic updates, stale artifact cleanup, and stable second-run behavior",
      "Deterministic, read-only planning and error-before-mutation validation"
    ],
    "examples": [
      {
        "title": "unitfleet-reconcile",
        "type": "Go and systemd",
        "detail": "I tested how the tool combined host and role policies, handled conflicting files, and cleaned up stale links when a service changed state.",
        "evidence": "My reference passed the Go tests and all nine external checks locally."
      },
      {
        "title": "Checking the task bundle",
        "type": "Packaging",
        "detail": "I reviewed the task bundle and checked what I could reproduce outside a container.",
        "evidence": "I completed the static packaging checks. I couldn’t run a full container evaluation in that environment."
      }
    ],
    "grader": [
      "Check second-run no-op behavior including stable modification times",
      "Refuse conflicting unmanaged files before mutation",
      "Verify cleanup on enable/mask transitions",
      "Test exact symlink targets and ownership across multiple scenarios"
    ],
    "stack": [
      "Go",
      "systemd",
      "Filesystem APIs",
      "pytest",
      "Linux",
      "Task packaging"
    ],
    "evidence": "I ran the Go tests and nine separate checks locally. I didn’t have Docker or Harbor in that environment, so I couldn’t measure how agents performed on the hosted task.",
    "outcome": "My reference also passed the visible Go tests.",
    "metric": "9 / 9",
    "metricCaption": "Local verifier checks passed"
  },
  "torch": {
    "name": "Project Torch",
    "category": "Machine-learning framework evaluation",
    "company": "AfterQuery",
    "subtitle": "I tested how JAX handled batching, state changes, and custom derivatives together.",
    "intro": "A fix could work for one input and fail as soon as I batched it or took a derivative. I wrote tests around those combinations and used partial fixes to check whether the grader gave credit for the behavior that actually worked.",
    "focus": [
      "JAX tracing and transformations",
      "Batched routing and functional state",
      "Automatic differentiation and custom derivative behavior",
      "Regression protection across alternative implementations",
      "Deterministic reward calibration and tamper-resistant verifier parsing"
    ],
    "examples": [
      {
        "title": "Checkified Batched Routing",
        "type": "Batched routing",
        "detail": "I tested how routing behaved when validity checks, batches, and multiple streams interacted. I also tried partial fixes to calibrate the scoring.",
        "evidence": "My reference passed 17 of 17 tests. Across three runs each, the starting code scored 0 and my solution scored 1."
      },
      {
        "title": "Routed Adapter Primitive",
        "type": "Custom derivatives",
        "detail": "I separated tests for the new derivative behavior from regression tests for the rest of the adapter.",
        "evidence": "My reference passed all 32 tests. On repeated runs, the starter scored 0 and my reference scored 1."
      }
    ],
    "grader": [
      "Design fail-to-pass and pass-to-pass cases",
      "Verify JAX semantic correctness under transformations",
      "Test partial fixes to ensure reward reflects actual progress",
      "Protect test parsing against forged reports and shortcut behavior"
    ],
    "stack": [
      "Python",
      "JAX",
      "PyTrees",
      "Autodiff",
      "pytest",
      "Shell verifiers"
    ],
    "evidence": "I ran these tests on a CPU with JAX. Some runs didn’t include Docker or Harbor, so I’m sharing the local results only.",
    "outcome": "My reference for the routed adapter passed all 32 tests.",
    "metric": "32 / 32",
    "metricCaption": "Local tests passed"
  },
  "corgi": {
    "name": "Project Corgi",
    "category": "Advanced repository engineering",
    "company": "AfterQuery",
    "subtitle": "I built nine coding tasks around compilers, symbolic math, and graph transactions.",
    "intro": "One of my Cython patches touched 23 files. The tricky part was checking that changes to the compiler still produced the right behavior at runtime. I tried incomplete fixes to see where the tests would catch them.",
    "focus": [
      "Compiler/runtime semantics and extension behavior",
      "Symbolic rewrite systems and independent simplification checks",
      "Versioned graph transaction semantics",
      "Hidden tests grouped and weighted by capability",
      "Partial-credit testing and resistance to trivial benchmark shortcuts"
    ],
    "examples": [
      {
        "title": "Cython Native Execution Model",
        "type": "Compiler behavior",
        "detail": "I tested how Cython handled parallel code without the GIL, native collection conversions, and dispatch across execution modes.",
        "evidence": "My reference patch touched 23 files. I grouped 251 hidden test cases into 28 weighted groups. I didn’t measure a live agent pass rate."
      },
      {
        "title": "SymPy E-Graph Rewrite Runtime",
        "type": "Symbolic math",
        "detail": "I checked how SymPy applied rewrite rules by comparing my reference implementation with partial solutions.",
        "evidence": "My reference passed all 210 local cases. I didn’t run Docker or the platform’s similarity and difficulty checks."
      },
      {
        "title": "Versioned Transactional Graph Runtime",
        "type": "Graph transactions",
        "detail": "I looked at what happens to savepoints, snapshots, and the transaction log when branches merge or the database compacts old data.",
        "evidence": "I reviewed 61 cases in a static audit. I didn’t run the full container build."
      }
    ],
    "grader": [
      "Score each capability separately so partial fixes earn the right credit.",
      "Run the reference implementation against hidden cases.",
      "Check that merges and snapshots preserve the graph’s transaction history.",
      "Reject attempts to change protected source files."
    ],
    "stack": [
      "Cython",
      "Python",
      "SymPy",
      "NetworkX",
      "Multi-file patching",
      "Sealed tests"
    ],
    "evidence": "I worked on nine Corgi tasks. The most useful feedback came from grouping tests by feature. A single score could hide a broken compiler path, but the breakdown showed me exactly which behavior failed locally.",
    "outcome": "I’ve included three examples with my local test results and review notes.",
    "metric": "9",
    "metricCaption": "Tasks I worked on"
  },
  "dynamo": {
    "name": "Project Dynamo",
    "category": "Benchmark verifier engineering",
    "company": "AfterQuery",
    "subtitle": "I repaired benchmark graders that gave incomplete fixes too much credit.",
    "intro": "I started by looking at patches that passed the visible tests while leaving part of the bug intact. Then I tightened the task description, checked the test environment, and added cases that exposed what the patch missed.",
    "focus": [
      "Benchmark/task packaging review",
      "Fail-to-pass vs pass-to-pass regression correctness",
      "Reference-versus-starter reward calibration",
      "Cross-runtime and restart behavior",
      "Verifier integrity and anti-hardcoding probes"
    ],
    "examples": [
      {
        "title": "Catching incomplete repairs",
        "type": "Regression testing",
        "detail": "I traced why a partial fix could pass the visible checks and built tests around the behavior that still failed.",
        "evidence": "I compared the results across runtimes and restarts and checked whether a hardcoded answer could earn credit."
      }
    ],
    "grader": [
      "Ensure all required inputs and outputs are public in the task specification",
      "Compare against independent calculation where practicable",
      "Keep scoring deterministic and interpretable",
      "Ensure tests cannot be passed by editing a report or verifier"
    ],
    "stack": [
      "Python",
      "Bash",
      "pytest",
      "Reproducible tasks",
      "Automated grading"
    ],
    "evidence": "I check that a partial repair still fails the right tests. If the score changes between identical runs, I investigate the environment before I change the grading rules.",
    "outcome": "I compared the original code, partial repairs, and reference solutions.",
    "metric": "pytest",
    "metricCaption": "Grader design"
  },
  "fenrir": {
    "name": "Project Fenrir",
    "category": "Fuzzing and software reliability",
    "company": "AfterQuery",
    "subtitle": "I built a C++ debugging task around a decoder that ran out of memory.",
    "intro": "A small input could make the decoder request several gigabytes of memory. I traced the failure through the decoder and built a task that asked the agent to reproduce the crash, repair the cause, and keep valid inputs working.",
    "focus": [
      "LibFuzzer harnesses reaching real project logic",
      "Structured binary protocol processing and decoder state",
      "Sanitizer/allocator evidence and deterministic proof-of-crash",
      "Separation between PoC, initial repository, and repair",
      "Root-cause fixes with regression and fuzzing checks"
    ],
    "examples": [
      {
        "title": "Tracing the VaultWire decoder crash",
        "type": "Crash reproduction",
        "detail": "I followed a window length from a block header through several decoding functions to the allocation that exhausted memory.",
        "evidence": "I reproduced the failure in the decoder on a clean build and checked the repair with the same input."
      },
      {
        "title": "Checking the repair on other inputs",
        "type": "Regression tests",
        "detail": "I checked that the crash came from the decoder itself and that the repair still handled other valid inputs.",
        "evidence": "My grader checked for changes that disabled the test harness or handled only the original failing input."
      }
    ],
    "grader": [
      "Reproduce the same failure on a clean build",
      "Check the crash originates inside meaningful project code",
      "Require PoC to stop crashing after an actual patch",
      "Exercise other inputs and forbid disabling the harness"
    ],
    "stack": [
      "C++",
      "libFuzzer",
      "Sanitizers",
      "LLVM toolchain",
      "Git",
      "CI"
    ],
    "evidence": "The model solved my task once in ten attempts in the original evaluation. The hardest part of grading was telling a genuine repair from a change that simply hid the crash.",
    "outcome": "I traced the crash and tested a fix that kept valid inputs working.",
    "metric": "1",
    "metricCaption": "Accepted C++ task"
  },
  "silver": {
    "name": "Project Silver",
    "category": "Repository-based agent evaluation",
    "company": "AfterQuery",
    "subtitle": "I turned bugs in a utility billing toolkit into coding tasks.",
    "intro": "I picked a commit where the bug was present and another where it was fixed. I used the difference to write a bug report that described what a customer would notice and left the agent to trace the problem through the repository.",
    "focus": [
      "Creating coherent repositories with meaningful history",
      "Candidate base/fix commit selection",
      "Outcome-focused bug reports rather than code-location hints",
      "Regression checks on technical and numerical invariants",
      "Clean repository submission and task evaluation planning"
    ],
    "examples": [
      {
        "title": "GridOps Meter Billing Toolkit",
        "type": "Utility billing",
        "detail": "I worked on transformer ratios, feeder losses, estimated meter readings, and the treatment of unassigned meters during reconciliation.",
        "evidence": "My GridOps repository had 21 commits and passed all 25 local tests."
      },
      {
        "title": "Pydantic computed fields",
        "type": "Serialization",
        "detail": "I traced how excluding a computed field affected serialization across the schema generation code.",
        "evidence": "I prepared the reference patch and test specification. I don’t have a final review result for this assessment."
      }
    ],
    "grader": [
      "Use a broken base commit and a known working fix commit",
      "Include tests that fail before the repair and pass after",
      "Check domain-specific correctness rather than superficial code style",
      "Keep commit history and scripts repeatable"
    ],
    "stack": [
      "Python",
      "Git",
      "pytest",
      "Repository history",
      "Schemas",
      "Data processing"
    ],
    "evidence": "I learned to start with the billing discrepancy a customer would see. That left the agent free to follow the calculation through the code. The 25 passing tests are from my local GridOps run.",
    "outcome": "I prepared a repository with 21 commits and ran the billing tests locally.",
    "metric": "25 / 25",
    "metricCaption": "Local GridOps tests passed"
  },
  "kepler": {
    "name": "Project Kepler",
    "category": "Formal mathematics and optimization benchmarks",
    "company": "AfterQuery",
    "subtitle": "I designed math and optimization tasks that agents could solve in more than one way.",
    "intro": "I wanted to know whether a solution would hold up when the inputs changed. I used exact calculations and independent checks to test mathematical identities, constraints, and optimization results across cases.",
    "focus": [
      "Operations research and constrained optimization",
      "Algebraic/structural mathematics, proof-style validation",
      "Exact reference calculations and independent verifier checks",
      "Oracle/NOP calibration and reproducible task packaging",
      "Adversarial, similarity, clarity, and quality reviews"
    ],
    "examples": [
      {
        "title": "Coupled Lifting Series",
        "type": "Mathematical reasoning",
        "detail": "I revised the instructions so the task asked for a general mathematical argument beyond the original numerical example.",
        "evidence": "I checked the revised mathematics locally. I don’t have a hosted result for the latest version."
      },
      {
        "title": "Recourse Regret Audit",
        "type": "Quality review",
        "detail": "I compared my local reference results with the feedback on the task’s difficulty and the location of the output report.",
        "evidence": "The task passed the initial structural checks but failed quality review. The feedback flagged both the report path and the difficulty."
      }
    ],
    "grader": [
      "Verify exact identities and optimization certificates",
      "Run untouched and reference paths separately",
      "Investigate shortcut routes and partial solutions",
      "Require clear domain significance instead of artificial difficulty"
    ],
    "stack": [
      "Python",
      "Mathematical optimization",
      "SymPy",
      "Test harnesses",
      "Deterministic scoring"
    ],
    "evidence": "One task passed my local checks and still failed review. That pushed me to check whether the problem required real mathematical reasoning and whether the instructions made the expected output clear.",
    "outcome": "I used exact calculations to check solutions and looked for shortcuts in each task.",
    "metric": "SymPy",
    "metricCaption": "Reference solutions"
  },
  "starfish": {
    "name": "Project Starfish — Coding",
    "category": "Scientific and engineering coding benchmarks",
    "company": "Snorkel AI",
    "subtitle": "I built scientific coding tasks from electrical measurements and engineering design problems.",
    "intro": "My electrical engineering background shaped how I approached these tasks. I started with raw measurements and asked the agent to turn them into a diagnosis or a design decision. I wrote independent calculations to check whether the answer made physical sense.",
    "focus": [
      "Physical calibration and noise/transient rejection",
      "Current/voltage signal analysis and numerical reconstruction",
      "Robust optimization under multiple degradation scenarios",
      "Independent reconstruction of physics from source data",
      "Cross-file schema, identity, residual, and numerical consistency checks"
    ],
    "examples": [
      {
        "title": "Seasonal Substation Grounding-Grid Remediation",
        "type": "Grounding systems",
        "detail": "I asked the agent to evaluate a substation grounding design under changing conditions, including seasonal degradation.",
        "evidence": "I checked touch and step exposure, grounding calculations, and branch heating across 45 combinations of conditions."
      },
      {
        "title": "PV String Health Reconstruction",
        "type": "Solar diagnostics",
        "detail": "I built a task around diagnosing photovoltaic strings from current and voltage readings taken under different conditions.",
        "evidence": "I checked the calibration, treatment of transients, and fit of the physical model against the measurements."
      },
      {
        "title": "Transformer FRA Resonance Reconstruction",
        "type": "Transformer diagnostics",
        "detail": "I used complex transfer measurements to test how an agent estimated resonances and assessed transformer condition.",
        "evidence": "I checked the resonance fit against the calibrated frequency response."
      },
      {
        "title": "Motor Current Signature Reconstruction",
        "type": "Motor diagnostics",
        "detail": "I combined current and vibration measurements to test whether the agent could diagnose a motor fault.",
        "evidence": "I checked whether the diagnosis agreed with the measured slip and sideband frequencies."
      }
    ],
    "grader": [
      "Independently recompute physical quantities and constraints",
      "Verify exact coverage of scenarios and input records",
      "Reject results that copy a plausible expected-output table",
      "Test infeasible and holdout behavior and check diagnostic handoffs"
    ],
    "stack": [
      "Python",
      "Numerical analysis",
      "Electrical engineering",
      "Independent verifiers",
      "Robust optimization"
    ],
    "evidence": "By my count, I had 66 accepted Starfish tasks. I have individual acceptance records for the four examples here. In each one, I went back to the raw measurements to check the engineering decision.",
    "outcome": "I’ve picked four examples that draw on my electrical engineering background.",
    "metric": "66",
    "metricCaption": "My accepted Starfish tasks"
  }
};
