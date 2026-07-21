# Radix — QA Portfolio

This project is an independent Quality Assurance portfolio created to demonstrate practical QA skills through exploratory testing, test automation, HTTP/API testing, and performance testing using the public Radix website (https://radixeng.com.br).

> **Disclaimer:** This is an independent portfolio project and is not affiliated with, endorsed by, or commissioned by Radix. All testing was performed against publicly accessible resources with a limited and controlled scope.

4 Bugs Found | 1 Improvement | Playwright E2E | API/HTTP | k6 Performance

---

## 🎯 Project Objective

The goal of this project is to demonstrate a practical QA approach combining:

- Exploratory testing
- Bug identification and documentation
- UX / content-governance improvement analysis
- End-to-End (E2E) test automation
- HTTP/API testing
- Performance testing

The project intentionally focuses on a small but meaningful scope rather than attempting to create a complete test suite for the entire website.

---

## 🛠 Tech Stack

- **Playwright**
- **TypeScript**
- **k6**
- **Node.js**
- **Git / GitHub**
- **Chrome DevTools**

---

## 📂 Project Structure

```text
radix - portfolio/
│
├── docs/
│   ├── bugs/
│   │   ├── BUG-001.md
│   │   ├── BUG-002.md
│   │   ├── BUG-003.md
│   │   └── BUG-004.md
│   │
│   ├── improvements/
│   │   └── IMPROVEMENT-001.md
│   │
│   └── evidences/
│
├── e2e/
│   ├── contact.spec.ts
│   └── api/
│       └── contact-api.spec.ts
│
├── performance/
│   └── k6/
│       ├── smoke.js
│       └── load.js
│
├── .github/
│   └── workflows/
│       └── tests.yml
│
├── playwright.config.ts
├── package.json
└── README.md
```

---

# 🔎 Exploratory Testing

Exploratory testing was performed on the public website with focus on:

- Navigation and call-to-action behavior
- Broken links and outdated destinations (Gupy → inHire migration)
- Recruitment / job-posting link integrity
- Data-protection (LGPD) contact accuracy
- Content governance and policy versioning

The exploratory testing session resulted in:

- **4 documented defects**
- **1 content-governance improvement proposal**

Each defect report includes reproduction steps, actual and expected results, technical analysis, and a placeholder for supporting evidence. The improvement proposal includes the current behavior, suggested behavior, user impact, and acceptance criteria.

### Findings

| ID | Type | Description |
|---|---|---|
| [BUG-001](docs/bugs/BUG-001.md) | Functional / Navigation | "Fale com nossos especialistas" on `/segmentos/financeiro` resolves an email as a URL path, leading to an HTTP 404 |
| [BUG-002](docs/bugs/BUG-002.md) | Functional / Broken Link | "Radix abre 30 vagas para doutores" article links to an inHire job posting that returns HTTP 404 |
| [BUG-003](docs/bugs/BUG-003.md) | Functional / Broken Link | "Confira nossas vagas" on the Radix Everywhere page points to the legacy Gupy domain (404) instead of the active inHire listing |
| [BUG-004](docs/bugs/BUG-004.md) | Data Accuracy / LGPD | Personal Data Protection page publishes an outdated DPO contact (a person no longer with the company) |
| [IMPROVEMENT-001](docs/improvements/IMPROVEMENT-001.md) | Content Governance | Policy pages should follow a defined review cadence and display consistent "last updated" versioning |

Detailed reports are available in the `docs/` directory.

> **Note on evidence:** The `docs/evidences/` folder is where screenshots for each finding should be attached. Reproduction steps and exact URLs are documented in each report so the evidence can be captured and linked.

---

# 🎭 End-to-End Testing — Playwright

The contact flow was selected as the main E2E automation scenario, targeting the Radix contact page (`https://radixeng.com.br/contato`).

The automated test suite covers:

- Navigation from the homepage to the Contact page
- Validation that the contact form and the "Nossos Escritórios" section are rendered
- Validation of the main form fields
- Automated form filling using valid test data
- Verification that the entered values are correctly populated
- Contact form submission flow (documented, intentionally skipped)

The Radix site is built on WordPress + Elementor and the contact form is rendered client-side. To stay robust against implementation details, the tests resolve fields by **accessible name / placeholder / common name attributes** rather than a single hard-coded selector.

### Production Safety

The automated submission scenario is implemented but intentionally skipped during normal test execution, to avoid creating real data in the production CRM.

```typescript
test.skip('should submit the contact form and display the success message', ...)
```

This keeps the complete E2E scenario documented and implemented without generating artificial leads in a production environment.

### Running the E2E Tests

```bash
npx playwright test e2e/contact.spec.ts
```

To execute the tests with the browser visible:

```bash
npx playwright test e2e/contact.spec.ts --headed
```

To use Playwright UI Mode:

```bash
npx playwright test --ui
```

---

# 🔌 HTTP/API Testing

Automated HTTP testing was implemented using Playwright's `APIRequestContext`.

The active test validates the Contact page endpoint by checking:

- HTTP status code
- Successful HTTP response
- Content-Type
- Expected response content (page markup and the `nossos-escritorios` section anchor)

No POST submission is performed against the form endpoint, because it could generate artificial leads and pollute production CRM data. This keeps the automated suite safe to execute while still demonstrating HTTP-level validation.

### Running the API Tests

```bash
npx playwright test e2e/api/contact-api.spec.ts
```

---

# ⚡ Performance Testing — k6

Performance testing was implemented using k6 with two scenarios targeting the Contact page.

### Smoke Test

The smoke test validates basic availability and response behavior using:

- 1 Virtual User
- 3 iterations
- HTTP status validation
- Response content validation
- Response time validation

Thresholds:

```javascript
http_req_failed: ['rate<0.01']
http_req_duration: ['p(95)<2000']
```

### Controlled Load Test

A small controlled load test is executed with gradual ramp-up and ramp-down:

```text
0 VUs
  ↓
2 VUs
  ↓
5 VUs
  ↓
0 VUs
```

The workload is intentionally limited to a maximum of **5 Virtual Users** because the target is a third-party production environment.

Thresholds:

```javascript
http_req_failed: ['rate<0.01']
http_req_duration: ['p(95)<2000']
```

### Results

Results should be populated after executing the scenarios against the Radix contact page:

| Metric | Smoke | Load |
|---|---:|---:|
| Maximum VUs | 1 | 5 |
| HTTP Requests | _to be filled_ | _to be filled_ |
| Successful Checks | _to be filled_ | _to be filled_ |
| HTTP Failure Rate | _to be filled_ | _to be filled_ |
| Average Response Time | _to be filled_ | _to be filled_ |
| p95 | _to be filled_ | _to be filled_ |

### Running the Performance Tests

Smoke test:

```bash
k6 run performance/k6/smoke.js
```

Controlled load test:

```bash
k6 run performance/k6/load.js
```

---

# 🛡️ Testing Approach and Production Safety

Because this project targets a publicly accessible production environment owned by a third party, the testing strategy intentionally avoids disruptive or destructive activities.

The following precautions were applied:

- No stress testing was performed.
- Load testing was limited to a small and controlled workload.
- Automated production CRM submissions are skipped.
- No destructive test scenarios were executed.
- No authentication or authorization mechanisms were tested.
- No attempts were made to bypass security or anti-abuse mechanisms.

The objective is to demonstrate QA engineering practices while respecting the stability and integrity of the production environment.

---

# 📊 Test Coverage Summary

| Area | Coverage | Status |
|---|---|---|
| Exploratory Testing | Navigation, broken links, recruitment links, LGPD contact, content governance | ✅ Completed |
| Bug Reporting | 4 documented defects | ✅ Completed |
| Improvement Analysis | 1 documented improvement | ✅ Completed |
| E2E Automation | Contact flow | ✅ Completed |
| HTTP/API Testing | Contact endpoint validation | ✅ Completed |
| Performance — Smoke | Minimal workload | ✅ Implemented |
| Performance — Load | Controlled workload up to 5 VUs | ✅ Implemented |
| Stress Testing | Not executed against production | ⏭️ Out of scope |

---

# 💡 Key Takeaways

This project demonstrates a risk-based QA approach that combines manual investigation with automated validation.

The exploratory phase identified navigation, broken-link, recruitment-integration, and data-accuracy/compliance issues, plus a content-governance improvement. Playwright was then used to automate a relevant user journey (the contact flow), while HTTP-level tests provided additional validation below the UI layer.

Finally, k6 was used to evaluate basic performance behavior under smoke and controlled load scenarios, with explicit thresholds and production-safe workload limits.

The result is a compact QA portfolio covering multiple layers of software quality while maintaining a responsible testing scope.
