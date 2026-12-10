# RRB PO & Clerk Mains: Computer Mock Tests (DBMS & Memory)

Two 40-question mock tests in the real IBPS RRB Mains computer pattern: 5 options, 20 marks, 15 minutes, and 0.125 marks cut for each wrong answer. The interface is in English; every option has a short explanation in Hinglish saying why it is right or wrong.

- **Set 1 · RRB Pattern Mock:** most questions come from topics that have appeared in past RRB papers (Schema, Keys, Cache, Metadata, Transactions). It has no Hashing questions.
- **Set 2 · All 10 Topics:** 4 questions each on Schema, Metadata, Primary Key, Foreign Key, Hierarchy in DB, Caching, Buffering, ACID, Indexing and Hashing. The 4 Hashing questions are marked as bonus because Hashing has not appeared in past RRB papers.

**Live link (after GitHub Pages is on):** https://wonderer123.github.io/computer-quizes/

## What the quiz taker gets

- No login. They type a name and pick **Exam mode** (15-minute timer, answers shown at the end) or **Practice mode** (no timer, explanation right after each answer).
- An exam-style question palette (answered / not answered / marked for review), and keyboard shortcuts (1–5 or A–E, arrow keys, M).
- A result page with score, accuracy, marks lost to negative marking, a topic-by-topic table, time per question, and a review of every question that can be filtered to show only wrong or skipped ones.
- Options are shuffled on every attempt, so a retake can't be passed by remembering answer letters.
- Their attempts are saved in their own browser, so they can reopen any past analysis. A half-done test survives a page refresh.
- A **WhatsApp** button sends you their score summary.

## Results in Google Sheet (optional, about 5 minutes, free)

GitHub Pages can only serve files; it can't store anything a visitor sends. To collect every attempt in one place without anyone logging in, send results to a Google Sheet that you own:

1. Go to [sheets.new](https://sheets.new) and create a sheet, for example "RRB Quiz Results".
2. In the sheet, open **Extensions → Apps Script**. Delete what is there, paste the whole of [apps-script/Code.gs](apps-script/Code.gs), and click **Save**.
3. Click **Deploy → New deployment**. Under **Select type** (gear icon), pick **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**, allow the permissions Google asks for (it's your own script), and copy the **Web app URL** (it ends in `/exec`).
5. Paste that URL into [config.js](config.js) as `sheetUrl: "https://script.google.com/macros/s/.../exec"`, then commit and push.

After that, every submitted test adds:

- one row to the **Attempts** tab (name, set, mode, score, correct, wrong, skipped, accuracy, time, topic summary)
- 40 rows to the **Answers** tab (each question, what they chose, the right answer, and seconds spent). Use **Insert → Pivot table** on this tab to see the weakest topic or the most-missed question.

Notes:
- Anyone who finds the `/exec` URL could send fake rows. That is fine for a friends' quiz; just don't put anything private in the sheet.
- If you edit `Code.gs` later, use **Deploy → Manage deployments → Edit → New version**, so the URL stays the same.
- If the quiz taker is offline when they submit, the page keeps the result and sends it the next time they open the quiz.

## Turning on GitHub Pages

Repository **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**. The site is live at the link above within a minute or two.

## Editing questions

Questions live in [data/set1.js](data/set1.js) and [data/set2.js](data/set2.js). Each one looks like this:

```js
{ id: "s1q01", topic: "Schema", lvl: "Clerk", src: "RRB PYQ (Guidely Q84)",
  q: "Question text",
  o: [
    ["Option text", "Hinglish reason why this option is right or wrong"],
    // ... 5 options in total
  ],
  a: 2,            // position of the correct option, counting from 0
  tip: "Optional memory trick" }
```

`"None of these"` and `"All of these"` always stay as the last option. Add `fixed: true` to keep the options in the order written, for example for number answers. Add `bonus: true` to show the "not in RRB PYQ" tag.

No build step: open `index.html` in a browser to test changes locally.
