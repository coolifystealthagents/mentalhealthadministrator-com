# Humanizer audit: behavioral-health-billing-codes

Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.
Passes run in order: humanize, audit, final_fix on the complete article. Before file: publishing/humanizer/behavioral-health-billing-codes.before.md (sha256 f914a31f6242faca30ccba75421d2cb8b83939a8c5bfa963b352a0b4c73e4b33).
This pass is the post-render repair for the short_desktop paragraphs_max_three failure on commit bbac95d010379aa101250ff53ef13eb75f58ac0e.

## What changed
- Humanize: read the whole article and split every body paragraph that held more than three sentences into two or three short paragraphs at natural idea boundaries. Eleven paragraphs were split: the opening code-label and claim-failure paragraphs, the guide summary, the CPT code-list caveat, the Medicare social worker education and payment rules, the private-plan note paragraph, the 99214 visit requirements, the 99214 mental-health usage paragraph, the social-worker 99214 scope paragraph, and the staying-updated paragraph.
- Kept every sentence, code number, time range, percentage, link, and factual claim unchanged while splitting; only paragraph breaks changed in the body.
- Audit: checked the full article against the cited CMS Medicare & Mental Health Coverage booklet (March 2026), CMS Evaluation and Management Services guide (May 2026), CMS PFS office/outpatient E/M fact sheet (January 11, 2021), and the AMA CPT and CPT 99214 pages. Verified all 38 body paragraphs now have at most three sentences, each paragraph carries one idea, and niche terms stay explained at first use.
- Final_fix: set frontmatter publishedAt and updatedAt to 2026-12-29 for the 2026-12-29 publishing window, kept slug, title, SEO metadata, category, tags, related slugs, the internal service link to https://mentalhealthadministrator.com/services/behavioral-health-insurance-administration, and all References URLs. Rechecked sentence limits and metrics: average sentence length 8.95 words, no sentence over 25 words, estimated grade 3.28. No em or en dashes, no AI filler, and no invented experience or claims.

## Factual preservation
- All CPT code ranges and descriptions remain as stated in the CMS and AMA sources.
- Medicare payment at 75% of the clinical psychologist fee rate, state authorization, and assignment acceptance remain.
- Code 99214 remains an established patient office visit with a health history and exam as needed plus moderate medical decision making or 30-39 minutes on the visit date.
- The article still tells readers to check state scope and plan rules before a clinical social worker bills 99214.
