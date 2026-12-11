# Basic profiles: what each one applies and why

Presets are **starting points built from the evidence notes plus design judgement**, not clinical advice and not validated as combinations. The reader can always change anything under Advanced. Marker: ● studies exist (not always in that group) · ○ design judgement. Source claims and their verification status: `evidence.md`.

| Setting | Suggested option | For | Marker | Basis |
|---|---|---|---|---|
| Spacing | Moderate | Dyslexia | ● | Zorzi 2012 (extra spacing); Galliussi 2020 (letters without words slows reading). Guidance values differ, so only "moderate" is preset. |
| Line width | Narrow | Dyslexia, ADHD | ○ | Short lines helped only subsets (Schneps 2013). |
| Typeface | none | – | ● | No benefit of "dyslexia fonts" (2026 meta-analysis). Never preset. |
| Background | Soft | ADHD, autism | ○ | Sensory comfort only; coloured filters lack support. |
| Motion | Reduced | ADHD, autism | ○ | Less distraction / sensory load. |
| Focus | Dim what is not read | ADHD | ○ | Design judgement. |
| Reading ruler | Bar | Dyslexia, ADHD | ● | Niklaus et al., CHI 2023: many readers benefit, no style suits everyone. Other styles stay one click away. |
| Read aloud | Controls shown (no autoplay) | Dyslexia | ● | Wood et al. 2018: small-to-moderate effect (d≈0.35); can hinder fluent readers. |
| Amount of text | Original with summary | ADHD | ○ | Additive only; the full text is never hidden by a preset. |
| Amount of text | Original | Gifted, autism | ○ | Destructive summaries lose precision. Not a preset (original is the default), shown as ★. |
| Contents bar | On | ADHD, autism, gifted | ○ | Predictability and orientation. |
| Term definitions | On | Autism | ○ | Opt-in gloss. |
| Literal reading | On | Autism | ○ | Opt-in gloss; metaphor difficulty is not universal. |
| Numbers in words | On | Dyscalculia | ○ | Design judgement. Can add load with dyslexia: not preset there. |
| Clear dates and long figures | On | Dyscalculia | ○ | Design judgement. |
| Percentages as frequencies | On | Dyscalculia | ● | Natural frequencies and grouped icon arrays: general-population studies, not measured in dyscalculia. |

## Merge rules

1. Aids from all ticked profiles are added together.
2. On a conflicting value for the same setting, the milder value wins (`RANK` in `panel.js`; today no two presets conflict).
3. Text size, panel language and voice speed are never changed by a preset.
4. Any manual change under Advanced marks the profile as "customised".
5. "Undo" restores the state before the last Apply. "Reset" returns the page to the original.

## Not validated

No study tests these combinations, and no controlled trial of the panel itself exists. A validation plan with real readers (co-design, counterbalanced within-subject, performance vs preference, 7–14 day field test) is proposed in `evidence.md` but has not been run.
