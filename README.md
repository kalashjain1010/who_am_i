<div align="center">

# 🎭 Who Am I?

**The quiz game that will absolutely destroy your friendships.**

50 rounds of cryptic, funny, and deeply unfair clues about famous personalities.
One host. Any number of players. Zero mercy.

<br/>

<a href="https://who-am-i-one-eta.vercel.app/" target="_blank">
  <img src="https://img.shields.io/badge/▶%20Play%20Now-6d28d9?style=for-the-badge&logoColor=white" alt="Play Now" />
</a>
&nbsp;
<a href="https://github.com/kalashjain1010/who_am_i" target="_blank">
  <img src="https://img.shields.io/badge/Source%20Code-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
</a>

<br/><br/>

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

</div>

---

## 🤔 Why This Exists

There's a YouTube show called **Nation Wants to Guess** by Gursimran Khamba (AIB) where comedians are blindfolded and given 5 cryptic clues to guess a famous person. The clues are clever, layered, and genuinely funny — things like:

> *"My favourite song is Wake Me Up When September Ends"* → **Osama Bin Laden**

> *"I am every lawyer's dream client"* → **Kunal Kamra**

> *"There is no guardian for my Galaxy"* → **Salman Khan**

We watched the show, loved the format, and thought — *why not build a version we can play with friends ourselves?* So we extracted all the rounds from the show's transcripts, wrote explanations for every clue, added 11 original bonus rounds, and wrapped it in a game you can open on any screen.

---

## 🎮 How to Play

Best played with **3–8 people**, one screen, and at least one person who thinks they're very smart.

1. **The host opens the game** and picks a round — nobody else sees the screen
2. **Reveal clues one at a time** — players shout their guesses after each one
3. The earlier someone guesses correctly, the more impressive it is
4. When ready, hit **🎭 Reveal** — a photo of the person drops with a big reveal
5. Every clue gets an **explanation** — great for the *"oh wait that's actually genius"* moment
6. Rounds you've played show a **green ✓** so you never repeat

**Two modes:**

- **🔍 Quiz Mode** — everyone guesses together from the clues.
- **🎭 Audience Mode** — one contestant looks away; the room sees the answer and photo first, then the host reads the clues aloud.

**Keyboard shortcuts** (handy when hosting from a laptop or projector):

| Key | Clue screen | Answer screen |
|---|---|---|
| `→` | Next clue | Next round |
| `R` | Reveal answer | — |
| `Esc` | Back to rounds | Back to rounds |

The game gets funnier the more opinionated your friend group is. Trust us.

### 🎯 Bonus game: Pick Me Behaviour

A second game mode from the same show: pick an episode, pick a category, and get a multiple-choice or open question — or a trap category that costs (or wins) you points for daring to click it. 13 episodes, every answer explained.

---

## 😂 A Sample Round

Here's what a clue set looks like — try guessing before you scroll:

> **Clue 1:** I have stopped trying
>
> **Clue 2:** I am very busy on Raksha Bandhan
>
> **Clue 3:** I wish my brothers would do something except divorce
>
> **Clue 4:** There is no guardian for my Galaxy

<details>
<summary>Answer</summary>

**Salman Khan** — hasn't married in 30 years, his sisters tie him rakhi every year, Arbaaz & Sohail have both divorced, and with no wife there's no guardian for his home, Galaxy Apartments

</details>

---

## ✨ Features

| | |
|---|---|
| 🎯 **50 Rounds** | 39 from the show + 11 original bonus rounds |
| 🔍 **Clue-by-clue reveal** | Host controls the pace, no accidental spoilers |
| 📸 **Live Wikipedia photo** | Auto-fetched for every answer |
| 💡 **Clue explanations** | Every hint broken down after the reveal |
| ✅ **Done tracking** | Completed rounds saved — green ✓ badge on played cards |
| 🎭 **Audience Mode** | Contestant looks away, the room sees the answer first |
| ⌨️ **Keyboard controls** | `→` / `R` / `Esc` for hands-free hosting |
| 🎯 **Pick Me Behaviour** | Second game: 13 episodes of category trivia and trap picks |
| 🎊 **Confetti** | Because every right answer deserves it (skipped if you prefer reduced motion) |
| 📱 **Responsive** | Works on phone, tablet, laptop, or a projected screen |

---

## 🛠️ Tech Stack

- **React 18 + Vite 6** — fast, no framework overhead, no runtime dependencies beyond React
- **Canvas API** — particle background + confetti animations built from scratch
- **Wikipedia REST API** — live answer photo on every reveal (falls back to initials if there's no image)
- **localStorage** — completed rounds persist across sessions
- **Vercel** — static hosting

---

## 🚀 Run Locally

Requires Node.js 18+.

```bash
git clone https://github.com/kalashjain1010/who_am_i.git
cd who_am_i
npm install
npm run dev       # http://localhost:5173
```

```bash
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

### Project structure

```
src/
  App.jsx               # landing page + hash routing (#whoami, #pickme)
  WhoAmIApp.jsx         # Who Am I? game state (rounds, mode, progress)
  data.js               # 50 rounds: clues, explanations, Wikipedia titles
  PickMeApp.jsx         # Pick Me Behaviour game
  pickmeData.js         # Pick Me episodes and categories
  useWikiPhoto.js       # Wikipedia photo lookup with fallback
docs/                   # original single-file prototype + round source notes
scripts/get_transcript.py  # helper used to pull episode transcripts from YouTube
```

---

<div align="center">

*Inspired by [Nation Wants to Guess](https://www.youtube.com/@GursimranKhamba) by Gursimran Khamba.*

Built with ☕ for game nights that go on too long.

</div>
