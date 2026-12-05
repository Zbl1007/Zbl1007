<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/pixel-workbench.webp" />
  <img src="assets/pixel-workbench-animated.webp" width="100%" alt="Zbl1007’s pixel-art workbench, with a developer at a computer and a glowing chiplet overhead." />
</picture>

## Hi, I’m Zbl1007 👋

I build WeChat Mini Programs and web products, and I simulate how chiplet systems distribute power and dissipate heat. I work mostly in TypeScript for interfaces and Python for backends and simulation tools.

- **Product development** · I built Dingdang for teachers who track lessons and reconcile pay, and Creapiece for customers who want to design and order a bracelet.
- **Applied AI** · I build agents that query real business records, retain user preferences across sessions, and ask for confirmation before saving changes.
- **Engineering simulation** · I use CUDA for frequency sweeps on chiplet power delivery networks, and 3D-ICE and COMSOL to validate thermal models.

[Featured projects](#featured-projects) · [Open-source projects](#open-source-projects) · [Skills and tools](#skills-and-tools) · [Open-source contributions](#open-source-contributions) · [Repositories](https://github.com/Zbl1007?tab=repositories)

## Featured projects

### Dingdang · Lesson tracking and teacher earnings

<img src="assets/dingdang.webp" width="100%" alt="Dingdang project illustration featuring a school bell, a lesson calendar, and notebooks." />

Dingdang is a WeChat Mini Program for teachers who work across schools or tutoring centers. It brings scheduling, lesson records, student lesson balances, and payment reconciliation into one place.

- **Scheduling and lesson records** · Set up recurring lessons and WeChat reminders, or record past lessons across several dates in one batch.
- **Pay and lesson packages** · Configure rates by organization, grade, lesson type, and group size. Dingdang calculates earnings and updates each student’s remaining lessons as classes are completed.
- **Reconciliation and reporting** · Review hours and earnings by week, month, organization, or student. Track paid and outstanding amounts, and export detailed Excel reports.

**Dingdang Assistant** is a conversational agent for looking up schedules, lesson hours, and earnings. It turns photos into editable lesson drafts, writes feedback for parents using the teacher’s templates, and carries writing preferences between conversations.

The design draws on **Hermes Agent**. The assistant calls tools to retrieve actual records. For a batch import, the teacher reviews and confirms a preview before the backend saves the lessons and returns a receipt.

**Stack** · Native WeChat Mini Program, FastAPI, and a Vue 3 admin console.

### Custom bracelet design and commerce

<img src="assets/creapiece.webp" width="100%" alt="Creapiece project illustration featuring a bracelet made of jade, amber, and purple beads." />

Creapiece takes customers from a bead arrangement to a made-to-order bracelet. Customers can browse materials, arrange beads on a 2D canvas, check the fit against their wrist measurements, and save a design or add it to their cart.

- **Design and discovery** · Reorder beads, preview the full bracelet, save designs, and browse a curated gallery.
- **Pricing and checkout** · The server calculates prices from materials, dimensions, and quantities. Customers can review price changes before checking out. Each order stores the exact dimensions and bead sequence so the bracelet can be made as designed.
- **Store operations** · The admin console handles materials, products, inventory, production progress, shipping, and after-sales support.

**Stack** · Next.js and TypeScript for the web store and designer, a native WeChat Mini Program, FastAPI, and Vue 3 for the admin console.

### RichAI · Multi-model API gateway

A unified API for accessing multiple models, with billing documentation, payment integration, a service status page, and operations automation.

### Chiplet power delivery · PDN simulation and decoupling

Models AC impedance in chiplet power delivery networks. A CUDA solver runs frequency sweeps to compare how decoupling capacitor placement affects impedance.

## Open-source projects

### [Dise · Image and PDF workbench](https://github.com/Zbl1007/image-background-tools)

<a href="https://github.com/Zbl1007/image-background-tools"></a>

One workbench for portrait background removal, ID photo preparation, long-image stitching, 31 collage templates, and PDF-to-image conversion. The desktop version processes files locally. The WeChat Mini Program runs background removal and PDF conversion on the server, while stitching and collages run on the device.

[Desktop application](https://github.com/Zbl1007/image-background-tools/tree/master) · [WeChat Mini Program](https://github.com/Zbl1007/image-background-tools/tree/feat/wechat-miniprogram/wechat-miniprogram)

| Project                                                                   | What it does                                                                                                                                                  |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [WatchPatrol](https://github.com/Zbl1007/WatchPatrol)                      | Schedules plugin-based monitoring tasks from a web console and sends WeChat alerts when something changes.                                                    |
| [TAP25D ETM](https://github.com/Zbl1007/2027)                              | Organizes traceable inputs for electrical, thermal, and thermomechanical models of 2.5D chiplets, with baseline thermal cases validated in 3D-ICE and COMSOL. |
| [QQ and WeChat Word Clouds](https://github.com/Zbl1007/qqAndwx_Word-Cloud) | Generates word clouds from QQ contact notes and WeChat profile signatures using Python.                                                                       |

## Skills and tools

**Languages and interfaces**

<p>
  <img src="assets/skills/python.svg" alt="Python" height="34" />
  <img src="assets/skills/typescript.svg" alt="TypeScript" height="34" />
  <img src="assets/skills/wechat.svg" alt="WeChat Mini Programs" height="34" />
  <img src="assets/skills/nextjs.svg" alt="Next.js" height="34" />
  <img src="assets/skills/vue.svg" alt="Vue 3" height="34" />
</p>

**Services and deployment**

<p>
  <img src="assets/skills/fastapi.svg" alt="FastAPI" height="34" />
  <img src="assets/skills/redis.svg" alt="Redis" height="34" />
  <img src="assets/skills/docker.svg" alt="Docker" height="34" />
  <img src="assets/skills/github-actions.svg" alt="GitHub Actions" height="34" />
</p>

**Engineering simulation**

<p>
  <img src="assets/skills/cuda.svg" alt="CUDA" height="34" />
  <img src="assets/skills/3d-ice.svg" alt="3D-ICE" height="34" />
  <img src="assets/skills/comsol.svg" alt="COMSOL" height="34" />
</p>

## GitHub activity

<details open>
  <summary><b>Public repositories and merged pull requests</b></summary>
  <p><img src="assets/github-stats.svg" width="100%" alt="Counts of original public repositories, merged upstream pull requests, and upstream projects contributed to." /></p>
</details>

<details>
  <summary><b>Primary languages in original public repositories</b></summary>
  <p><img src="assets/github-languages.svg" width="100%" alt="Number of original public repositories by primary language." /></p>
</details>

### 🐍 Watch a snake eat my contributions

<picture>
  <source media="(prefers-color-scheme: dark) and (prefers-reduced-motion: reduce)" srcset="assets/contributions-dark.png" />
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/contributions-light.png" />
  <source media="(prefers-color-scheme: dark)" srcset="assets/snake-dark.svg" />
  <img src="assets/snake.svg" width="100%" alt="An animated snake eats the squares in my public GitHub contribution calendar." />
</picture>

[Live contribution calendar](https://github.com/Zbl1007?tab=overview) · [Platane/snk](https://github.com/Platane/snk)

## Open-source contributions

<p>
  <a href="https://github.com/NianJiuZst/openmeta-cli"><img src="assets/repos/openmeta-cli.svg" width="370" alt="openmeta-cli contribution card" /></a>
  <a href="https://github.com/headroomlabs-ai/headroom"><img src="assets/repos/headroom.svg" width="370" alt="headroom contribution card" /></a>
  <a href="https://github.com/Wei-Shaw/sub2api"><img src="assets/repos/sub2api.svg" width="370" alt="sub2api contribution card" /></a>
  <a href="https://github.com/medusajs/medusa"><img src="assets/repos/medusa.svg" width="370" alt="Medusa contribution card" /></a>
  <a href="https://github.com/BeikeShop/beikeshop"><img src="assets/repos/beikeshop.svg" width="370" alt="BeikeShop contribution card" /></a>
  <a href="https://github.com/mohitkumhar/450-dsa"><img src="assets/repos/450-dsa.svg" width="370" alt="450-dsa contribution card" /></a>
</p>

| Upstream project                                          | Merged contribution                                                                                                                                                                                               |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [openmeta-cli](https://github.com/NianJiuZst/openmeta-cli) | Added options to select a target repository and configure LLM parameters. [#38](https://github.com/NianJiuZst/openmeta-cli/pull/38)                                                                                |
| [headroom](https://github.com/headroomlabs-ai/headroom)    | Deferred loading the dynamic detector’s machine-learning dependencies. [#597](https://github.com/headroomlabs-ai/headroom/pull/597)                                                                               |
| [sub2api](https://github.com/Wei-Shaw/sub2api)             | Handled reasoning-only DeepSeek responses and fixed usage reporting after scheduled weekly resets. [#3026](https://github.com/Wei-Shaw/sub2api/pull/3026) · [#3018](https://github.com/Wei-Shaw/sub2api/pull/3018) |
| [Medusa](https://github.com/medusajs/medusa)               | Added the missing response type for the product category creation endpoint. [#15588](https://github.com/medusajs/medusa/pull/15588)                                                                                |
| [BeikeShop](https://github.com/beikeshop/beikeshop)        | Added PayPal NVP/SOAP API support. [#130](https://github.com/beikeshop/beikeshop/pull/130)                                                                                                                         |
| [450-dsa](https://github.com/mohitkumhar/450-dsa)          | Updated the profile’s difficulty chart to use synced LeetCode problem counts. [#721](https://github.com/mohitkumhar/450-dsa/pull/721)                                                                             |

[All merged pull requests](https://github.com/search?q=is%3Apr+is%3Amerged+author%3AZbl1007+is%3Apublic+-user%3AZbl1007&type=pullrequests)
