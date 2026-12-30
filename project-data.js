export const projects = {
  "odyssey": {
    "name": "Project Odyssey",
    "category": "Long-horizon software engineering",
    "company": "Stream processing",
    "subtitle": "I tested whether an event processor could recover from a crash without counting an update twice.",
    "intro": "An event arrives, gets counted, and then the process crashes. On restart, the sender delivers it again. I wanted to see what the agent’s fix would do if the original event had been corrected in the meantime.",
    "focus": [
      "Revision-aware event-time interval joins and differential output",
      "Exactly-once producer sequencing and payload-sensitive replay",
      "Partition watermarks, late-event handling, and safe compaction",
      "Checksum-protected snapshots, durable restart recovery, and concurrency",
      "Deterministic public APIs and indexed mixed workloads"
    ],
    "examples": [
      {
        "title": "Which result survives?",
        "detail": "I changed earlier inputs to a stream join and checked the output after a restart. The processor had to withdraw the old result, add the new one, and remember the revision even after it compacted the data.",
        "evidence": "I also moved records between partitions so a solution couldn’t rely on finding an event in its original location."
      },
      {
        "title": "The first version was too easy",
        "detail": "My first submission didn’t meet the platform’s long-horizon requirement. I’d let the agent solve too many parts of the problem independently.",
        "evidence": "For the next version I put the revision, replay, and recovery checks into the same sequence."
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
    "evidence": "My reference passed 49 of 49 local checks across 12 groups. The starter scored zero. I don’t have a hosted result for that revision."
  },
  "pluto": {
    "name": "Project Pluto",
    "category": "Terminal-based coding agents",
    "company": "AfterQuery",
    "subtitle": "I built Terminal-Bench tasks for coding agents working in Linux.",
    "intro": "When I write a Terminal-Bench task, I give the agent a Linux shell and a problem a developer might run into. I leave out the part about where to look. Finding the right file is part of the job.",
    "focus": [
      "Terminal-driven inspection, implementation, debugging, and testing",
      "Repeatable Linux environments and bounded task scope",
      "Clear success criteria grounded in observable behavior",
      "Failing starter vs passing reference testing",
      "Prevention of hardcoded-output and environment-leakage shortcuts"
    ],
    "examples": [
      {
        "title": "Getting the first failure right",
        "detail": "I run the untouched code before I try my fix. If it stops at a missing dependency, the agent could spend the entire run fixing my setup.",
        "evidence": "I pin the tools in Docker and repeat the run until I can reproduce the problem from a clean start."
      },
      {
        "title": "Checking the repair",
        "detail": "I run the same tests against the starting code and my solution. Then I try a shortcut, like returning the output from the example.",
        "evidence": "If the shortcut works on a second input, I know I’ve missed something in the grader."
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
    "evidence": "I keep my solution and the private checks outside the directory the agent can edit."
  },
  "terminus": {
    "name": "Project Terminus — Edition 2",
    "category": "Systems engineering for AI agents",
    "company": "Snorkel AI benchmark ecosystem",
    "subtitle": "I designed a Go task around applying systemd policies safely and consistently.",
    "intro": "I ran the tool twice and looked at the modification times. A file could have exactly the right contents and still get rewritten on every run. That was one of the bugs I wanted this Go task to catch.",
    "focus": [
      "Layered host/role policy resolution and deletion semantics",
      "Template unit instances and symlink correctness",
      "Unmanaged-path conflict detection and safe adoption",
      "Atomic updates, stale artifact cleanup, and stable second-run behavior",
      "Deterministic, read-only planning and error-before-mutation validation"
    ],
    "examples": [
      {
        "title": "Applying a policy",
        "detail": "The tool reads host and role policies and turns them into systemd files. I set up a separate filesystem so I could inspect the result without touching the host’s services.",
        "evidence": "I checked which policy won when two rules disagreed, where symlinks pointed, and whether the tool left files it didn’t own alone."
      },
      {
        "title": "Running it again",
        "detail": "On the second run, I expected an empty plan and no changes to file timestamps. If the tool found a conflicting file, it had to stop before writing anything.",
        "evidence": "My reference passed the Go tests and all nine independent checks locally."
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
    "evidence": "I didn’t have Docker or Harbor in that environment, so I couldn’t run the hosted agent evaluation."
  },
  "torch": {
    "name": "Project Torch",
    "category": "Machine-learning framework evaluation",
    "company": "AfterQuery",
    "subtitle": "I tested how JAX handled batching, state changes, and custom derivatives together.",
    "intro": "A JAX function can give the right answer on one input and still have a broken derivative. I wrote two tasks to see what happened when an agent had to get batching and differentiation working together.",
    "focus": [
      "JAX tracing and transformations",
      "Batched routing and functional state",
      "Automatic differentiation and custom derivative behavior",
      "Regression protection across alternative implementations",
      "Deterministic reward calibration and tamper-resistant verifier parsing"
    ],
    "examples": [
      {
        "title": "Batched routing",
        "detail": "I tested routing with different combinations of batch inputs, stream state, and validity checks. I tried partial fixes to see how much credit each one earned.",
        "evidence": "My reference passed all 17 tests. In three runs apiece, the starter scored zero and the reference scored one."
      },
      {
        "title": "A custom derivative",
        "detail": "I kept the checks for the new derivative separate from the existing adapter tests. That made it easier to see when a patch repaired one path and broke another.",
        "evidence": "My reference passed 32 of 32 tests on repeated local runs."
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
    "evidence": "I ran JAX on a CPU. Docker and Harbor weren’t available for every run, so the numbers here are local results."
  },
  "corgi": {
    "name": "Project Corgi",
    "category": "Advanced repository engineering",
    "company": "AfterQuery",
    "subtitle": "I built nine coding tasks around compilers, symbolic math, and graph transactions.",
    "intro": "My reference patch for one Cython task touched 23 files. When I tried a partial fix, I wanted to know exactly what still worked. A single pass rate didn’t tell me much.",
    "focus": [
      "Compiler/runtime semantics and extension behavior",
      "Symbolic rewrite systems and independent simplification checks",
      "Versioned graph transaction semantics",
      "Hidden tests grouped and weighted by capability",
      "Partial-credit testing and resistance to trivial benchmark shortcuts"
    ],
    "examples": [
      {
        "title": "Cython",
        "detail": "I split 251 hidden cases into 28 groups. Some covered parallel code running without Python’s global interpreter lock. Others covered how Cython converts collections or chooses which function to call.",
        "evidence": "I scored the groups separately. That way a patch that handled collection conversions could earn credit even if it broke parallel execution."
      },
      {
        "title": "SymPy",
        "detail": "For the symbolic rewrite task, I checked the expressions a rewrite produced and tried partial solutions against the same cases.",
        "evidence": "My reference passed all 210 cases locally. I didn’t run the Docker build or the hosted difficulty and similarity checks."
      },
      {
        "title": "Graph transactions",
        "detail": "A merge can leave the graph looking right while the history behind it is wrong. I looked at how the graph handled savepoints, snapshots, and compaction.",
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
    "evidence": "I worked on nine Corgi tasks. These are the three I can describe in detail, with the checks I ran locally."
  },
  "dynamo": {
    "name": "Project Dynamo",
    "category": "Benchmark verifier engineering",
    "company": "AfterQuery",
    "subtitle": "I repaired benchmark graders that gave incomplete fixes too much credit.",
    "intro": "I worked on graders that were too generous. A patch could pass the visible tests while the original bug was still there. Those patches made good test cases for the grader itself.",
    "focus": [
      "Benchmark/task packaging review",
      "Fail-to-pass vs pass-to-pass regression correctness",
      "Reference-versus-starter reward calibration",
      "Cross-runtime and restart behavior",
      "Verifier integrity and anti-hardcoding probes"
    ],
    "examples": [
      {
        "title": "Keeping the partial fix around",
        "detail": "I ran the starting code, the partial fix, and my reference against the same tests. When the last two got the same score, I looked for an input that would separate them.",
        "evidence": "I also checked what happened after a restart and whether the score depended on the runtime."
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
    "evidence": "If two identical runs give me different scores, I check the environment before changing the tests."
  },
  "fenrir": {
    "name": "Project Fenrir",
    "category": "Fuzzing and software reliability",
    "company": "AfterQuery",
    "subtitle": "I built a C++ debugging task around a decoder that ran out of memory.",
    "intro": "A tiny block header made a C++ decoder ask for several gigabytes of memory. I turned that failure into a debugging task for a coding agent.",
    "focus": [
      "LibFuzzer harnesses reaching real project logic",
      "Structured binary protocol processing and decoder state",
      "Sanitizer/allocator evidence and deterministic proof-of-crash",
      "Separation between PoC, initial repository, and repair",
      "Root-cause fixes with regression and fuzzing checks"
    ],
    "examples": [
      {
        "title": "Following the window length",
        "detail": "I traced the length through the decoder to the point where it allocated memory for the window. Then I reproduced the crash on a clean build.",
        "evidence": "That step mattered because the fuzzing harness itself could fail. I needed to know where the allocation came from."
      },
      {
        "title": "After the patch",
        "detail": "I ran the original input again, then tried other inputs the decoder should still accept.",
        "evidence": "I also checked that the repair hadn’t disabled the harness or singled out the one input I’d used to reproduce the crash."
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
    "evidence": "The task was accepted. In the original evaluation, the model solved it once in ten attempts."
  },
  "silver": {
    "name": "Project Silver",
    "category": "Repository-based agent evaluation",
    "company": "AfterQuery",
    "subtitle": "I turned bugs in a utility billing toolkit into coding tasks.",
    "intro": "A customer can tell you their bill is wrong. They’re unlikely to know which function got the transformer ratio wrong. That’s how I approached writing bug reports for this project.",
    "focus": [
      "Creating coherent repositories with meaningful history",
      "Candidate base/fix commit selection",
      "Outcome-focused bug reports rather than code-location hints",
      "Regression checks on technical and numerical invariants",
      "Clean repository submission and task evaluation planning"
    ],
    "examples": [
      {
        "title": "GridOps",
        "detail": "I picked a commit where the calculation was wrong and a second one where it was fixed. I checked the same meter data against both.",
        "evidence": "The repository covered estimated readings, feeder losses, transformer ratios, and meters that hadn’t been assigned. I prepared 21 commits and ran 25 tests, all of which passed locally on the repaired version."
      },
      {
        "title": "Pydantic",
        "detail": "In a separate assessment, I followed a computed field through schema generation to see when it should be left out of serialized output.",
        "evidence": "I prepared a reference patch and a test specification. I don’t have a final review result for that assessment."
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
    "evidence": "I left the file and function names out of the bug report so the agent had to follow the calculation through the code."
  },
  "kepler": {
    "name": "Project Kepler",
    "category": "Formal mathematics and optimization benchmarks",
    "company": "AfterQuery",
    "subtitle": "I designed math and optimization tasks that agents could solve in more than one way.",
    "intro": "One of my Kepler tasks passed the local checks and failed review. The feedback covered two very different problems. One was where the program saved its report. The other was whether the math was hard enough.",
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
        "detail": "I revised the problem so that solving one numerical instance wouldn’t settle it. The solution needed a mathematical argument that still held when the inputs changed.",
        "evidence": "I checked the revised math locally. I don’t have a hosted result for the latest version."
      },
      {
        "title": "Recourse Regret Audit",
        "detail": "This was the task that failed review. My reference solution passed the initial checks, but the report path and the difficulty both came up in feedback.",
        "evidence": "I’d checked that the task could be solved. I still had to work out whether someone could earn the same score by taking a shortcut."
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
    "evidence": "I used exact calculations and optimization certificates to check the answers independently."
  },
  "starfish": {
    "name": "Project Starfish — Coding",
    "category": "Scientific and engineering coding benchmarks",
    "company": "Snorkel AI",
    "subtitle": "I built scientific coding tasks from electrical measurements and engineering design problems.",
    "intro": "I studied motors and transformers in college. On Starfish I got to work backwards from measurements, writing coding problems where the agent had to work out what was happening to the equipment.",
    "focus": [
      "Physical calibration and noise/transient rejection",
      "Current/voltage signal analysis and numerical reconstruction",
      "Robust optimization under multiple degradation scenarios",
      "Independent reconstruction of physics from source data",
      "Cross-file schema, identity, residual, and numerical consistency checks"
    ],
    "examples": [
      {
        "title": "Substation grounding",
        "detail": "Would the same grounding design still meet the safety limits as conditions changed? I checked 45 combinations of operating conditions and degradation.",
        "evidence": "My grader recalculated touch and step exposure as well as the heat in each branch."
      },
      {
        "title": "Solar strings",
        "detail": "I used current and voltage readings taken under different conditions. A brief transient could throw off the diagnosis.",
        "evidence": "I checked how the solution calibrated the readings, handled the transient, and fitted the physical model."
      },
      {
        "title": "Transformer resonances",
        "detail": "The task used measurements of a transformer’s frequency response. The agent had to estimate the resonances and assess the transformer’s condition.",
        "evidence": "I checked the fitted resonances against the calibrated response."
      },
      {
        "title": "Motor faults",
        "detail": "I paired current readings with vibration measurements and asked the agent to diagnose the fault.",
        "evidence": "I checked whether the diagnosis made sense given the motor’s slip and the frequencies of the sidebands."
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
    "evidence": "By my count, I had 66 accepted Starfish tasks. I have individual acceptance records for the four examples here."
  }
};
