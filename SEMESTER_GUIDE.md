# Prgyn (`prgyn.in`) — Complete Content & Maintenance Guide (v30)

Is master guide mein tumhari website par koi bhi naya semester, PYQ paper, Exam Mode subject, formula, ya update manually add karne ke poore step-by-step instructions hain.

---

## 1. Naya Semester (Sem 2 se 6) Manually Add Karna

`semester-picker.js` fully dynamic hai — naya semester add karne ke liye JavaScript edit karne ki zaroorat nahi hai.

1. **Nayi file folder mein rakho:**
   Apna naya HTML page (jaise `physicsnepsem2.html`) ya PDF (`pdfs/physics-sem2.pdf`) repository ke main folder mein save/upload kar do.
2. **HTML mein bas `data-sem2-url` jod do:**
   `Nep.html`, `notes.html`, `question.html`, ya `index.html` kholo aur us subject ke `<a>` tag mein `data-sem2-url="..."` add kar do:

```html
<!-- Pehle (sirf Sem 1 active tha) -->
<a href="physicsnepsem1.html"
   class="card-btn"
   data-sem-subject="B.Sc. Physics"
   data-sem-type="NEP PYQs"
   data-sem1-url="physicsnepsem1.html">View PYQs</a>

<!-- Baad mein (Sem 1 + Sem 2 dono active) -->
<a href="physicsnepsem1.html"
   class="card-btn"
   data-sem-subject="B.Sc. Physics"
   data-sem-type="NEP PYQs"
   data-sem1-url="physicsnepsem1.html"
   data-sem2-url="physicsnepsem2.html">View PYQs</a>
```

* Itna karte hi Semester Picker popup mein **SEM II** automatic `Coming Soon` se **OPEN → (Available Now)** ban jayega.
* Agar `.pdf` link doge (jaise `pdfs/physics-sem2.pdf`), toh download mode (`PDF Ready`) khud on ho jayega.
* Aage **Sem 3 se 6** ke liye bilkul isi tarah `data-sem3-url`, `data-sem4-url`, `data-sem5-url`, aur `data-sem6-url` add kar sakte ho.

---

## 2. Exam Mode Mein Naya Subject Live Karna & Extra Questions Badhana

### A. Naya Subject Exam Mode Mein Live Karna
1. `ayurveda-omr-mock.html` ki ek copy banao (jaise `physics-omr-mock.html`) aur uske andar `var QUESTIONS = [...]` array mein us subject ke MCQs bhar do.
2. `exam-mode.js` kholo aur upar `PRGYN_EXAMS` array mein us subject ka `url: null` badal kar apni nayi file ka naam likh do:

```javascript
{
  id: "physics",
  name: "Physics — Mechanics",
  shortTag: "SEM I • PHYMJ11",
  icon: "⚡",
  url: "physics-omr-mock.html", // pehle null tha
  pyqFallback: "physicsnepsem1.html",
  meta: "50 Extra OMR Qs • 60 Mins",
  desc: "Rotating frames, moment of inertia, elastic constants aur relativity ke extra exam questions."
},
```

* Save karte hi **🎯 Exam Mode** popup modal aur `exam-mode.html` page dono par woh subject automatically **LIVE NOW / START →** ho jayega.

### B. Ayurveda Exam Mode Mein Aur Extra Questions Badhana
* `ayurveda-omr-mock.html` kholo aur `<script>` ke andar `var QUESTIONS = [...]` ke aakhir mein naya question object paste kar do (`ans` mein `0` = A, `1` = B, `2` = C, `3` = D hota hai):

```javascript
{
  "id": 91,
  "unit": 4,
  "q": "Naya question yahan likho?",
  "opts": ["Option A", "Option B", "Option C", "Option D"],
  "ans": 0,
  "exp": "Short explanation yahan likho."
}
```

---

## 3. Existing PYQ Page Mein Naya Paper Tab Jodna

1. Jis subject ka naya paper aaya hai uski file kholo:
   * MCQ papers ke liye: `ayurvedapyqsem1.html`
   * Written solutions ke liye: `mathsnepsem1.html` (ya `physicsnepsem1.html`, `chemnepsem1.html`, `cs-nepsem1.html`)
