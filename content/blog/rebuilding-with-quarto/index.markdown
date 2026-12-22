---
title: "A fun experiment: Rebuilding my website with AI"
excerpt: "Notes on using AI to migrate my website to Quarto!"
date: 2026-12-22
author: "Qiyao Pan"
draft: false
layout: single
---

At the end of my previous post [building a website with R](/blog/building-website/), I mentioned that I liked Quarto quite a bit, but couldn't find a theme that I was entirely satisfied with. So I ended up building my website with the blogdown package and Hugo Apéro. A year later, I'm back to experimenting with Quarto again!

This time I was curious about something else. Since I already have a website that I like, how much work would it take to make a Quarto version of it with the help of AI?

Well, if you're reading this post on my website, you're still looking at the Hugo version. I now have a Quarto version sitting right next to it on my computer. I can take my time deciding which one I like better.

## What did I ask AI to do?

I started with a fairly simple request. I asked Codex to make a copy of my website in a separate folder, keep the same style and photo, and show me a local preview. Once I could see the two websites side by side, I had a lot more to say about what I wanted to change.

Take my [Projects page](/project/), for example. I wanted to try a list of projects with a short description next to each image. Codex rearranged the page and, along the way, rewrote some of my descriptions. It turns out that I'm quite particular about those one-sentence descriptions! I ended up copying one of my own sentences back into the chat and asking Codex to keep the rest of them as they were.

If I were to start over, I'd probably try one page first. Here's a prompt you can borrow.

> Read the source of my existing website. Rebuild the Projects page and the project in content/project/cultural/ in a separate Quarto folder. Keep my titles, descriptions, images and URLs exactly as they are. Use the description from the project file to generate the list. Show me a local preview and tell me which links you couldn't reproduce. Leave the original site and its deployment settings alone.

## How did I move one project?

If you click on [Cultural Accessibility](/project/cultural/), you'll see the abstract of an article I co-published with a friend this year and a map of cultural organizations in New York City. If you go back to the [Projects page](/project/), the whole paper comes down to one line.

*Spatial dimensions of cultural organizations in New York City neighborhoods*

I was curious about where that line actually came from. In my Hugo Apéro folder, it's in `content/project/cultural/index.md`, under `excerpt`. In my Quarto folder, it's in `project/cultural/index.qmd`, under `description`. I could keep the sentence exactly as it was. I could even keep the same URL, `/project/cultural/`!

![Keep the cultural project URL, move the excerpt into the Quarto description, and check the original map in the preview.](cultural-workflow.svg)

There was one other thing I wanted to keep. I already had a map, `locations.png`, sitting in the same folder as the abstract. In Hugo I used a `figure` shortcode to display it. In Quarto I could use the same image and write the caption in Markdown. The little museum you see in the Quarto listing is a separate file, `cover.svg`.

## How can I try this in RStudio?

I pulled out just this one project and made a [small Quarto website you can download](cultural-example.zip). I left out the abstract and my custom theme so you can see what each file does. The example uses Quarto's built-in [listing](https://quarto.org/docs/websites/website-listings.html). On my own site, I also use a template to customize how the list looks.

Unzip the folder and open it in RStudio. Here's what's inside.

```text
quarto-example/
├── _quarto.yml
├── index.qmd
└── project/
    ├── index.qmd
    └── cultural/
        ├── index.qmd
        ├── cover.svg
        └── locations.png
```

**1. Start with the project.** Here's the shortened version of `project/cultural/index.qmd`. If you're following along with your own project, you can put your abstract just above the map.

````markdown
---
title: Cultural Accessibility
date: '2026-04-28'
description: Spatial dimensions of cultural organizations in New York City neighborhoods
categories: [urban, immigration]
tags: [spatial]
image: cover.svg
---

![Locations of cultural organizations in New York City](locations.png){fig-alt="Locations of cultural organizations in New York City"}
````

**2. Make a list of projects.** This is the part I like best. Open `project/index.qmd`, one folder up. You won't find the words “Cultural Accessibility” anywhere in it.

```yaml
---
title: Projects
listing:
  contents: "*/index.qmd"
  sort: "date desc"
  fields: [title, description, image, categories]
---
```

The asterisk in `*/index.qmd` tells Quarto to look inside each project folder. So when I add another project, all I need to do is give it a folder and an `index.qmd` of its own. I can sort the projects by date without displaying the dates on the list.

**3. Take a look at the website.** The `_quarto.yml` file adds Projects to the menu. The top-level `index.qmd` is a simple homepage. With [Quarto installed](https://quarto.org/docs/get-started/), open the **Terminal** tab in RStudio and run this command from the `quarto-example` folder.

```bash
quarto preview
```

Click *Projects* and then *Cultural Accessibility*. Do you see the museum on the first page and the map on the second one?

Here's a little experiment. Change just the `description` in `project/cultural/index.qmd`. Stop the preview with Control-C, run `quarto render` and open `_site/project/index.html`. Did the sentence change on the Projects page too?

If you're more comfortable working in R, you can also check the rendered files in the **R console**. From the same folder, try the following.

```r
projects <- file.path("_site", "project")
cultural <- file.path(projects, "cultural")

file.exists(
  file.path(projects, "index.html"),
  file.path(cultural, "index.html"),
  file.path(cultural, "locations.png")
)
```

You should get three `TRUE`s. This tells me that the pages and the map are there. I still have to click through the website to see if the right image shows up in the right place. That's one of the things I'd ask AI to check before moving on to the rest of the projects.

> Compare the original Cultural Accessibility page with the local Quarto preview. Show me the exact sentence used on each Projects page. Follow the link to /project/cultural/ and check the map and its caption. Tell me what changed before you edit anything else.


## Can I reuse the prompt?

I put together a [small Codex skill](rebuild-in-quarto.zip) for anyone who'd like to give this a try. A skill is a set of instructions you can reuse. This one asks Codex to match the old and new URLs, keep your wording, and check the local preview.

Unzip the file and read `SKILL.md`. To [use it in Codex](https://developers.openai.com/codex/skills/), place the whole `rebuild-in-quarto` folder inside `.agents/skills/` in your workspace. Open Codex there and try this prompt.

```text
Use $rebuild-in-quarto on my existing website.
Start with the Projects page and one project.
Keep the original files and wording intact.
Show me the local preview and any broken links.
```

You can also copy the instructions into a chat with an AI assistant that has access to your website files. Enjoy the experiment!

<link rel="stylesheet" href="examples.css">
<script src="copy-examples.js" defer></script>
