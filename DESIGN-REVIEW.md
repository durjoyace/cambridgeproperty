# Property inquiry

Focused design review · 2026-12-26 · source snapshot 00156419. Recheck these findings against the current branch before reuse.

## $ace-strategy

An owner arriving on /sell-your-property needs to know whether the firm received a confidential submission. Test whether owners can identify the result without sending twice.

## $ace-research

[Opendoor](https://help.opendoor.com/selling/how-it-works/how-selling-to-opendoor-works) separates the seller’s steps. [Massachusetts homeowner guidance](https://www.mass.gov/info-details/frequently-asked-questions-homeowners) distinguishes the parties involved. Make responsibility explicit without implying a brokerage or immediate offer.

## $ace-direction

Keep the italic ampersand, paper palette and named partners. Treat the outcome like a signed receipt.

## $ace-journeys

In src/components/forms/PropertySubmissionForm.tsx, step changes focus a heading but submission replaces the active button. Focus the result on success and on failure, including after retry.

## $ace-voice

Keep “Submission received.” It describes storage. Do not claim an inbox received a notification. Verify the 48 business hour commitment separately.

## $ace-discovery

Let owners share the public criteria. Keep inquiry contents out of links and analytics. Check the acquisition email fallback.

## $ace-simplify

Use the existing message as the focus destination. A second toast would announce the same event twice.

## $ace-qa

Mounted the actual React form with local mutation fixtures. Forced failure then successful retry. Focus previously fell away from the result and now reaches both messages. No submission, delivery or styling integration tested.

The isolated Chromium checks covered 390, 768, 1024, 1280 and 1440 px. They test behavior with partial dependencies. Full visual fidelity, accessibility conformance and end-to-end integration remain open.

## Proposed experiment

Measure correct outcome identification per simulated submission. Reject if retries increase or keyboard users miss the fallback. No conversion impact has been measured.

Use the eight named skills in .agents/skills for the next review. Reference observations are based on documentation or source excerpts, accessed December 26, 2026.
