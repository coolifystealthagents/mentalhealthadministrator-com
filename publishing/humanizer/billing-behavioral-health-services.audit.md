# Humanizer audit: billing-behavioral-health-services

Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.
Passes run in order: humanize, audit, final_fix on the complete draft. Before file: publishing/humanizer/billing-behavioral-health-services.before.md.

## What changed
- Split dense multi-idea paragraphs into 2-3 short sentences at natural idea boundaries. Example: the opening "billing chain" paragraph and the coverage, authorization, and denial paragraphs now each carry one idea at a time.
- Replaced multi-syllable or formal words with plain words while keeping niche terms explained at first use ("behavioral health", "CMS", "MFTs", "MHCs", "CPT codes", "prior authorization"). Examples: "furnish" to "give", "illustrative" to "simple example" framing kept as "not a measured result", "utilize" absent.
- Removed the duplicate metadata block from the body (slug, meta title, meta description, publish date) because that metadata lives in MDX frontmatter; the body now opens with the article hook.
- Converted the internal link and CMS links to full canonical Markdown URLs. Both internal service links and both CMS reference URLs are preserved in the body and References.
- Removed buyer-guide filler and staged phrasing ("Here is how...") where it only repeated a point; every factual claim from the draft remains.
- Kept short, direct verbs and contractions where natural. No em dashes were used before or after.
- Used the sheet outline wording for the first section heading ("Overview of behavioral health billing processes") instead of the draft's "Quick overview" label; the other outline section headings keep their sheet wording too.
- Regenerated frontmatter fields (category, tags, readingTime, key_takeaways, heroImageAlt) from the article content; slug, title, seoTitle, description, and publish date match the sheet brief.

## Fact preservation check
- CMS psychotherapy for crisis page (accessed 2026-12-16): Medicare pays for psychotherapy for crisis using CPT codes 90839 and 90840 under the Physician Fee Schedule; urgent assessment, mental status exam and psychotherapy, mobilizing resources, and reducing trauma risk; can be furnished in facility or non-facility settings including hospitals, skilled nursing facilities, physician offices, and patient homes. Matches body section "Understanding CMS behavioral health billing guidelines".
- CMS Marriage and Family Therapists & Mental Health Counselors page (accessed 2026-12-16): effective January 1, 2024, MFTs and MHCs can bill Medicare independently for diagnosis and treatment of mental illness; Medicare Part B pays them at 75% of what a clinical psychologist would be paid. Matches body and FAQ.
- Internal link https://mentalhealthadministrator.com/services/behavioral-health-insurance-administration preserved, plus https://mentalhealthadministrator.com/services/mental-health-billing-and-claims-follow-up; both returned HTTP 200 on 2026-12-16.
- Required FAQ "Common questions about CMS behavioral health billing" kept with all five Q&As and References section.
- No invented clients, quotes, prices, statistics, or results. The video-clinic example is labeled illustrative ("That story is illustrative, not a measured result." in draft; plain wording kept).
- Heading order, frontmatter slug/title/description, link targets, and factual claims preserved.

## Metrics after final_fix
Average sentence words 9.59, estimated grade 3.65, long sentences over 25 words: 0, prose words 1611, sentences 168. Every body paragraph is 3 sentences or fewer.
