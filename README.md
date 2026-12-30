# Lokesh Matta — AI Benchmark Engineering

[![Portfolio](https://img.shields.io/badge/portfolio-live-b9f2c5?style=flat-square&labelColor=0b1116)](https://lokeshgod.github.io/)
[![Verify site and demo](https://github.com/Lokeshgod/lokeshgod.github.io/actions/workflows/verify.yml/badge.svg)](https://github.com/Lokeshgod/lokeshgod.github.io/actions/workflows/verify.yml)

I’m Lokesh Matta. I build Terminal-Bench tasks and automated graders for AI coding agents. This is the source for [my portfolio](https://lokeshgod.github.io/).

- [Browse my projects](https://lokeshgod.github.io/#work) to see what I built and how I tested it.
- [Read my case studies](https://lokeshgod.github.io/#case-studies) on a decoder crash, electrical safety checks, and recovery after a restart.
- [Try my grader](https://lokeshgod.github.io/#lab) to compare three implementations on seven replay and ordering tests.
- [Search my archive](https://lokeshgod.github.io/#archive) for other projects and applications.

## Local development

No web framework or external runtime dependencies are necessary. Open the site through an HTTP static server (ES modules do not load correctly via `file://` in many browsers):

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

To verify the public grader:

```bash
node demo/run.mjs
npm test
npm run check
```

GitHub Actions runs the tests on pushes and pull requests.

## About the examples

I built the demo specifically for this portfolio. I keep client code, datasets, and private tests out of this repository. I distinguish local test results from platform approvals. I used AI tools to help develop the site and parts of my benchmark work.

## Contact

lokesh5649p@gmail.com