2. Neeche `<script>` ke andar `const examData = { "midterm": [ ... ], "endterm": [ ... ] };` dhoondho.
3. Kisi bhi ek purane paper ka `{ ... }` object copy karo aur `"midterm"` ya `"endterm"` array mein **sabse upar** paste kar do.
4. Usme `id`, `tabTitle`, `tabSub`, `code`, `subtitleEn`/`subtitle`, `timeText`, `marksText`, aur `questions` update kar do. Naya paper automatic pehle tab par dikhne lagega.

---

## 4. Revision Mode Mein Naye Formulas ya Important Questions Jodna

1. `revision.js` kholo aur `REVISION_ITEMS` array ke andar ek naya block paste kar do:

```javascript
{
  id: "phy-u5-1",
  subject: "physics", // maths | physics | chemistry | cs | stats | ayurveda
  subjectName: "Physics",
  unit: "Unit 4",
  high: true, // true karne par High-Weightage filter mein dikhega
  type: "Formula + Concept",
  q: "Question ya topic ka title yahan",
  ans: "1-2 line ka crisp explanation",
  formula: "$$E^2 = p^2 c^2 + m_0^2 c^4$$",
  tip: "Exam night tip yahan likho.",
  link: "physicsnotessem1.html"
},
```

* Math formulas ko `$$ ... $$` (display) ya `$ ... $` (inline) mein likhna — KaTeX khud render kar dega.

---

## 5. Naye Page Ko Dark Mode, Search (`⌘K`), Bookmarks & SEO Se Jodna

### A. Naye HTML Page Ke `<head>` Mein Zaroori Scripts
Har naye HTML page ke `<head>` mein yeh 7 lines zaroor rakhna taaki Dark Mode, Animations, Global Search, Bookmarks, Semester Picker, aur Exam Mode automatically kaam karein:

```html
<link rel="stylesheet" href="theme.css">
<script src="theme-toggle.js"></script>
<script defer src="animations.js"></script>
<script defer src="global-search.js"></script>
<script defer src="bookmarks.js"></script>
<script defer src="semester-picker.js"></script>
<script defer src="exam-mode.js"></script>
```

### B. Global Search (`global-search.js`)
`SEARCH_INDEX` array mein naye page ka block add kar do taaki students `Ctrl+K` / `⌘K` se turant dhoondh sakein:

```javascript
{
  title: "Physics Sem II PYQs",
  sub: "BHU NEP Mid-Term & End-Term Solved Papers",
  url: "physicsnepsem2.html",
  cat: "pyqs", // pyqs | notes | sec | labs | portal
  tag: "NEP PYQ",
  icon: "⚡",
  keys: "physics sem 2 pyq bhu electromagnetism optics"
},
```

### C. Saved for Exam Bookmarks (`bookmarks.js`)
Bookmark drawer mein naam clean rakhne ke liye `PAGE_META_MAP` mein ek line jod do:

```javascript
"physicsnepsem2.html": { title: "Physics Sem II PYQs", tag: "NEP PYQ" },
```

### D. SEO Sitemap (`sitemap.xml`)
Google indexing ke liye `sitemap.xml` mein naye page ka `<url>` block jod do:

```xml
<url>
  <loc>https://www.prgyn.in/physicsnepsem2.html</loc>
  <priority>0.8</priority>
</url>
```

---

## 6. Live Website Par Update Push Karna (GitHub + Vercel)

### Single File Upload ya Edit Karna (Browser Se)
1. Apna GitHub repository open karo.
2. **Nayi file upload karne ke liye:** **Add file → Upload files** par click karke file drag-and-drop karo.
3. **Purani file edit karne ke liye:** File par click karo → top-right pencil icon (**Edit**) dabao → changes karo.
4. **Purani file delete karne ke liye:** File kholo → top-right `...` menu → **Delete file**.
5. Neeche **Commit changes** par click kar do.

### Multiple Files Ek Saath Replace Karna (Laptop / Desktop)
1. GitHub repository ke main page par keyboard se dot (`.`) press karo (`github.dev` editor khul jayega).
2. Left explorer mein purani files select karke delete karo aur nayi files drag-and-drop kar do.
3. Left sidebar mein **Source Control** icon par click karo → commit message likho → **Commit and Push** daba do.

> **Vercel Auto-Deploy:** GitHub par commit hote hi Vercel automatically 30–60 seconds mein `prgyn.in` ko live update kar dega.