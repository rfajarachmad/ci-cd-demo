# ci-cd-demo

A minimal project that demos a realistic CI/CD pipeline using **GitHub Actions**.  
The app itself is a placeholder — the pipelines are the star of the show.

---

## Pipelines

### CI Pipeline — triggered on every Pull Request

```
lint ──► build ──► unit-tests
                └──► security-scan
```

| Stage | Duration | What it simulates |
|---|---|---|
| 🔍 Lint | ~12 s | ESLint + Prettier + tsc type-check |
| 🏗️ Build | ~24 s | Install deps, transpile, bundle |
| 🧪 Unit Tests | ~32 s | 42 tests across 5 suites with coverage |
| 🛡️ Security Scan | ~30 s | Dep audit + CVE scan + SAST (runs in parallel with tests) |

### Release Pipeline — triggered on `v*.*.*` tag push or manually

```
build-package ──► deploy-staging ──► [approval gate] ──► deploy-production
```

| Stage | Duration | What it simulates |
|---|---|---|
| 📦 Build & Package | ~38 s | Prod build, changelog, artifact |
| 🚀 Deploy → Staging | ~48 s | Rollout + smoke tests |
| 🏁 Deploy → Production | ~35 s | Canary rollout + health checks + GitHub Release |

---

## How to Demo

### Triggering the CI Pipeline
1. Create a new branch and open a Pull Request against `main`
2. GitHub Actions will automatically queue the CI workflow
3. Watch the 4 stages progress in the **Checks** tab on the PR

   Or run it manually:  
   **Actions → CI Pipeline → Run workflow**

### Triggering the Release Pipeline
**Option A — Manual (easiest for a demo):**
```
Actions → Release Pipeline → Run workflow
```

**Option B — Via a git tag:**
```bash
git tag v1.0.0
git push origin v1.0.0
```

### Setting Up the Production Approval Gate

The `deploy-production` job uses a GitHub **Environment** named `production`.
To make it pause for approval (the yellow "Waiting for review" banner):

1. Go to **Settings → Environments → New environment** → name it `production`
2. Enable **Required reviewers** → add yourself (or a team)
3. Save

On the next release run the pipeline will pause between staging and production and wait for your click.

---

## Project Layout

```
ci-cd-demo/
├── .github/
│   └── workflows/
│       ├── ci.yml        # PR pipeline
│       └── release.yml   # Release pipeline
├── src/
│   └── index.js
├── package.json
└── README.md
```

## Running Locally

```bash
node src/index.js
# Hello from ci-cd-demo v0.1.0
# Running on Node.js v20.x.x
```
