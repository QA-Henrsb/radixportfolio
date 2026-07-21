IMPROVEMENT-001 — Governance / policy pages should be reviewed on a defined cadence and display consistent "last updated" versioning

Type: UX / Content Governance Improvement
Priority: Medium
Environment: Production
Affected scope: Personal Data Protection and Information Security policy pages

Affected URLs:

Personal Data Protection — PT-BR
https://radixeng.com.br/a-radix/protecao-de-dados-pessoais

Information Security — PT-BR
https://radixeng.com.br/a-radix/seguranca-da-informacao

Steps to Reproduce

Access the Radix website: https://radixeng.com.br/
Open "A Radix" and navigate to "Proteção de Dados Pessoais".
Scroll to the bottom of each policy document and note the "Data da última atualização" (and, where present, the "Revisão").
Repeat for "Segurança da Informação".

Current Behavior

The governance/policy documents display "last updated" dates (and, in some cases, a revision number). At the time of review the following values were observed:

- Aviso de Privacidade e Proteção de Dados Pessoais — Data da última atualização: 06/01/2025
- Cookies — Data da última atualização: 06/01/2025 – Revisão: 3
- Aviso para candidatos — Data da última atualização: 06/01/2025 – Revisão: 3
- Segurança da Informação — Data da última atualização: 05/12/2024 – Revisão: 1

Two observations follow from this:

1. Versioning is inconsistent across documents. Some documents display both a "last updated" date and a "revisão" number, while others display only the date. The Information Security policy is on a different revision track (Revisão: 1) and an older date than the data-protection documents.

2. The dates are aging. As of the review date, the most recent update is from early January 2025 (and the Information Security policy from December 2024). Legal and security policies are typically expected to be reviewed periodically; stale-looking dates can reduce user trust and may not reflect the latest internal revisions.

Suggested Behavior

- Establish and apply a consistent "last updated" + "revision" format across all governance/policy documents (privacy notice, cookies, candidate notice, information security), so users can quickly assess recency and version.
- Define a periodic review cadence (for example, annual) for legal/compliance and security policies, and update the displayed date/revision when a review is completed — even if the content is reaffirmed without changes.
- Ensure the displayed dates always reflect the actual latest internal revision, so published dates do not lag behind approved updates.

Expected Improvement

Consistent, current versioning metadata across all policy pages that lets users (and auditors) immediately understand which version they are reading and when it was last reviewed.

User Impact

Clear, consistent, and current "last updated" information increases trust in the company's legal and security posture and helps data subjects and candidates understand the terms that apply to them. Inconsistent or aging dates can create the impression that policies are not actively maintained.

Acceptance Criteria

- All governance/policy pages use the same "last updated" (and "revision", where applicable) format.
- Each policy page displays a review date consistent with the latest approved internal revision.
- A documented review cadence exists for the privacy, cookies, candidate, and information security policies.
- When a periodic review is completed, the displayed date/revision is updated accordingly.

Note: This item is classified as an improvement rather than a defect. Whether the dates represent genuinely overdue reviews should be confirmed with the Legal / Data Protection and Information Security teams, who own the actual review schedule.

Evidences:

![Security Policies 2024](image.png)

![Privacy Warning LGPD](image-1.png)

![Cookies](image-2.png)

![Privacy Candidates](image-3.png)
