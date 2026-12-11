# Evidence notes (v0.3)

Status: **verified** = checked against the paper's abstract/primary source; **unverified** = reported in a secondary/AI-generated source, not checked. Treat everything as a basis for opt-in options, not as guarantees.

| Claim | Source | Status |
|---|---|---|
| Text-to-speech gives a small-to-moderate benefit to reading comprehension (overall d≈0.35, 95% CI .14–.56); effect depends on study design | Wood et al. 2018 meta-analysis | verified (overall); the 0.61 / 0.15 split by design was **not** confirmed |
| Rapid serial visual presentation improved comprehension ≈13% (relative to controls) in undergraduates with ADHD; neurotypical controls did worse | Moussaoui et al. 2025, J Int Neuropsychol Soc | verified (abstract) |
| Bionic Reading: no significant reading-time difference | Snell 2024, Acta Psychologica 247:104304 | verified (speed only) |
| Bionic font does not change eye movements | Beelders 2025, J Eye Mov Res | verified (abstract) |
| Reading rulers (bar, lightbox, shade, underline): many readers benefit, largest in dyslexia, no single preferred style (91 dyslexic + 86 non-dyslexic readers) | Niklaus et al., CHI 2023 | verified in outline; which style is fastest and comprehension effects **not** confirmed |
| Extra-large letter spacing helped dyslexic children; spacing letters without words slows reading | Zorzi 2012; Galliussi 2020 | cited, outline checked |
| "Dyslexia fonts" give no benefit (15 studies, N=688) | font meta-analysis 2026 | cited |
| Spacing values differ across guidance (WCAG 1.4.12: 0.12em letters, 0.16em words, line height 1.5; BDA/Dyslexia Scotland differ) | WCAG, BDA, Dyslexia Scotland | verified; no consensus value |
| AASPIRE percentages, McNamara/Kalyuga effects, comorbidity ranges, Galesic icon-array numbers, Perelmutter 2017, Kalandadze effect sizes | AI-generated research report | **unverified** |

Basic-profile presets and their basis: `profiles.md`.

## Design consequences

- Independent controls rather than one "ADHD mode" or "dyslexia mode".
- Letters and words spaced together; ligatures off when spacing is on.
- Read aloud is opt-in (can hinder fluent readers).
- Backgrounds are comfort only; coloured filters are not claimed to help.
- Summaries are additive (expertise-reversal / precision loss risks for gifted and autistic readers).
- Numbers: natural frequencies + grouped icon arrays come from general-population studies; not measured in dyscalculia.

## Gaps

No Catalan interface studies; no controlled interface trials in adult dyscalculia, twice-exceptional or ADHD+autism readers. A validation protocol with real readers (co-design, counterbalanced within-subject, performance vs preference, 7–14 day field test) is proposed but not run.
