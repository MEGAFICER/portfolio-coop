# ADR-0010 — Owner-supplied résumé PDF

- **Status:** Accepted; supersedes build-time résumé generation
- **Date:** 2026-12-03
- **Deciders:** Khang Nguyen Tran, project maintainers
- **Related:** PRD-009, ADR-0003

## Context

The original site generated its résumé from JSON. The owner supplied `Khang_Nguyen_Tran_Resume_Co-op.pdf` for Download Resume and subsequently requested correcting its displayed portfolio address and clickable hyperlink to `https://megaficer.github.io/portfolio-coop/`. All other content and layout are preserved.

## Decision

1. Track the supplied CV and owner-requested corrections at `public/resume/khang-nguyen-tran-resume.pdf`; builds serve those stored bytes unchanged.
2. The build checks that this file exists, then generates only the Open Graph image and touch icon. It does not print, reformat or overwrite the CV.
3. Preserve the supplied document's page size, layout and two-page content.
4. Keep the existing timestamped download filename and stable public resource URL.
5. Updating the CV means replacing the tracked PDF; the original file outside the repository is never modified.

## Alternatives considered

1. **Continue generating the résumé from JSON.** Rejected because the owner explicitly selected the supplied PDF.
2. **Overwrite the generated résumé after every build.** Rejected because local and CI builds could serve different documents.
3. **Download the PDF from a personal computer during deployment.** Rejected because GitHub Actions cannot access the owner's local filesystem.

## Consequences

- The download delivers the owner's CV exactly as supplied, independently of page-content edits.
- The CV is a versioned binary asset; other local résumé exports remain ignored.
- Website content and CV content are maintained separately.
- Chromium remains a build dependency for social images, not for generating the CV.
- Validation compares the source, public asset and built asset hashes, alongside the existing PDF delivery browser tests.
