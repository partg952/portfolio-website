---
title: "Building this site"
description: "Notes on why I picked React and kept the design minimal."
pubDate: "2026-07-25"
tags: [react, web]
---

A quick note on how this site is put together.

## Why React

I wanted a stack I'm comfortable extending later, so I went with a plain Vite + React setup. Blog posts are just markdown files in the repo, loaded at build time, no CMS or backend needed.

## Design choices

- Beige color palette, easy on the eyes
- One readable font stack, no custom webfonts to load
- No animations or transitions — content should load and just be there
- A single content column with a max width, so paragraphs stay easy to read

That's really it. The goal was a site that gets out of the way of the writing and the work.
