# ADR-0011 — Anonymised clients, real numbers

- **Status:** Accepted; owner-supplied project-label exceptions for the local co-op copy added 2026-12-03
- **Date:** 2026-11-23
- **Deciders:** Khang Nguyen Tran (decision owner), project maintainers
- **Related:** PRD-002, PRD-012

## Context

The source material names specific customer programmes and silicon: a 7nm NoC block, a 16nm wrapper/EMI block, a 14nm DDR PHY, a UMC test chip, GPU blocks. Khang worked at Faraday, a design-services company, where customer identity is normally covered by NDA. Publishing "Intel 16nm wrapper at 528 MHz, 1.4M instances" is specific enough to be identifying even without a name.

At the same time, vague copy ("worked on advanced-node blocks") destroys the entire value of the portfolio. Numbers are what hiring managers screen on.

## Decision

The original portfolio withholds customer, product and foundry names while naming employers and retaining quantitative details.

On 2026-12-03, the owner explicitly supplied TSMC, INTEL and UMC labels for six named projects in the local co-op version. Use those requested labels in the project headings. Keep other customer and product identifiers withheld and preserve the original detailed metrics unless the owner supplies a correction.

The six allowed headings are recorded in `tests/unit/content.test.ts`. Its existing name checks exclude only those exact heading strings, so other occurrences remain blocked. Generic node descriptions may still appear in the detailed content.

The owner initially requested local-only work, then authorized uploading this co-op version to `MEGAFICER/portfolio-coop`. On 2026-12-03 the owner made that repository public and explicitly requested publishing the co-op website. The original `MEGAFICER/portfolio` repository remains excluded. The supplied labels do not assert employer clearance.

## Alternatives considered

1. **Full disclosure with names.** Strongest recruiter signal, highest legal and professional risk. Rejected without written clearance from Khang and his former employer.
2. **Fully generic copy, no numbers.** Zero risk, zero value; indistinguishable from every other new-grad portfolio.
3. **Wait for clearance before publishing anything.** Blocks the entire project on a third party. Rejected; the anonymised version is publishable now and can be upgraded later.
4. **Password-protected detail page.** Adds auth, hurts SEO and accessibility, and does not remove the disclosure risk.

## Consequences

**Positive**

- The local co-op copy uses the project headings explicitly requested by the owner.
- Still highly specific: a PD hiring manager can tell a 3.7M-instance, 801 MHz, 20K-pin block from a toy project.
- The ban list remains enforced outside the six approved project headings.

**Negative / risks**

- Some recruiters infer less about the exact product domain; mitigated by naming the problem class (networking NoC, wrapper/EMI, DDR PHY).
- The node tiers are one abstraction step away from a name; if Khang's employer considers even node + frequency identifying, this ADR must be revisited.
- The earlier issue #3 remains part of the original portfolio's handover; it is not a prerequisite for the explicitly requested local edits.
