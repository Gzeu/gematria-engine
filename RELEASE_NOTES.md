# Note de release — Gzeu/gematria-engine

Bump sugerat din mesajele de commit: **minor** (major = schimbări incompatibile, minor = funcționalități noi, patch = corecții).
Tag sugerat: verifică local cu `git tag --sort=-v:refname | head -5` și alege următoarea versiune; dacă e primul release, începe cu v1.0.0.

## ✨ Funcționalități noi
- complete frontend redesign — Obsidian Terminal v3
- redesign /compare — premium esoteric UI, radar/bars/dots viz, bento cards, url sharing, breakdown expand, match badge, sim gauge
- complete UI rebuild from scratch — dark cosmic theme, new layout, all components redesigned
- rich SVG graphics — bar chart, similarity gauge, dot matrix, animated decorations

## 🐛 Corecții
- transform CipherResult.breakdown Record→Entry[] before passing to CipherPanel
- NumerologyCard.module.css — align class names with component (.title, .text, .lbl, .val)
- NumerologyCard accepts string | Record<string,any> — resolves TS build error
- mobile responsive improvements for Compare page
- trigger redeploy — inline SVG graphics (radar, bars, dots, gauge, mesh)

## 📚 Documentație
- full README rewrite — UI features, components, API, structure, deploy

## 🔧 Altele
- force redeploy — sync Vercel with current main
- complete UI overhaul — ink & parchment design system
- complete frontend overhaul — globals, Home, Compare
- full site overhaul — dark ambient 2026 UI, glass morphism, modern typography everywhere
- Compare page — 2026 bento UI, glassmorphism, CSS-only charts, animated counters

