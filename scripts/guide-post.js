// Writes content/posts/resident-evil-05-guide.mdx from the plain text guide, so the two never differ.
//   node scripts/guide-post.js
const fs = require("fs")
const path = require("path")

const root = path.join(__dirname, "..")
const source = "static/guides/resident-evil-0.5-guide.txt"
const text = fs.readFileSync(path.join(root, source), "utf8").trimEnd()

const rule = "=".repeat(74)
const [cover, ...rest] = text.split(new RegExp(`^${rule}\n`, "m"))
const sections = []
for (let i = 0; i < rest.length; i += 2) {
  const [, heading, code] = rest[i].trim().match(/^(.*?)(?:\s+\[(\w+)\])?$/)
  sections.push({ heading, code, body: rest[i + 1].replace(/^\n+|\s+$/g, "") })
}

const title = (s) => s.charAt(0) + s.slice(1).toLowerCase()
const names = {
  STRY: "The story so far", WLK1: "Part 1. Off the mountain top", WLK2: "Part 2. Woods and logging camp",
  WLK3: "Part 3. Tower, generator and breakers", WLK4: "Part 4. Quarry, mine and summit",
  WLK5: "Part 5. Down into the valley", WLK6: "Part 6. The estate and the mansion",
}
const block = (body) => "```text\n" + body + "\n```"
const guide = sections.filter((s) => s.code)

const mdx = `---
title: "Resident Evil 0.5 guide: the old school walkthrough"
author: "Joe"
date: "2027-01-02"
slug: "/resident-evil-05-guide"
excerpt: "A full walkthrough for Resident Evil 0.5: Rebecca's Day, in plain text with ASCII maps, the way guides used to be."
featuredImage: ../images/thumbnails/resident-evil-05-guide.png
tags: ["resident evil", "modding", "games", "walkthrough"]
seoTitle: "Resident Evil 0.5: Rebecca's Day walkthrough, maps and item locations"
seoDescription: "Complete text walkthrough for the Resident Evil 0.5: Rebecca's Day mod: every key item, puzzle answer, safe code, breaker order, herb, clip, file and map."
published: true
videoId: ""
gistLink: ""
gitHubLink: "https://github.com/joe-lloyd/resident-evil-pc-decomp"
---

Before wikis and ten-minute videos with a sponsor in the middle, you got stuck and you printed out a text file. Somebody had typed the whole thing by hand and drawn the maps in slashes. Those people were heroes.

So [Resident Evil 0.5](/resident-evil-05) gets one too. It's all below, or you can take <a href="/guides/resident-evil-0.5-guide.txt" target="_blank" rel="noreferrer">the plain text file</a>, which is the real thing.

**It spoils every puzzle.** It doesn't spoil the last two big scenes.

${guide.map((s) => `- [${names[s.code] ?? title(s.heading)}](#${s.code.toLowerCase()})`).join("\n")}

${block(cover.trimEnd())}

${guide.map((s) => `<h2 id="${s.code.toLowerCase()}">${names[s.code] ?? title(s.heading)}</h2>\n\n${block(s.body)}`).join("\n\n")}
`
fs.writeFileSync(path.join(root, "content/posts/resident-evil-05-guide.mdx"), mdx)
