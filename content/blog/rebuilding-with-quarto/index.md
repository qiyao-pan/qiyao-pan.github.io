---
title: "Rebuilding my website with AI"
author: "Qiyao Pan"
date: "2026-12-22"
output: pdf_document
draft: false
layout: single
excerpt: Notes on moving my website from Hugo Apéro to Quarto with the help of AI
---

At the end of my previous post on [building a website with R](/blog/building-website/), I mentioned how much I liked Quarto's flexibility (but eventually went with Hugo Apéro). A year later, I'm back to experimenting with Quarto!

How much work would it take to rebuild my website in Quarto with the help of AI? Well, tt's way faster than when I first built the website. You're still looking at the Hugo version, but I have a Quarto version sitting right next to it on my computer.

## Where did the content folder go?

Here's how I organized the files in each version. I've left a few out to keep things simple.

<link rel="stylesheet" href="examples.css">
<figure class="folder-pair" aria-label="Selected files in the two versions of my website">
<div>
<strong>Hugo Apéro</strong>
<pre>my-apero/
├── config.toml
└── <b>content/</b>
    ├── _index.md
    ├── about/
    ├── blog/
    │   ├── _index.md
    │   └── building-website/
    │       └── <b>index.md</b>
    ├── project/
    └── teaching/</pre>
</div>
<div>
<strong>Quarto</strong>
<pre>Quarto/
├── _quarto.yml
├── index.qmd
├── about/
├── blog/
│   ├── index.qmd
│   ├── _metadata.yml
│   └── building-website/
│       └── <b>index.qmd</b>
├── project/
└── teaching/</pre>
</div>
</figure>

In my Quarto version, I moved `about/`, `blog/`, `project/` and `teaching/` out of `content/` and up one level. My homepage went from `content/_index.md` to `index.qmd`. I also moved the menu from `config.toml` to `_quarto.yml`. Here's a shorter version with just two tabs.

`_quarto.yml`

```yaml
project:
  type: website

website:
  navbar:
    right:
      - text: About
        href: about/index.qmd
      - text: Blog
        href: blog/index.qmd
```

## What did I ask AI to do?

I asked Codex to make a copy of my website in a separate folder and keep the same style and photo. Somewhere along the way, it also rewrote a few of my project descriptions, so I asked it to keep my original wording. Here's a version of the prompt you can borrow.

> Look through my Hugo Apéro website and show me where the files will go in Quarto. Then rebuild the entire site in a separate Quarto folder. Keep my original wording, including the short descriptions. Preserve my images, links, page URLs and styling. Generate the lists from the individual files. Show me a local preview and flag anything that didn't transfer. Leave the original website and its deployment settings alone.

## Can I try this in RStudio?

I put together [two small example folders you can download](site-folders.zip). The Hugo Apéro folder is there for comparison (I left out the theme). The Quarto folder is ready to run.

Once you've [installed Quarto](https://quarto.org/docs/get-started/), unzip the file and open the **Terminal** tab in RStudio. Start in the `site-folders` folder and run these commands.

```bash
cd Quarto
quarto render
quarto preview
```

## Can I reuse the prompts?

I put the steps together in a [Hugo Apéro to Quarto skill for Codex](rebuild-in-quarto.zip). Unzip it and place the `hugo-apero-to-quarto` folder inside `.agents/skills/` in your workspace. You can read the instructions in `SKILL.md` or use the skill in Codex with this prompt.

> Use `$hugo-apero-to-quarto` to migrate my Hugo Apéro website to a separate Quarto folder. Show me the two folder structures, preview the new site and check my old links. Keep the original site intact and don't publish anything.

<script src="copy-examples.js" defer></script>
