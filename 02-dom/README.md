# Module 2: The DOM and the browser

Time: 3 weeks. Outcome: you can build an interactive web page with plain HTML, CSS, and JavaScript: read and change the page from code, respond to clicks, keys, and form input, fetch data and show it, and make the result usable with a keyboard and a screen reader. There is no framework and no build tool. React (Module 6) makes much more sense once you have done by hand the work it does for you.

Prerequisites: Module 1 complete. Google Chrome installed. You can run `node --version` and see v24.

## How to work through this module

- Everything in this module runs in the browser. Your editor is VS Code, and Chrome DevTools (`Cmd+Option+I`) stays open the whole time.
- Lessons have short examples. Type them into the scratch page described in 1.1 and watch what happens in the browser. Do not paste.
- Do Exercises 1 to 3 at the end of Week 2, and Exercises 4 to 7 plus the checkpoint project at the end of Week 3. Each exercise names the lessons it needs. Solutions are collapsed under each exercise. Open them only after you have a working version or have been stuck for more than thirty minutes.
- In this module there is no `node:assert`. You check your work by using the page: with the mouse, with the keyboard only, and with DevTools open. Every "Done when" line says what to try.
- Commit after each exercise: `Module 2: exercise 3, modal with focus trap`.
- Keep `notes/errors.md` open. Every error that costs you more than ten minutes goes in it.

## Contents

**Week 1: The document**
- [1.1 Serving a page](#11-serving-a-page)
- [1.2 HTML](#12-html)
- [1.3 Enough CSS](#13-enough-css)
- [1.4 The DOM](#14-the-dom)
- [1.5 Selecting elements](#15-selecting-elements)
- [1.6 Reading and writing elements](#16-reading-and-writing-elements)
- [1.7 Attributes versus properties](#17-attributes-versus-properties)
- [1.8 Creating and removing elements](#18-creating-and-removing-elements)
- [1.9 Scripts](#19-scripts)

**Week 2: Events and forms**
- [2.1 Events](#21-events)
- [2.2 Bubbling and event delegation](#22-bubbling-and-event-delegation)
- [2.3 preventDefault and stopPropagation](#23-preventdefault-and-stoppropagation)
- [2.4 The keyboard and focus](#24-the-keyboard-and-focus)
- [2.5 Forms](#25-forms)
- [2.6 localStorage and sessionStorage](#26-localstorage-and-sessionstorage)

**Week 3: Data, rendering, and performance**
- [3.1 fetch in the browser, and CORS](#31-fetch-in-the-browser-and-cors)
- [3.2 State and render](#32-state-and-render)
- [3.3 Layout, reflow, and batching](#33-layout-reflow-and-batching)
- [3.4 Observers](#34-observers)
- [3.5 requestAnimationFrame](#35-requestanimationframe)
- [3.6 Accessibility](#36-accessibility)

**Debugging**
- [Debugging skills](#debugging-skills)

**Exercises**
- [Exercise 1: To-do list](#exercise-1-to-do-list)
- [Exercise 2: Tabs component](#exercise-2-tabs-component)
- [Exercise 3: Modal with focus trap](#exercise-3-modal-with-focus-trap)
- [Exercise 4: Live search with debounce and cancellation](#exercise-4-live-search-with-debounce-and-cancellation)
- [Exercise 5: Form validation](#exercise-5-form-validation)
- [Exercise 6: Infinite scroll](#exercise-6-infinite-scroll)
- [Exercise 7: Reflow experiment](#exercise-7-reflow-experiment)
- [Checkpoint project: Headlines dashboard](#checkpoint-project-headlines-dashboard)

[Glossary](#glossary) · [Self-check](#self-check) · [Resources](#resources)

---

# Week 1: The document

## 1.1 Serving a page

A web page is an HTML file that the browser downloads and displays. HTML (HyperText Markup Language) describes what is on the page: headings, paragraphs, buttons, forms. CSS (Cascading Style Sheets) describes how it looks. JavaScript makes it respond to the person using it.

### Why you need a local server

You could open an HTML file by double-clicking it. The address bar would then start with `file://`. That works for plain HTML, but this module uses JavaScript modules (`import` and `export`, the same as Module 1), and Chrome refuses to load modules from `file://` addresses. You would see this in the Console:

```
Access to script at 'file:///Users/you/training/02-dom/01-todo/TodoList.js' from origin 'null'
has been blocked by CORS policy: Cross origin requests are only supported for protocol schemes:
chrome, chrome-experimental-site-token-provider, chrome-extension, chrome-untrusted, data, http,
https, isolated-app.
```

The fix is to serve the files over `http://` from a small web server on your own machine. A **web server** is a program that waits for requests from a browser and replies with files. The `serve` package does exactly this and nothing else. From the `training` folder:

```sh
npx serve 02-dom
```

`npx` downloads the package the first time (it asks `Ok to proceed?`; answer `y`) and runs it. The output includes `Local: http://localhost:3000`. **localhost** is the name your computer uses for itself, and `3000` is the **port**, a number that identifies which program on the computer should receive the request. Open that address in Chrome. Leave the server running in its own terminal tab while you work; press `Ctrl+C` to stop it.

`serve` lists the folders it finds. Clicking a folder shows that folder's `index.html`, because `index.html` is the file name web servers look for when an address ends in a folder name. That is why every page in this module is called `index.html` even though JavaScript files use PascalCase.

### Seeing your changes

Save the file in VS Code, then reload the page in Chrome (`Cmd+R`). In DevTools, open the Network panel and tick **Disable cache**. This stops Chrome from reusing an older copy of a file it downloaded before. It only applies while DevTools is open, which for this module is always.

### Folder layout for this module

```
02-dom/
  shared/            # code and styles used by more than one exercise
    Base.css
    FetchJson.js
    Focus.js
    HackerNews.js
    Storage.js
  scratch/
    index.html       # your page for typing lesson examples
    Scratch.js
  01-todo/
    index.html
    TodoList.js
  02-tabs/
  ...
  08-dashboard/
```

Each exercise is a folder with its own `index.html` and JavaScript file. Code that two exercises need goes in `shared/` once, and both import it. You will write the shared files during the lessons.

### The scratch page

Create `02-dom/scratch/index.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Scratch</title>
  <link rel="stylesheet" href="../shared/Base.css">
  <script type="module" src="Scratch.js"></script>
</head>
<body>
  <main>
    <h1>Scratch</h1>
    <p id="intro" class="lead">Hello from the page.</p>
  </main>
</body>
</html>
```

And `02-dom/scratch/Scratch.js`:

```js
console.log('Scratch.js loaded');
```

Visit `http://localhost:3000/scratch/` and check that the Console shows `Scratch.js loaded`. (The stylesheet does not exist yet; you will create it in 1.3. Until then the Network panel shows a 404 for it, which is harmless.) Replace the contents of `Scratch.js` with each lesson's examples as you go. Many examples also work typed straight into the Console, which is quicker for one-line experiments.

Line by line, the page says:

- `<!doctype html>`: use the current HTML standard. Without it, browsers fall back to an old compatibility mode with different layout rules.
- `<html lang="en">`: the root of the page. `lang` tells screen readers which language to pronounce.
- `<head>`: information about the page that is not itself displayed.
- `<meta charset="utf-8">`: the text encoding. Without it, characters such as `é` or `—` can display as garbage.
- `<meta name="viewport" ...>`: on phones, use the real screen width instead of pretending to be a desktop screen and shrinking everything.
- `<title>`: the text in the browser tab, and the first thing a screen reader says when the page loads.
- `<link rel="stylesheet">`: load a CSS file.
- `<script type="module" src="...">`: load a JavaScript module. Lesson 1.9 covers why it can go in the `<head>`.
- `<body>`: everything that is displayed.

## 1.2 HTML

HTML is made of **elements**. An element is usually written as an opening **tag**, some content, and a closing tag:

```html
<p class="lead">Hello from the page.</p>
```

Here `p` is the element's name (a paragraph), `class="lead"` is an **attribute** (a name and value that configures the element), and `Hello from the page.` is its content. A few elements have no content and no closing tag, such as `<input>`, `<img>`, and `<meta>`.

Elements nest inside each other, and that nesting is the structure of the page:

```html
<article>
  <h2>Council approves budget</h2>
  <p>The vote was <strong>7 to 2</strong>.</p>
</article>
```

### Semantic elements

A **semantic** element is one whose name says what its content is, not just how it looks. The browser, search engines, and assistive technology use that meaning. **Assistive technology** is software or hardware that helps disabled people use a computer. The most common example in this module is a **screen reader**, which reads the page aloud for people who cannot see it and lets them move around it with the keyboard.

| Element | Means | Why it matters |
|---|---|---|
| `header` | Introductory content for the page or a section | Screen readers can jump to it |
| `nav` | A group of navigation links | Screen readers list navigation regions |
| `main` | The main content; one per page | "Skip to main content" works with it |
| `article` | A self-contained item, such as a story | Can be read on its own |
| `section` | A themed group of content, usually with a heading | Shows up as a region when it has a label |
| `h1` to `h6` | Headings, by level | Screen reader users move through a page by heading more than any other way |
| `button` | Something that does an action when pressed | Focusable, works with Enter and Space, announced as "button" |
| `a href` | A link to another address | Focusable, opens with Enter, announced as "link" |
| `form`, `label`, `input` | A form and its fields | Labels are read when the field is focused; Enter submits |
| `ul`, `ol`, `li` | Unordered and ordered lists | Announced with the item count: "list, 5 items" |

The common mistake is building everything from `div` and `span`, which have no meaning. Compare:

```html
<div class="button" onclick="save()">Save</div>
<button type="button">Save</button>
```

Both look the same once styled. The `div` cannot be reached with the Tab key, does nothing when Enter or Space is pressed, and a screen reader announces it as plain text, so a keyboard user or blind user cannot save. The `button` does all of that with no extra code. Use `div` only when no semantic element fits, typically for grouping things purely for layout.

A few rules for this course:

- Every page has exactly one `h1`, and heading levels do not skip (no `h2` followed directly by `h4`). Screen reader users rely on the outline.
- Buttons inside a form submit the form by default. Write `type="button"` on every button that is not meant to submit, and `type="submit"` on the one that is. Saying it explicitly avoids accidental submits.
- Use `a href` to go somewhere and `button` to do something.

## 1.3 Enough CSS

This is not a CSS course, but you need enough to lay out each exercise.

A CSS **rule** is a **selector** (which elements) followed by **declarations** (what to change) in braces:

```css
.lead {
  font-size: 1.25rem;
  color: #333;
}
```

### Selectors

| Selector | Matches |
|---|---|
| `p` | Every `p` element |
| `.lead` | Every element with `lead` in its `class` attribute |
| `#intro` | The element with `id="intro"` (IDs must be unique on the page) |
| `[aria-pressed="true"]` | Elements with that attribute and value |
| `article p` | `p` elements anywhere inside an `article` |
| `button:hover` | A button the mouse is over |
| `:focus-visible` | The element with keyboard focus (see 2.4) |

When two rules set the same property on the same element, the more specific selector wins (an ID beats a class beats an element name), and between equally specific rules the later one wins. That ordering is the "cascading" in the name.

### Units

`px` is a fixed size. `rem` is a multiple of the root font size (usually 16px), so `1.5rem` is 24px by default, and it grows if the user sets a bigger default font. Prefer `rem` for sizes and spacing so the page respects that setting. `em` is a multiple of the current element's font size. `%` is relative to the parent. `vw` is a percentage of the window width.

### The box model

Every element is a rectangular box made of four layers, from the inside out: the **content**, **padding** (space inside the border), the **border**, and **margin** (space outside the border, between this box and its neighbors).

By default, `width` sets the width of the content only, so a box with `width: 200px; padding: 20px; border: 1px solid` is actually 242 pixels wide. That surprises everyone. The rule `box-sizing: border-box` makes `width` include padding and border, which is what you expect. Every page in this course sets it for all elements.

### Flexbox and grid

**Flexbox** lays out children in one row or one column:

```css
.toolbar {
  display: flex;          /* children sit in a row */
  gap: 0.5rem;            /* space between children */
  align-items: center;    /* center them vertically within the row */
  flex-wrap: wrap;        /* wrap onto a new line if there is not enough room */
}
```

Use `flex-direction: column` for a column. `justify-content` spaces children along the row (`space-between`, `center`, `flex-end`).

**Grid** lays out children in rows and columns at once:

```css
.layout {
  display: grid;
  grid-template-columns: 2fr 1fr;   /* two columns; the first is twice as wide */
  gap: 1.5rem;
}
```

`fr` means "a fraction of the free space." Use flexbox for a row of controls and grid for page layout.

### Classes are for styling; `data-*` is for JavaScript

Style elements with classes. When JavaScript needs to find an element, give it a separate `data-js` attribute (explained in 1.5) and select on that. Then someone renaming a class to change the look cannot break your code without knowing it.

### The shared stylesheet

Create `02-dom/shared/Base.css`. Every page in this module links to it.

```css
/* Shared styles for every Module 2 page. */

/* Make width and height include padding and border (see lesson 1.3). */
*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 1rem;
  font-family: system-ui, sans-serif;
  line-height: 1.5;
  max-width: 60rem;
}

/* A visible outline whenever an element has keyboard focus. Never remove this. */
:focus-visible {
  outline: 3px solid #1a73e8;
  outline-offset: 2px;
}

/* Hidden on screen but still read by screen readers. */
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.error {
  color: #b00020;
}
```

The `.visually-hidden` class hides text from sight while leaving it in the page for screen readers. You will use it where a control's purpose is obvious visually but needs words for someone who cannot see it.

## 1.4 The DOM

When the browser downloads HTML, it does not keep it as text. It builds a tree of objects, one for each element and each run of text, and that tree is the **DOM** (Document Object Model). JavaScript reads and changes the DOM, never the HTML file. When the DOM changes, the browser updates what is on screen.

This HTML:

```html
<main>
  <h1>Scratch</h1>
  <p id="intro">Hello from the page.</p>
</main>
```

becomes this tree:

```
main
├── h1
│   └── "Scratch"            (a text node)
└── p  id="intro"
    └── "Hello from the page."
```

Each object in the tree is a **node**. Elements are **element nodes**; the text inside them is held in **text nodes**. (The whitespace between tags also becomes text nodes, which is why you will usually use methods that skip them, as in 1.5.) The terms for relationships come from family trees: `main` is the **parent** of `h1` and `p`, they are its **children** and each other's **siblings**, and every node above a node is an **ancestor** of it.

Two global objects matter:

- `document` is the root of the tree. Every DOM operation starts from it.
- `window` is the browser tab. It holds the globals: `document`, `localStorage`, `setTimeout`, `fetch`, `console`. Writing `fetch(...)` is the same as `window.fetch(...)`.

The DOM is not the HTML file. The browser corrects mistakes as it builds the tree (an unclosed `<p>` is closed for you), and your JavaScript changes the tree after that. The Elements panel in DevTools shows the live DOM, not the original file. To see the original, right-click the page and choose "View Page Source".

Try it: in the Elements panel, click the `p`. Then in the Console, type `$0`. DevTools sets `$0` to whichever element is selected in the Elements panel, which is the fastest way to experiment with a real element.

## 1.5 Selecting elements

```js
const intro = document.querySelector('#intro');        // the first match, or null
const paragraphs = document.querySelectorAll('p');      // every match, as a NodeList
const sameIntro = document.getElementById('intro');     // by id; note: no '#'
```

`querySelector` and `querySelectorAll` take any CSS selector from 1.3. Learn these two and you rarely need anything else.

**No match gives `null`, not an error.** The error comes later, when you use the result:

```js
const missing = document.querySelector('#nope');   // null
missing.addEventListener('click', () => {});
// TypeError: Cannot read properties of null (reading 'addEventListener')
```

When you see that message, the selector did not match. Either it has a typo, or the script ran before that element existed (lesson 1.9).

**Search inside an element** by calling the same methods on it. This only looks at that element's descendants:

```js
const main = document.querySelector('main');
const heading = main.querySelector('h1');
```

**Walk up the tree** with `closest`, which checks the element itself and then each ancestor, and returns the first that matches the selector (or `null`). It becomes essential in lesson 2.2.

```js
const section = heading.closest('main');   // the main element
```

### NodeList

`querySelectorAll` returns a **NodeList**, an object that looks like an array. It has `length`, index access, `forEach`, and works with `for...of`. It does not have `map` or `filter`. Spread it into a real array when you need them:

```js
const texts = [...document.querySelectorAll('p')].map((p) => p.textContent);
```

The NodeList is **static**: a snapshot of what matched when you called it. Elements added afterward are not in it.

```js
const before = document.querySelectorAll('p');
document.querySelector('main').append(document.createElement('p'));
before.length;                                  // 1, the snapshot did not change
document.querySelectorAll('p').length;          // 2, a new search sees the new paragraph
```

(Older methods such as `getElementsByClassName` return a "live" collection that updates itself. That sounds convenient and causes bugs when you change elements while looping over them. This course does not use them.)

### Hooks for JavaScript

Select elements by an `id` or by a `data-js` attribute, not by a styling class:

```html
<ul class="story-list compact" data-js="story-list"></ul>
```

```js
const list = document.querySelector('[data-js="story-list"]');
```

A **`data-*` attribute** is any attribute whose name starts with `data-`. The browser ignores them, so they exist purely for your code. The reason for a separate hook: classes change whenever the design changes, and a person editing CSS has no way to know a class is also used by code. `data-js` says so in the HTML itself.

## 1.6 Reading and writing elements

### Text: `textContent`

```js
const intro = document.querySelector('#intro');
intro.textContent;                          // 'Hello from the page.'
intro.textContent = 'Changed by code.';     // replaces everything inside the element
```

`textContent` treats whatever you give it as plain text. Characters such as `<` show up as `<` on the page; they never become tags.

### HTML: `innerHTML`, and why you will not use it with data

`innerHTML` reads or replaces an element's contents as HTML. The browser parses the string and builds elements from it:

```js
intro.innerHTML = 'Now with <strong>bold</strong> text.';   // a real <strong> element
```

That is exactly why it is dangerous with any text you did not write yourself. Suppose a comment from an API contains this:

```js
const comment = '<img src="x" onerror="alert(document.cookie)">';
intro.innerHTML = comment;     // the image fails to load, and the onerror code runs
intro.textContent = comment;   // the same characters are shown as text; nothing runs
```

With `innerHTML`, the browser creates an `img` element. The image address `x` does not exist, so the browser runs the code in its `onerror` attribute. That code runs with all the power of your page. It can read the user's data, send requests as them, or replace the page. This attack is called **cross-site scripting**, usually shortened to **XSS**: someone else's script running on your site.

Rule: **never put text from a user, a URL, or an API into `innerHTML`.** Use `textContent` for text and build elements with `createElement` (1.8). There are no exceptions in this course.

### Classes: `classList`

```js
intro.classList.add('highlight');
intro.classList.remove('lead');
intro.classList.toggle('error', hasError);   // adds if hasError is true, removes if false
intro.classList.contains('highlight');       // true
```

Change how an element looks by adding or removing a class, and keep the actual styles in CSS. Do not overwrite `className` wholesale on elements you did not create, because you will remove classes other code relies on.

### `data-*` attributes: `dataset`

`dataset` gives you the `data-*` attributes as an object. The name after `data-` is converted from `kebab-case` (words joined by hyphens) to `camelCase`:

```html
<li data-story-id="42" data-js="story">...</li>
```

```js
const item = document.querySelector('[data-js="story"]');
item.dataset.storyId;           // '42', a string
item.dataset.js;                // 'story'
item.dataset.storyId = '43';    // writes data-story-id="43"
```

Values are always strings. Convert with `Number(...)` when you need a number.

### Other attributes

```js
const link = document.createElement('a');
link.setAttribute('href', 'https://example.com');
link.getAttribute('href');            // 'https://example.com'
link.setAttribute('aria-label', 'Example site');
link.removeAttribute('aria-label');
link.hasAttribute('href');            // true
```

### Showing and hiding: `hidden`

The `hidden` attribute hides an element completely, including from screen readers:

```js
panel.hidden = true;     // adds the hidden attribute
panel.hidden = false;    // removes it
```

One catch: CSS `display` rules beat `hidden`. If a class gives the element `display: flex`, setting `hidden` does nothing visible. Add `[hidden] { display: none; }` for that class when it happens (Exercise 3 does).

### Inline styles: `style`

```js
intro.style.color = 'darkred';
intro.style.marginTop = '2rem';    // CSS margin-top becomes marginTop
```

Prefer classes. Inline styles are hard to override and scatter visual decisions through your code. Use `style` only for values computed at run time, such as a position or a progress bar's width.

## 1.7 Attributes versus properties

An **attribute** is what is written in the HTML. A **property** is a field on the JavaScript object the browser created for the element. For most things, they mirror each other: `link.href` and `link.getAttribute('href')` agree. For form fields, they do not, and this catches everyone once.

```html
<input id="name" value="Ada">
```

The user then clears the field and types `Grace`:

```js
const input = document.querySelector('#name');
input.value;                    // 'Grace'  the current value, what the user typed
input.getAttribute('value');    // 'Ada'    the value written in the HTML, which never changes
```

The `value` attribute is only the starting value. The `value` property is what is in the field now. Always read `input.value`. The same goes for checkboxes: `checkbox.checked` (property, `true` or `false`) is the current state; the `checked` attribute is only the initial state.

Some attributes are **boolean**: their presence means true and their absence means false, whatever their value. `<input disabled="false">` is disabled, because the attribute is present. Use the property instead, which takes a real boolean:

```js
button.disabled = true;
button.disabled = false;
```

Attributes you invent (`data-*`) and accessibility attributes (`aria-*`, lesson 3.6) are best read and written with `dataset` and `setAttribute`.

## 1.8 Creating and removing elements

```js
const item = document.createElement('li');   // exists, but is not on the page yet
item.textContent = 'First story';
item.className = 'story';

const list = document.querySelector('ul');
list.append(item);          // add as the last child; now it is on the page
```

`append` takes any number of nodes and strings (strings become text nodes):

```js
const title = document.createElement('strong');
title.textContent = 'Dune';
item.append(title, ' by Frank Herbert');     // <li><strong>Dune</strong> by Frank Herbert</li>
```

Related methods, all called on the element you are changing:

| Method | Does |
|---|---|
| `parent.append(a, b)` | Add as the last children |
| `parent.prepend(a, b)` | Add as the first children |
| `element.before(a)`, `element.after(a)` | Add as a sibling before or after `element` |
| `element.remove()` | Remove `element` from the page |
| `parent.replaceChildren(a, b)` | Remove all children, then add these. With no arguments, empties `parent` |

An element can only be in one place. Appending an element that is already on the page moves it.

**Building and replacing a list** is the most common job in this module:

```js
const titles = ['Dune', 'Emma', 'Ulysses'];

const createItem = (text) => {
  const item = document.createElement('li');
  item.textContent = text;
  return item;
};

list.replaceChildren(...titles.map(createItem));
```

### `DocumentFragment`

A **DocumentFragment** is a container that is not part of the page. You can add elements to it, and when you append the fragment somewhere, its children move there in one operation and the fragment is left empty.

```js
const fragment = new DocumentFragment();
for (const text of titles) {
  fragment.append(createItem(text));
}
list.append(fragment);   // all three items arrive at once
```

`append(...items)` with spread does the same job for an array you already have. Lesson 3.3 explains when a fragment matters for performance, and Exercise 7 measures it.

### `<template>`

A `<template>` element holds HTML that the browser parses but does not display. You copy it to stamp out repeated structure:

```html
<template data-js="story-template">
  <li class="story">
    <a class="story-link"></a>
    <span class="meta"></span>
  </li>
</template>
```

```js
const template = document.querySelector('[data-js="story-template"]');

const createStory = (story) => {
  // template.content is a DocumentFragment. cloneNode(true) copies it and everything inside it.
  const copy = template.content.cloneNode(true);
  copy.querySelector('.story-link').textContent = story.title;
  copy.querySelector('.story-link').href = story.url;
  copy.querySelector('.meta').textContent = `${story.score} points`;
  return copy;
};
```

The structure lives in HTML where it is easy to read, and the data still goes in with `textContent`, so it is safe. Use a template when an item has more than three or four elements. For smaller items, `createElement` is simpler.

## 1.9 Scripts

A browser builds the DOM by reading the HTML from top to bottom. A plain `<script>` tag stops that reading: the browser downloads the script, runs it, and only then continues. Two consequences:

1. A plain script in the `<head>` runs before the `<body>` has been read, so `document.querySelector('main')` returns `null`.
2. While a large script downloads, the page stays blank.

```html
<head>
  <script src="Early.js"></script>   <!-- runs now; the body does not exist yet -->
</head>
```

The `defer` attribute fixes both. A deferred script downloads while the browser keeps reading the HTML, and runs once the whole DOM is built. Several deferred scripts run in the order they appear.

`type="module"` is deferred automatically, and also:

- lets the file use `import` and `export`;
- gives the file its own scope, so its top-level variables do not become globals that other scripts can overwrite;
- runs the code in strict mode, which turns several silent mistakes into errors;
- allows `await` at the top level of the file;
- requires `http://`, which is why you set up a server in 1.1.

This course uses `<script type="module" src="...">` in the `<head>` for every page. You never need to wait for a "DOM ready" event, because a module does not run until the DOM is ready.

Imports in the browser must be a path: starting with `./`, `../`, or `/`, and ending with `.js`.

```js
import { fetchJson } from '../shared/FetchJson.js';   // works
import { fetchJson } from '../shared/FetchJson';      // 404: the browser does not guess the extension
import confetti from 'canvas-confetti';               // fails, see below
```

The last one fails with:

```
TypeError: Failed to resolve module specifier "canvas-confetti". Relative references must start with either "/", "./", or "../".
```

Node knows to look in `node_modules` for a bare name like that. The browser does not. Module 3 adds Vite, a tool that handles this for you.

If you forget `type="module"` and the file uses `import`, you get `SyntaxError: Cannot use import statement outside a module`.

---

# Week 2: Events and forms

## 2.1 Events

An **event** is the browser telling your code that something happened: a click, a key press, a form being submitted, the page being scrolled. You register a function to be called when a particular event happens on a particular element. That function is the **listener** (also called a handler).

```js
const button = document.querySelector('[data-js="save"]');

button.addEventListener('click', (event) => {
  console.log('clicked', event.type);    // 'clicked click'
});
```

`addEventListener(type, listener, options)` takes the event name as a string, the function, and an optional options object. The browser calls your function with one argument, the **event object**, which describes what happened.

Events you will use in this module:

| Event | Fires when |
|---|---|
| `click` | An element is clicked, or a button is activated with Enter or Space |
| `input` | The value of an `input`, `textarea`, or `select` changes, on every keystroke |
| `change` | The value changed and the user is done: they left the field, or picked a checkbox or select option |
| `submit` | A form is submitted, by a submit button or by Enter in a field |
| `keydown` | A key is pressed down (repeats if held) |
| `focusin`, `focusout` | An element gains or loses keyboard focus (see 2.4) |
| `scroll` | The page or an element scrolls |

Use `click` for buttons, even for keyboard users. When a `button` has focus and the user presses Enter or Space, the browser fires `click`. That is one more reason to use real buttons.

### `event.target` and `event.currentTarget`

- `event.target` is the element where the event actually happened: the innermost thing that was clicked.
- `event.currentTarget` is the element whose listener is running now: the one you called `addEventListener` on.

```html
<button type="button" data-js="save"><strong>Save</strong> draft</button>
```

Click on the word "Save":

```js
button.addEventListener('click', (event) => {
  event.target;          // the <strong> element, because that is what the pointer was on
  event.currentTarget;   // the <button>, because this listener is on the button
});
```

They differ whenever an element has children. Lesson 2.2 uses that difference on purpose.

### Removing listeners

A listener stays until it is removed or the element is thrown away. There are two ways to remove one.

`removeEventListener` with the same function. This only works if you kept a reference to it, so the listener cannot be an inline arrow function:

```js
const handleScroll = () => console.log(window.scrollY);
window.addEventListener('scroll', handleScroll);
window.removeEventListener('scroll', handleScroll);
```

Or pass an `AbortController` signal, the same object from Module 1 lesson 3.7. Calling `abort()` removes every listener that was added with that signal, which is convenient when a component adds several:

```js
const listeners = new AbortController();
document.addEventListener('keydown', handleKeydown, { signal: listeners.signal });
window.addEventListener('resize', handleResize, { signal: listeners.signal });

listeners.abort();   // removes both
```

`{ once: true }` removes the listener automatically after it runs the first time.

## 2.2 Bubbling and event delegation

When you click a `strong` inside a `button` inside a `li` inside a `ul`, which of them received the click? All of them, in a set order. An event travels in three phases:

1. **Capture phase.** From `window` down through each ancestor to the target.
2. **Target phase.** At the element where it happened.
3. **Bubble phase.** Back up from the target through each ancestor to `window`.

By default, listeners run during the bubble phase, so the innermost listener runs first and the event then moves outward. You can see this with two listeners:

```html
<ul data-js="list">
  <li><button type="button">One</button></li>
</ul>
```

```js
const list = document.querySelector('[data-js="list"]');
const firstButton = list.querySelector('button');

firstButton.addEventListener('click', () => console.log('button'));
list.addEventListener('click', () => console.log('list'));
list.addEventListener('click', () => console.log('list, capture phase'), { capture: true });
```

Clicking the button prints:

```
list, capture phase
button
list
```

The capture listener runs first on the way down, then the button's listener at the target, then the list's normal listener as the event bubbles up. You will rarely need `capture: true`. Bubbling is the part that matters.

Most events bubble. Two that you might expect to bubble do not: `focus` and `blur`. Use `focusin` and `focusout` instead, which do.

### Event delegation

Because clicks bubble, one listener on a parent sees clicks on all of its children. **Event delegation** means putting one listener on the parent and working out from `event.target` which child was clicked:

```js
list.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) {
    return;   // the click was in the list but not on a button, for example in the gap between items
  }
  console.log('clicked', button.textContent);
});
```

Why `closest` and not just `event.target`? If the button contains other elements (an icon, a `strong`), `event.target` is that inner element. `closest('button')` walks up from wherever the click landed to the button.

Delegation has two advantages over a listener on every item:

- **It works for items added later.** If you re-render the list, the new buttons are covered without adding anything. With a listener per button, every re-render has to remember to add listeners to the new buttons.
- **One listener instead of hundreds**, which is less memory and less to clean up.

To tell different buttons in the same list apart, mark them with `data-action`, and identify the item with `data-id`:

```html
<li data-id="42">
  <span>Dune</span>
  <button type="button" data-action="save">Save</button>
  <button type="button" data-action="delete">Delete</button>
</li>
```

```js
list.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) {
    return;
  }
  const id = button.closest('li').dataset.id;
  console.log(button.dataset.action, id);   // 'save 42' or 'delete 42'
});
```

## 2.3 preventDefault and stopPropagation

Many events have a **default action**: something the browser does on its own after your listeners run. Submitting a form loads a new page. Clicking a link navigates. Pressing the down arrow scrolls. Pressing Space on a page scrolls it.

`event.preventDefault()` cancels the default action. You will call it in every form `submit` listener, because the default is to send the form to a server and reload the page, which would wipe out your JavaScript's work:

```js
form.addEventListener('submit', (event) => {
  event.preventDefault();   // stay on this page; we handle the data ourselves
  // ...
});
```

You will also call it when your code handles a key that would otherwise scroll the page, such as the arrow keys in a tab strip (Exercise 2).

`event.stopPropagation()` stops the event from continuing to bubble, so ancestors' listeners never see it. It is almost never the right tool. Delegated listeners higher up depend on events reaching them, and so do analytics, menus that close on outside clicks, and other code you did not write. If you find yourself reaching for it, check `event.target` in the outer listener instead.

| You want to | Use |
|---|---|
| Stop the browser's own behavior (page reload, navigation, scrolling) | `preventDefault()` |
| Stop other listeners from seeing the event | Almost never. Fix the outer listener's check instead |

## 2.4 The keyboard and focus

Many people use a computer without a mouse: people who are blind and use a screen reader, people with tremors or limited movement, people with a broken trackpad, and power users who are faster on the keyboard. A page that only works with a mouse is broken for all of them.

### Focus

The element that receives keyboard input is the one with **focus**. Only one element has focus at a time. Tab moves focus to the next focusable element in the page; Shift+Tab moves it back. The order is the order of the elements in the HTML, which is a good reason to keep the HTML in a sensible reading order.

Focusable by default: `a` with an `href`, `button`, `input`, `select`, `textarea`, and a few others. A `div` or `span` is not.

```js
document.activeElement;     // the element that has focus now (document.body if none does)
element.focus();            // move focus to an element
```

The **focus indicator** is the outline that shows where focus is. The `:focus-visible` rule in `Base.css` makes it obvious. Never remove it with `outline: none`: a keyboard user without it cannot see where they are. Browsers show `:focus-visible` for keyboard focus and usually not for a mouse click, so mouse users will not see outlines appear when they click.

### `tabindex`

The `tabindex` attribute changes whether and how an element can be focused:

| Value | Effect | Use it for |
|---|---|---|
| `0` | Focusable, in the normal Tab order | Rarely: a custom widget with no matching native element |
| `-1` | Not reachable with Tab, but `element.focus()` works | Moving focus by code to a heading or a panel; the "roving" technique in Exercise 2 |
| `1` or higher | Jumps ahead of everything else in the Tab order | Never. It breaks the reading order for the whole page |

Making a `div` focusable with `tabindex="0"` is not enough to make it a button. It still does nothing on Enter or Space and is not announced as a button. Use `button`.

### Keyboard events

```js
input.addEventListener('keydown', (event) => {
  console.log(event.key);          // 'a', 'A', 'Enter', 'Escape', 'ArrowDown', 'Tab', ' ' (Space)
  console.log(event.shiftKey);     // true if Shift is held; also ctrlKey, altKey, metaKey (Cmd)
});
```

Use `event.key`, which is the character or the name of the key. (You will see `event.keyCode` in old code online. It is deprecated, which means browsers keep it working only for old pages and new code should not use it.)

Use `keydown`. The `keypress` event is also deprecated.

### Keys a user expects to work

| Key | Expected behavior |
|---|---|
| Tab, Shift+Tab | Move to the next or previous control |
| Enter | Activate a link or button; submit a form from a text field |
| Space | Activate a button; toggle a checkbox |
| Escape | Close whatever is open on top: a modal, a menu, a popup |
| Arrow keys | Move within a group: between tabs, menu items, radio buttons |

Native elements already do the Enter and Space parts. You add Escape and arrows for components you build yourself. The ARIA Authoring Practices Guide (Resources) lists the expected keys for every common component.

## 2.5 Forms

### Labels

Every field needs a `label`, connected by matching the label's `for` to the field's `id`:

```html
<label for="email">Email</label>
<input id="email" name="email" type="email">
```

This does three things. Clicking the label focuses the field, which makes small targets such as checkboxes easier to hit. A screen reader reads "Email, edit text" when the field is focused; without the label it says only "edit text," and the user has to guess. And the label is what a voice control user says to move to the field. `placeholder` text is not a label: it disappears as soon as someone types, and some screen readers do not read it.

### Submitting

```html
<form data-js="signup">
  <label for="name">Name</label>
  <input id="name" name="name">
  <label for="email">Email</label>
  <input id="email" name="email" type="email">
  <button type="submit">Sign up</button>
</form>
```

Listen for `submit` on the form, not `click` on the button. `submit` fires for the button and for Enter in any text field, so keyboard users are covered.

```js
const form = document.querySelector('[data-js="signup"]');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  data.get('email');                  // the email field's current value, as a string
  Object.fromEntries(data);           // { name: 'Ada', email: 'ada@example.com' }
});
```

**`FormData`** collects the current value of every field in the form that has a `name` attribute. A field without `name` is skipped, which is a common reason for a missing value. `Object.fromEntries(data)` turns it into a plain object.

`form.elements` gives you the fields themselves, by `name` or `id`:

```js
form.elements.email.value;     // same as data.get('email')
form.reset();                  // put every field back to its starting value
```

### `input` versus `change`

```js
emailInput.addEventListener('input', () => {
  console.log('now', emailInput.value);      // on every keystroke
});
emailInput.addEventListener('change', () => {
  console.log('done', emailInput.value);     // when the user leaves the field after changing it
});
```

Use `input` for things that should update immediately, such as a live search or a character count. Use `change` for things that should wait until the user is done, such as showing a validation error. For checkboxes, radio buttons, and `select`, `change` fires right away when the choice changes.

### Built-in validation

HTML attributes describe what a valid value is, and the browser checks them:

| Attribute | Rule |
|---|---|
| `required` | Must not be empty |
| `type="email"` | Must look like an email address |
| `type="url"` | Must look like an absolute URL |
| `type="number"` with `min`, `max`, `step` | Must be a number in range |
| `minlength`, `maxlength` | Length limits for text |
| `pattern="[A-Z]{2}[0-9]{4}"` | Must match this regular expression (a pattern for matching text) in full |

By default, when a form with an invalid field is submitted, the browser cancels the submit and shows a small popup next to the first bad field. Those popups cannot be styled, disappear after a few seconds, and are not reliably read by every screen reader. Adding `novalidate` to the `form` turns off the popups and the automatic cancel, while the rules keep working, so your code can check them and show its own messages. Exercise 5 does this.

### The Constraint Validation API

Every field has methods and properties for its validation state. (**API** stands for Application Programming Interface: the set of functions and properties some code offers for other code to use. Here, the browser offers it to you.)

```js
const email = form.elements.email;      // <input type="email" required>, value 'ada'

email.checkValidity();     // false
email.validity.valid;           // false
email.validity.valueMissing;    // false  (it is not empty)
email.validity.typeMismatch;    // true   (it does not look like an email)
email.validationMessage;        // "Please include an '@' in the email address. 'ada' is missing an '@'."

form.checkValidity();      // false if any field in the form is invalid
```

`validity` is a `ValidityState` object with one `true`/`false` flag per kind of problem: `valueMissing`, `typeMismatch`, `patternMismatch`, `tooShort`, `tooLong`, `rangeUnderflow`, `rangeOverflow`, `stepMismatch`, `badInput`, and `customError`. `validationMessage` is the browser's own wording, in the user's language.

For rules HTML cannot express, such as "the two passwords match," use `setCustomValidity`. Any non-empty message makes the field invalid; an empty string makes it valid again:

```js
confirm.setCustomValidity(confirm.value === password.value ? '' : 'The passwords do not match.');
confirm.validity.customError;     // true while the message is set
```

A custom message stays until you clear it, so call this every time either password changes, not only on submit.

### Showing errors

Put each error in an element next to its field, and connect it with `aria-describedby`:

```html
<label for="email">Email</label>
<input id="email" name="email" type="email" required aria-describedby="email-error">
<p id="email-error" class="error"></p>
```

`aria-describedby` lists the ids of elements that describe the field, separated by spaces. When the field gets focus, a screen reader reads its label and type, then the text of those elements. Set `aria-invalid="true"` on the field while it has an error, and the screen reader also says the field is invalid ("invalid data" in VoiceOver). The user hears the problem at the moment they arrive at the field, without having to look for it.

When a submit fails, move focus to the first invalid field. A keyboard user is then exactly where they need to be, and a screen reader announces the error.

## 2.6 localStorage and sessionStorage

`localStorage` keeps small amounts of data in the browser after the tab closes, the browser quits, and the computer restarts:

```js
localStorage.setItem('theme', 'dark');
localStorage.getItem('theme');      // 'dark'
localStorage.getItem('missing');    // null
localStorage.removeItem('theme');
localStorage.clear();               // removes everything this site stored
```

`sessionStorage` has the same methods, but its data is deleted when the tab closes. Use it for things that should not outlive the visit, such as a half-filled form.

### Strings only

Both store only strings. Anything else is converted with `String(...)` first, which is rarely what you want:

```js
localStorage.setItem('count', 5);
localStorage.getItem('count');                     // '5', a string
localStorage.setItem('todo', { text: 'milk' });
localStorage.getItem('todo');                      // '[object Object]', the data is gone
```

Convert with JSON (Module 1, lesson 2.5) in both directions:

```js
localStorage.setItem('todos', JSON.stringify([{ text: 'milk', done: false }]));
JSON.parse(localStorage.getItem('todos'));         // [{ text: 'milk', done: false }]
```

### Things that go wrong

- **The stored text is not valid JSON.** Another version of your code, or someone in DevTools, wrote something else under the same key. `JSON.parse` throws.
- **Storage is full or blocked.** Each site gets roughly 5 MB. Some privacy settings block storage entirely. `setItem` throws.
- **The key is missing.** `getItem` returns `null`, and `JSON.parse(null)` returns `null`, which then breaks code expecting an array.

So wrap both directions in one small module, once, and use it everywhere. Create `02-dom/shared/Storage.js`:

```js
// Read a JSON value from localStorage. Returns `fallback` when the key is
// missing, the stored text is not valid JSON, or storage is unavailable.
export const loadJson = (key, fallback) => {
  try {
    const text = localStorage.getItem(key);
    return text === null ? fallback : JSON.parse(text);
  } catch {
    return fallback;
  }
};

// Write a value to localStorage as JSON. Returns false if the browser refused
// (storage full, or blocked by privacy settings), so the caller can tell the user.
export const saveJson = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};
```

`catch` without `(error)` is allowed when you do not use the error. Here every failure means the same thing, "use the fallback," so the error itself is not needed.

Storage is per **origin**: the combination of protocol, host, and port, such as `http://localhost:3000`. Every exercise in this module shares one origin, so give each one its own key (`module-2-todos`, `module-2-saved-stories`). In DevTools, the Application panel, under Storage, Local storage, shows everything stored for the current origin and lets you edit or delete it.

Do not put secrets in storage. Any script running on the page can read it, including one injected through an XSS bug.

---

# Week 3: Data, rendering, and performance

## 3.1 fetch in the browser, and CORS

`fetch` works in the browser exactly as it did in Node in Module 1: it returns a promise for a `Response`, it rejects only on network failure, and you check `response.ok` yourself. Create `02-dom/shared/FetchJson.js` with the same helper you wrote then, plus one addition:

```js
// Fetch a URL and parse the JSON body. Throws on a non-2xx status,
// because fetch itself only throws on network failure (Module 1, lesson 3.6).
// `options` is passed straight to fetch, so callers can include a `signal`.
export const fetchJson = async (url, options = {}) => {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}`);
  }
  return response.json();
};

// True when an error came from AbortController.abort(), meaning the request
// was cancelled on purpose and there is nothing to report to the user.
export const isAbortError = (error) => error instanceof DOMException && error.name === 'AbortError';
```

`isAbortError` exists because you will cancel requests on purpose (Exercise 4), and a cancelled request is not a failure to show the user. In the browser, the abort error is a `DOMException`, the error class the browser uses for DOM and web API errors, with `name` set to `'AbortError'`.

### Origins and the same-origin policy

An **origin** is the protocol, host, and port of an address together. `http://localhost:3000/01-todo/` and `http://localhost:3000/02-tabs/` share an origin. `http://localhost:3000` and `https://hacker-news.firebaseio.com` do not.

Browsers enforce the **same-origin policy**: JavaScript on a page may send requests anywhere, but it may only read the response if it comes from the page's own origin. The reason is that the browser sends the user's cookies with requests. Without the policy, a page on any site you visited could fetch your email from your webmail provider, using your logged-in session, and read it.

### CORS

**CORS** (Cross-Origin Resource Sharing) is how a server says "pages from other origins may read my responses." It does this with response headers, mainly:

```
Access-Control-Allow-Origin: *
```

`*` means any origin. A server can also name specific origins. The Hacker News and Open Library APIs used in this module send `*`, which is why your pages on `localhost` can read them.

When a server does not send the header, the request still reaches the server, but the browser refuses to give your code the response. The Console shows:

```
Access to fetch at 'https://example.com/' from origin 'http://localhost:3000' has been blocked by
CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.
```

and your `await fetch(...)` rejects with `TypeError: Failed to fetch`, the same error as a network failure. Your code cannot tell the two apart; the Console message is how you find out.

Reading a CORS error:

1. It means the server did not allow your origin. It does not mean your request was wrong.
2. The fix is on the server: it has to send the header. If you control the server, add it (Module 8 shows how). If you do not, you cannot fix it from the browser. You need a server of your own that makes the request for you, because the same-origin policy only exists in browsers.
3. Search results that suggest browser extensions or the `mode: 'no-cors'` option do not fix it. `no-cors` gives you a response you are not allowed to read.

## 3.2 State and render

So far, examples have changed the page directly: add an item here, toggle a class there. That works for one change. Once a page has several things that change and depend on each other, such as a list, a filter, a count, and a "nothing here" message, direct changes go wrong. Each event handler has to remember every part of the page that depends on what it changed, and sooner or later one forgets. The count says 3 while the list shows 2.

The fix is a pattern you will use for the rest of this module:

1. **State**: keep everything the page needs to know in one JavaScript object. The page's contents are worked out from it. You never read data back out of the DOM.
2. **Render**: write a function that builds the relevant part of the page from the state, completely, every time.
3. **Update**: every event handler changes the state, then calls render. Handlers never change the DOM themselves.

```js
const list = document.querySelector('[data-js="list"]');
const count = document.querySelector('[data-js="count"]');
const form = document.querySelector('[data-js="add-form"]');

const state = {
  items: [],
};

const render = () => {
  list.replaceChildren(...state.items.map((text) => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  }));
  count.textContent = `${state.items.length} items`;
};

const update = (changes) => {
  Object.assign(state, changes);   // copy the changed fields into state
  render();
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  update({ items: [...state.items, form.elements.text.value] });
  form.reset();
});

render();   // draw the starting state
```

Now the list and the count cannot disagree, because both come from `state.items` in the same function call. Adding a new part of the page that depends on the items means changing `render` and nothing else.

The cost is that render rebuilds the list every time, even if one item changed. For the sizes in this module (tens or hundreds of items) that is fast enough not to notice. React, in Module 6, does exactly this pattern for you and works out the smallest set of DOM changes needed, so the cost goes away. The point of doing it by hand first is so you know what React is doing.

### Re-rendering and focus

Rebuilding a list has one serious side effect. If a keyboard user has focus on a button in the list and presses Enter, your handler updates state and render replaces every element in the list, including the button they were on. The browser moves focus to `document.body`, and the user's next Tab starts again from the top of the page.

The fix is to remember which element had focus before replacing, and put focus back on the new element that takes its place. Elements are matched by `id`, so every focusable element a render creates gets a stable id built from the data, such as `delete-${todo.id}`. If the element no longer exists (the user deleted that item), focus goes to a sensible fallback instead. Create `02-dom/shared/Focus.js`:

```js
// Replace a container's children without losing keyboard focus.
// Removing the focused element sends focus to <body>, which puts a keyboard user back at
// the top of the page. If focus was inside `container`, put it back on the new element with
// the same id, or on `fallback` if that element no longer exists.
export const replaceChildrenKeepingFocus = (container, children, fallback) => {
  const active = document.activeElement;
  const hadFocus = container.contains(active);
  container.replaceChildren(...children);
  if (hadFocus) {
    (document.getElementById(active.id) ?? fallback).focus();
  }
};
```

Exercise 1 and the checkpoint project both use it.

## 3.3 Layout, reflow, and batching

After your code changes the DOM, the browser has to work out what the page now looks like. It does this in steps:

1. **Style**: which CSS rules apply to each element.
2. **Layout**: the position and size of every box. Changing one element's size can move everything after it, so layout often covers a large part of the page. Recalculating layout is also called **reflow**.
3. **Paint**: drawing the pixels.

The browser does not do these after every single DOM change. It notes that something changed and waits until your JavaScript finishes, then does style, layout, and paint once for all of the changes together. A loop that appends 5,000 items causes one layout, not 5,000.

### Forced layout

There is one way to defeat that. Some properties report the current layout: an element's size or position. If you read one of them after making a change, the browser cannot wait. It has to do layout right now to give you a correct number. This is a **forced synchronous layout** ("synchronous" because it happens immediately, inside your code, before the next line runs).

Properties and methods that force layout include:

```
offsetWidth, offsetHeight, offsetTop, offsetLeft
clientWidth, clientHeight
scrollWidth, scrollHeight, scrollTop
getBoundingClientRect()
getComputedStyle(element)
```

Reading one once is fine. Reading one inside a loop that also changes the DOM forces a layout on every iteration:

```js
// Make each box as tall as its label. `boxes` and `labels` are arrays of the same length.

// Slow: write, read, write, read... each read forces a fresh layout.
boxes.forEach((box, index) => {
  box.style.height = `${labels[index].offsetHeight}px`;
});

// Fast: all the reads first, then all the writes. One layout at the end.
const heights = labels.map((label) => label.offsetHeight);
boxes.forEach((box, index) => {
  box.style.height = `${heights[index]}px`;
});
```

Rule: **read all the layout values you need first, then make all your changes.** Do not alternate.

### Where `DocumentFragment` fits

A fragment (1.8) lets you build many elements off the page and insert them with one operation. You will often read that this avoids a reflow per element. In current browsers, as explained above, plain appends in a loop do not cause a reflow each either, so the two run at about the same speed. The real cost is reading layout between changes. Exercise 7 measures all three so you can see this yourself rather than take it on trust. Fragments are still a clean way to build a batch of elements, and `replaceChildren(...items)` or `append(...items)` with spread do the same job when you already have an array.

## 3.4 Observers

An **observer** is an object that watches something and calls your function when it changes, so you do not have to check it yourself over and over.

### IntersectionObserver

`IntersectionObserver` tells you when an element enters or leaves the visible part of the page (the **viewport**). The old way was to listen for every `scroll` event and call `getBoundingClientRect()` on each element, which forces layout dozens of times per second while scrolling. The observer does the same job without that cost.

```js
const handleEntries = (entries) => {
  for (const entry of entries) {
    console.log(entry.target, entry.isIntersecting);   // true when now visible
  }
};

const observer = new IntersectionObserver(handleEntries, {
  rootMargin: '200px',   // treat the viewport as 200px bigger on every side
  threshold: 0,          // report as soon as any part is visible; 1 would mean "fully visible"
});

observer.observe(element);       // start watching an element; you can watch many
observer.unobserve(element);     // stop watching one
observer.disconnect();           // stop watching all of them
```

The callback is called once soon after `observe` with the element's current state, and after that only when the state changes. An element that stays visible does not produce more callbacks. Exercise 6 has to deal with that.

`rootMargin` lets you react before the element is actually on screen, so content can load before the user reaches it.

Two common uses:

- **Infinite scroll**: put an empty "sentinel" element after the list. When it becomes visible, the user is near the end, so load more (Exercise 6).
- **Lazy loading**: start loading something expensive only when it is about to be seen. For images specifically, the browser does this for you with `<img loading="lazy">`, which you should prefer.

### ResizeObserver

`ResizeObserver` calls you when an element's size changes, whether the window was resized or the content changed. You will not need it in this module. Know that it exists for when a component has to adapt to its own width rather than the window's.

```js
const resizeObserver = new ResizeObserver((entries) => {
  for (const entry of entries) {
    console.log(entry.contentRect.width);
  }
});
resizeObserver.observe(panel);
```

## 3.5 requestAnimationFrame

A screen redraws at a fixed rate, typically 60 times per second, and some screens 120. Each redraw is a **frame**. `requestAnimationFrame(callback)` asks the browser to call your function just before it draws the next frame.

For animation, this is better than `setInterval`:

- It runs in step with the screen, so you change the page exactly once per frame. A `setInterval` of 16 ms drifts against the screen's timing, and some frames get two updates and some get none, which looks jerky.
- It pauses when the tab is in the background, so hidden pages do not use the battery.

The callback receives a timestamp in milliseconds. Base the animation on elapsed time, not on a count of frames, so it runs at the same speed on a 60 and a 120 frames-per-second screen:

```js
const DURATION_MS = 1000;
const PERCENT = 100;
const bar = document.querySelector('[data-js="progress"]');

const animate = (startTime) => {
  const step = (now) => {
    const progress = Math.min((now - startTime) / DURATION_MS, 1);   // 0 to 1
    bar.style.width = `${progress * PERCENT}%`;
    if (progress < 1) {
      requestAnimationFrame(step);   // ask for the next frame
    }
  };
  requestAnimationFrame(step);
};

animate(performance.now());
```

`requestAnimationFrame` returns an id, and `cancelAnimationFrame(id)` cancels it, the same way as `setTimeout` and `clearTimeout`.

For simple transitions (fading, sliding, changing color), CSS `transition` and `animation` are easier and run without JavaScript at all. Use `requestAnimationFrame` when the values have to be computed in code.

Exercise 7 uses `requestAnimationFrame` for a second purpose: to wait until the browser has drawn a frame, so the timing includes the layout and paint that happen after your code finishes.

## 3.6 Accessibility

**Accessibility** (often shortened to a11y, for the 11 letters between the a and the y) means building the page so that disabled people can use it: people who are blind or have low vision, who cannot use a mouse, who are deaf, or who have cognitive disabilities. In the United States, inaccessible sites are also a legal risk under the Americans with Disabilities Act. Most of the work is using the right HTML; ARIA covers what HTML cannot.

### The accessibility tree

Alongside the DOM, the browser builds an **accessibility tree**: a simplified version of the page that lists, for each meaningful element, its **role** (what kind of thing it is: button, link, heading, textbox), its **name** (what it is called: the button text, the label of a field), and its **state** (checked, expanded, selected, invalid). Screen readers read this tree, not the screen.

To see it: in the Elements panel, select an element, then open the Accessibility tab in the side pane (next to Styles; it may be behind `>>`).

### ARIA

**ARIA** (Accessible Rich Internet Applications) is a set of HTML attributes that change the accessibility tree: `role`, plus attributes starting with `aria-`. They change only what assistive technology is told. They do not add any behavior. `role="button"` on a `div` makes a screen reader say "button," but the div still does nothing when Enter is pressed.

So the first rule of ARIA is: **if a native HTML element does what you need, use it instead.** A `button` is better than `<div role="button" tabindex="0">` plus key handlers, because the browser handles everything and you cannot forget a piece.

The ARIA you will use in this module:

| Attribute | Meaning | Example |
|---|---|---|
| `aria-label="..."` | The name, when there is no visible text that works | `Delete Buy milk` on a button that just says "Delete" |
| `aria-labelledby="id"` | The name comes from another element's text | A dialog named by its heading |
| `aria-describedby="id"` | Extra description, read after the name | A field's error message |
| `aria-invalid="true"` | The field's value is invalid | A field showing an error |
| `aria-pressed="true"` | A toggle button is on | A "Save" button for a saved story |
| `aria-selected="true"` | The selected item in a group | The active tab |
| `aria-controls="id"` | This element controls that one | A tab and its panel |
| `aria-current="true"` | The current item in a set | The story whose details are showing |
| `aria-live="polite"` | Announce changes to this element's text | Loading and result messages |
| `role="status"` | A status message area; same effect as `aria-live="polite"` | "12 books found." |
| `role="dialog"`, `aria-modal="true"` | A modal dialog; everything else is unavailable while it is open | Exercise 3 |
| `role="tablist"`, `"tab"`, `"tabpanel"` | The parts of a tab component | Exercise 2 |

### Live regions

A screen reader user hears what has focus. If your code changes text somewhere else on the page, such as "Loading..." becoming "12 books found," they are not told. A **live region** is an element marked with `aria-live="polite"` (or `role="status"`): when its text changes, the screen reader announces the new text after it finishes what it is currently saying.

The element has to be on the page, and marked, before its text changes. A live region that is created already containing its message is often not announced. Put an empty `<p role="status"></p>` in the HTML and set its `textContent` later.

`aria-live="assertive"` interrupts the user immediately. Keep it for real emergencies; for almost everything, `polite` is right.

### The rules for every page in this course

1. **Every field has a `label`** (2.5).
2. **Every image has `alt`.** It is the text read in place of the image: what it shows, if that matters, such as `alt="Chart: sales doubled in March"`. A purely decorative image gets `alt=""`, which tells the screen reader to skip it. A missing `alt` makes many screen readers read the file name.
3. **Use the semantic element** (1.2). Buttons for actions, links for navigation, headings in order.
4. **Everything works with the keyboard**, and focus is always visible (2.4).
5. **Focus goes somewhere sensible** when things change: into a dialog when it opens and back when it closes; to the first invalid field after a failed submit; to new content the user asked for.
6. **Status changes are announced** with a live region.
7. **Color is never the only signal.** An error shown only by a red border is invisible to someone who cannot tell red from green. Add text.

### Testing with the keyboard

Put the mouse out of reach and use the page with only these keys: Tab, Shift+Tab, Enter, Space, Escape, and the arrow keys. Check that:

- You can reach every control, in an order that makes sense.
- You can always see where focus is.
- Every control works.
- Focus never disappears (if it does, `document.activeElement` in the Console is probably `body`).
- You can never get stuck.

### Testing with VoiceOver

VoiceOver is the screen reader built into macOS. Test with it at least once in this module, and ideally on every exercise.

| Keys | Does |
|---|---|
| `Cmd+F5` | Turn VoiceOver on or off |
| `Control` | Stop speaking |
| `Control+Option+Right Arrow` / `Left Arrow` | Move to the next or previous item and read it |
| `Control+Option+Space` | Activate the current item, like a click |
| `Control+Option+U` | Open the rotor: a list of headings, links, and form controls. Left and Right arrows switch lists |
| `Tab` | Still moves between controls, and VoiceOver reads each one |

`Control+Option` is called the VoiceOver key, written VO in Apple's documentation. The first time you turn VoiceOver on, macOS offers a tutorial; it is worth the ten minutes.

Listen for: every control is announced with its name and role ("Delete Buy milk, button"); state is announced ("selected," "pressed," "invalid data"); and status messages are read when they change.

---

# Debugging skills

In this module, Chrome DevTools is the debugger. Open it with `Cmd+Option+I`. To dock it on the right, which leaves more room for the page, click the three-dot menu at the top right of DevTools and pick the dock position.

## Elements panel

- **Inspect**: right-click anything on the page and choose Inspect, or click the arrow icon at the top left of DevTools and then click the page. The element is selected in the tree.
- **Edit live**: double-click a tag name, attribute, or text in the tree to change it. Right-click a node for "Edit as HTML" or "Delete element." Changes are lost on reload, which makes this a safe place to try things.
- **Styles pane**: every CSS rule that applies to the selected element, with the file and line it came from. Rules that lost to a more specific one are crossed out. Click a value to change it; tick boxes turn declarations on and off.
- **Event Listeners pane**: every listener on the selected element and its ancestors, with a link to the code. If a click does nothing, check here first: is a listener attached at all?
- **Accessibility pane**: the role, name, and state the screen reader will get (lesson 3.6).
- **`$0`**: in the Console, the element selected in the Elements panel.

## Console

Everything from Module 1 still applies (`console.log`, `console.table`, `console.error`). DevTools adds some shortcuts that only work typed into the Console, not in your files:

```js
$0;                               // the element selected in Elements
$('[data-js="list"]');            // same as document.querySelector
$$('li');                         // same as querySelectorAll, but returns a real array
monitorEvents($0, 'click');       // log every click event on the selected element
monitorEvents($0, ['keydown', 'focus']);
unmonitorEvents($0);              // stop
getEventListeners($0);            // the listeners on that element, as an object
```

`monitorEvents` with no event types logs everything, including every mouse movement, so name the types you want.

Logging an element with `console.log(element)` shows it as HTML you can expand and hover to highlight. `console.dir(element)` shows it as a JavaScript object with all its properties, which is how you find out what properties exist.

## Network panel

Every request the page makes: HTML, CSS, scripts, images, and every `fetch`.

- Click the **Fetch/XHR** filter to see only your `fetch` calls.
- Click a request to see its **Headers** (the URL, status, and request and response headers; this is where you check for `Access-Control-Allow-Origin`), its **Response** body, and its **Timing**.
- A request shown in red failed. The Status column tells you how: a number such as `404` is the server's answer, and `(failed)` or `(canceled)` means there was no answer. Exercise 4 cancels requests on purpose, so you will see `(canceled)` there.
- **Throttling**: the dropdown that says "No throttling" can simulate a slow connection. Choose "Slow 4G" or "3G" to see your loading states, which usually flash by too fast to see on a fast connection. Choose "Offline" to test your error handling.
- **Disable cache**: keep it ticked (lesson 1.1).
- Every page requests `/favicon.ico`, the small icon in the browser tab, even if you did not ask for one. With no such file, the Console shows `Failed to load resource: the server responded with a status of 404 (Not Found)` for it. That is harmless. Check the Network panel to see which file a 404 is for before you go looking for a bug.

## Sources panel

The same debugger as Module 1, now for browser code. Your files are in the left pane under `localhost:3000`. `Cmd+P` opens a file by name.

- **Breakpoints**: click a line number. Reload or trigger the event and execution pauses there. The right pane shows Scope (every variable and its value), Call Stack, and Watch. The step buttons are the same as in VS Code: Resume (F8 here), Step over (F10), Step into (F11), Step out (Shift+F11).
- **Conditional breakpoints**: right-click a line number, "Add conditional breakpoint," and enter an expression such as `todo.id === '3'`.
- **Logpoints**: right-click, "Add logpoint," and enter something like `'render', state.todos.length`. It logs without pausing and without editing your code, so there is nothing to forget to remove.
- **Pause on exceptions**: the pause icon with a stop sign, in the Breakpoints section. Tick "Pause on uncaught exceptions" and the debugger stops on the line that threw, with all the variables still visible.
- **Event listener breakpoints**: in the right pane, expand Event Listener Breakpoints, then for example Mouse, and tick `click`. The next click anywhere pauses in the first listener that handles it. Use this when you do not know which code is responding to an event.
- **DOM breakpoints**: in the Elements panel, right-click a node, choose "Break on," then "subtree modifications." The debugger pauses at whatever line of JavaScript next changes that part of the page. Use this when something is changing the page and you cannot find what.
- **The `debugger;` statement** works here too.

## Performance panel

Records everything the browser does for a few seconds, so you can see where the time goes. You need it for Exercise 7.

1. Open the Performance panel.
2. Click the record button (the circle), do the thing you want to measure on the page, then click Stop.
3. The **Main** track shows a **flame chart**: time runs left to right, and each bar is one piece of work. A bar underneath another is work done inside it, so a function call sits under the event that triggered it. Wide bars took a long time.
4. Colors: yellow is JavaScript, purple is style and layout, green is paint.
5. Click a bar to see what it was in the Summary tab below. A layout bar with a red triangle in its corner is a **forced reflow**, and the Summary links to the line of JavaScript that forced it.

## Common errors in this module

| Message | Usual cause |
|---|---|
| `TypeError: Cannot read properties of null (reading 'addEventListener')` | `querySelector` matched nothing. Check the selector for typos, and that the script is a module or `defer` (1.9). |
| `Access to script at 'file:///...' ... blocked by CORS policy` | The page was opened as a file. Use `npx serve` (1.1). |
| `SyntaxError: Cannot use import statement outside a module` | The `script` tag is missing `type="module"`. |
| `TypeError: Failed to resolve module specifier "..."` | An import without `./` or `../`, or a package name. Browser imports must be paths (1.9). |
| `Failed to load resource: the server responded with a status of 404 (Not Found)`, for a script | An import without `.js` at the end, or the wrong number of `../`. Hover the message, or check the Network panel, to see the URL that was requested. |
| `Access to fetch at '...' has been blocked by CORS policy` | The API does not allow your origin. The fix is on the server (3.1). |
| `TypeError: Failed to fetch` | A network failure or a CORS block. The Console message above it says which. |
| `SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON` | You called `response.json()` on an HTML page, usually a 404 page or the wrong URL. Check the Network panel's Response tab. |
| A click does nothing and there is no error | No listener is attached (check the Event Listeners pane), or a `form` button without `type="button"` is submitting and reloading the page. |

---

# Exercises

Each exercise is a folder inside `02-dom/` with an `index.html` and one or more JavaScript files. Start each `index.html` from the scratch page in 1.1: change the title, keep the `Base.css` link, and point the `script` tag at the exercise's file. Run `npx serve 02-dom` from the `training` folder and open `http://localhost:3000/` followed by the folder name.

Every exercise is checked three ways before it is done:

1. **With the mouse**: everything in the specification works.
2. **With the keyboard only** (lesson 3.6): every control can be reached, used, and seen.
3. **With DevTools open**: the Console has no errors (the `favicon.ico` 404 is fine), and the Network panel shows the requests you expect and no others.

Data from an API or from the user always goes into the page with `textContent` or as an attribute value, never with `innerHTML`.

## Exercise 1: To-do list

Folder: `01-todo/`, with `index.html` and `TodoList.js`. Lessons needed: all of Weeks 1 and 2, plus 3.2.

Build a to-do list where the user can:

- Add an item by typing in a field and pressing Enter or clicking Add. Blank items are ignored.
- Mark an item done or not done with a checkbox.
- Delete an item.
- Filter the list to show all items, only active (not done) items, or only done items.
- See how many items are left to do.
- Reload the page and find everything as it was.

Requirements:

- State is one object holding the array of items and the current filter. Each item is `{ id, text, done }`.
- Exactly one `render` function draws the list, the filter buttons' state, and the count from that object.
- One `change` listener and one `click` listener on the list handle every item's checkbox and delete button (event delegation). No listeners on individual items.
- Items are saved with `shared/Storage.js`.
- The filter buttons show which filter is active with `aria-pressed`.
- After toggling or deleting with the keyboard, focus is not lost (use `shared/Focus.js`).

Hints: `crypto.randomUUID()` gives a unique id string for each new item. (It only exists on secure pages, meaning `https://` or `localhost`.) Wrap the form controls in a `form` and listen for `submit`, so Enter works without a key listener. Give each item's checkbox an `id` and its text a `label` with a matching `for`, so clicking the text toggles the checkbox and the screen reader reads the text with the checkbox. A delete button that only says "Delete" sounds the same for every item; give it `aria-label` with the item's text. Put the filter test for each filter name in an object, as in Module 1's lookup tables, rather than a `switch`.

*Done when:* reloading the page keeps your items, keyboard-only use works (including focus staying on the list after toggling with Space and moving to the input after deleting with Enter), and there is exactly one `render` function that redraws the list from a state array. Also add an item whose text is `<img src=x onerror=alert(1)>` and check that it shows as text and no alert appears.

<details>
<summary>Solution</summary>

`01-todo/index.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>To-do list</title>
  <link rel="stylesheet" href="../shared/Base.css">
  <style>
    .todo-list {
      padding: 0;
      list-style: none;
    }

    .todo-item {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      padding: 0.25rem 0;
    }

    .todo-done label {
      text-decoration: line-through;
      color: #555;
    }
  </style>
  <script type="module" src="TodoList.js"></script>
</head>
<body>
  <main>
    <h1>To-do list</h1>

    <form data-js="add-form">
      <label for="new-todo">New item</label>
      <input id="new-todo" name="text" required autocomplete="off">
      <button type="submit">Add</button>
    </form>

    <fieldset data-js="filters">
      <legend>Show</legend>
      <button type="button" data-filter="all" aria-pressed="true">All</button>
      <button type="button" data-filter="active" aria-pressed="false">Active</button>
      <button type="button" data-filter="done" aria-pressed="false">Done</button>
    </fieldset>

    <ul class="todo-list" data-js="list"></ul>
    <p data-js="summary" aria-live="polite"></p>
  </main>
</body>
</html>
```

`01-todo/TodoList.js`:

```js
import { replaceChildrenKeepingFocus } from '../shared/Focus.js';
import { loadJson, saveJson } from '../shared/Storage.js';

const STORAGE_KEY = 'module-2-todos';

// One test per filter button. The keys match the buttons' data-filter values.
const FILTERS = {
  all: () => true,
  active: (todo) => !todo.done,
  done: (todo) => todo.done,
};

const form = document.querySelector('[data-js="add-form"]');
const input = form.elements.text;
const filterGroup = document.querySelector('[data-js="filters"]');
const list = document.querySelector('[data-js="list"]');
const summary = document.querySelector('[data-js="summary"]');

// Everything the page shows comes from this object. The DOM is never read back as data.
const state = {
  todos: loadJson(STORAGE_KEY, []),
  filter: 'all',
};

const createTodoItem = (todo) => {
  const item = document.createElement('li');
  item.className = todo.done ? 'todo-item todo-done' : 'todo-item';
  item.dataset.id = todo.id;

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.id = `toggle-${todo.id}`;
  checkbox.checked = todo.done;
  checkbox.dataset.action = 'toggle';

  const label = document.createElement('label');
  label.htmlFor = checkbox.id;
  label.textContent = todo.text;

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.id = `delete-${todo.id}`;
  deleteButton.dataset.action = 'delete';
  deleteButton.textContent = 'Delete';
  // Without this, a screen reader hears a row of identical "Delete" buttons.
  deleteButton.setAttribute('aria-label', `Delete ${todo.text}`);

  item.append(checkbox, label, deleteButton);
  return item;
};

// The one render function. It redraws the list, the filter buttons, and the summary from state.
const render = () => {
  const visible = state.todos.filter(FILTERS[state.filter]);
  // If the focused control disappears (deleted, or hidden by the filter), focus the input.
  replaceChildrenKeepingFocus(list, visible.map(createTodoItem), input);

  for (const button of filterGroup.querySelectorAll('[data-filter]')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === state.filter));
  }

  const remaining = state.todos.filter(FILTERS.active).length;
  summary.textContent = `${remaining} item${remaining === 1 ? '' : 's'} left`;
};

// Every change goes through here: update state, save it, redraw.
const update = (changes) => {
  Object.assign(state, changes);
  saveJson(STORAGE_KEY, state.todos);
  render();
};

const addTodo = (text) => {
  const todo = { id: crypto.randomUUID(), text, done: false };
  update({ todos: [...state.todos, todo] });
};

const toggleTodo = (id) => {
  update({
    todos: state.todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)),
  });
};

const deleteTodo = (id) => {
  update({ todos: state.todos.filter((todo) => todo.id !== id) });
};

form.addEventListener('submit', (event) => {
  event.preventDefault();   // stop the browser from reloading the page
  const text = input.value.trim();
  if (text === '') {
    return;
  }
  addTodo(text);
  form.reset();
});

// Event delegation: one listener on the list handles every item, including ones added later.
list.addEventListener('change', (event) => {
  if (event.target.dataset.action === 'toggle') {
    toggleTodo(event.target.closest('li').dataset.id);
  }
});

list.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action="delete"]');
  if (button) {
    deleteTodo(button.closest('li').dataset.id);
  }
});

filterGroup.addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (button) {
    update({ filter: button.dataset.filter });
  }
});

render();
```

Why the state is never read from the DOM: the checkbox already knows whether it is checked, so it is tempting to read `checkbox.checked` in the handler. But then there are two copies of the truth, the checkbox and the array, and render would have to trust that they agree. Toggling the item in the array and re-rendering keeps the array as the only copy.

</details>

## Exercise 2: Tabs component

Folder: `02-tabs/`, with `index.html` and `Tabs.js`. Lessons needed: 1.5 to 1.7, 2.1, 2.2, 2.4, 3.6.

Build a tab strip with three tabs and three panels, following the ARIA tabs pattern:

- The tabs are `button` elements with `role="tab"` inside an element with `role="tablist"` and an `aria-label`.
- Each tab has `aria-controls` set to its panel's id, and `aria-selected` set to `"true"` or `"false"`.
- Each panel has `role="tabpanel"`, `aria-labelledby` set to its tab's id, and `tabindex="0"` so the keyboard can reach its content. Panels for unselected tabs have the `hidden` attribute.
- Clicking a tab selects it and shows its panel.
- With focus on a tab, Right Arrow and Left Arrow select the next and previous tab, wrapping around at the ends. Home and End select the first and last.
- Tab (the key) moves from the tab strip into the visible panel, not to the next tab. This is called **roving tabindex**: only the selected tab has `tabindex="0"`; the others have `tabindex="-1"`, so they are reachable with arrows but skipped by Tab.
- The JavaScript finds each tab component through a `data-js="tabs"` attribute and sets each one up separately, so a page could hold several.

Hints: write `selectTab(tab)` first, which updates every tab's `aria-selected` and `tabIndex`, every panel's `hidden`, and focuses the chosen tab. Then both the click and key handlers only work out which tab to pass to it. Keep the arrow keys in a lookup object `{ ArrowLeft: -1, ArrowRight: 1 }`. Moving left from the first tab needs a positive result from `%`: `(index + offset + count) % count`. Call `event.preventDefault()` for the keys you handle, so they do not scroll the page.

*Done when:* arrow keys move between tabs, Home and End work, Tab moves into the panel, and VoiceOver announces each tab with its name, its role (tab), whether it is selected, and its position in the strip (such as 2 of 3).

<details>
<summary>Solution</summary>

`02-tabs/index.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tabs</title>
  <link rel="stylesheet" href="../shared/Base.css">
  <style>
    [role="tablist"] {
      display: flex;
      gap: 0.25rem;
      border-bottom: 2px solid #333;
    }

    [role="tab"] {
      padding: 0.5rem 1rem;
      border: 1px solid #333;
      border-bottom: none;
      background: #eee;
    }

    [role="tab"][aria-selected="true"] {
      background: #fff;
      font-weight: bold;
    }

    [role="tabpanel"] {
      padding: 1rem;
    }
  </style>
  <script type="module" src="Tabs.js"></script>
</head>
<body>
  <main>
    <h1>Today's sections</h1>

    <div data-js="tabs">
      <div role="tablist" aria-label="Sections">
        <button type="button" role="tab" id="tab-news" aria-controls="panel-news" aria-selected="true">News</button>
        <button type="button" role="tab" id="tab-sports" aria-controls="panel-sports" aria-selected="false" tabindex="-1">Sports</button>
        <button type="button" role="tab" id="tab-weather" aria-controls="panel-weather" aria-selected="false" tabindex="-1">Weather</button>
      </div>

      <section role="tabpanel" id="panel-news" aria-labelledby="tab-news" tabindex="0">
        <p>City council approves the new transit budget.</p>
      </section>
      <section role="tabpanel" id="panel-sports" aria-labelledby="tab-sports" tabindex="0" hidden>
        <p>The home team wins in extra innings.</p>
      </section>
      <section role="tabpanel" id="panel-weather" aria-labelledby="tab-weather" tabindex="0" hidden>
        <p>Sunny, with a high of 75.</p>
      </section>
    </div>
  </main>
</body>
</html>
```

`02-tabs/Tabs.js`:

```js
// How far each arrow key moves the selection. Left from the first tab wraps to the last.
const ARROW_OFFSETS = { ArrowLeft: -1, ArrowRight: 1 };

// Returns the index of the tab a key should select, or undefined for keys tabs ignore.
const indexForKey = (key, currentIndex, tabCount) => {
  if (key === 'Home') {
    return 0;
  }
  if (key === 'End') {
    return tabCount - 1;
  }
  const offset = ARROW_OFFSETS[key];
  if (offset === undefined) {
    return undefined;
  }
  // Adding tabCount before % keeps the result positive when moving left from index 0.
  return (currentIndex + offset + tabCount) % tabCount;
};

const setUpTabs = (container) => {
  const tablist = container.querySelector('[role="tablist"]');
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];

  const selectTab = (selected) => {
    for (const tab of tabs) {
      const isSelected = tab === selected;
      tab.setAttribute('aria-selected', String(isSelected));
      // Roving tabindex: only the selected tab is in the Tab order.
      tab.tabIndex = isSelected ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !isSelected;
    }
    selected.focus();
  };

  tablist.addEventListener('click', (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) {
      selectTab(tab);
    }
  });

  tablist.addEventListener('keydown', (event) => {
    const currentIndex = tabs.indexOf(event.target);
    const nextIndex = indexForKey(event.key, currentIndex, tabs.length);
    if (currentIndex === -1 || nextIndex === undefined) {
      return;
    }
    event.preventDefault();   // stop arrow keys, Home, and End from scrolling the page
    selectTab(tabs[nextIndex]);
  });
};

// Every element marked data-js="tabs" becomes an independent tab component.
for (const container of document.querySelectorAll('[data-js="tabs"]')) {
  setUpTabs(container);
}
```

This version selects a tab as soon as it receives focus from an arrow key ("automatic activation"). That is right when panels are already on the page. If showing a panel required a slow network request, the ARIA guide recommends moving focus with the arrows and selecting only on Enter or Space ("manual activation"), so that arrowing past a tab does not start a request.

</details>

## Exercise 3: Modal with focus trap

Folder: `03-modal/`, with `index.html` and `Modal.js`. Lessons needed: 1.6, 2.1 to 2.4, 3.6.

A **modal** dialog is a box shown on top of the page that the user must deal with before returning to the page. Build one:

- A button on the page opens it. The modal contains a heading, two fields, and Cancel and Save buttons (which only close it in this exercise).
- It has `role="dialog"`, `aria-modal="true"`, and `aria-labelledby` pointing at its heading.
- Behind it, a semi-transparent **backdrop** covers the page.
- When it opens, focus moves to the first focusable element inside it.
- While it is open, Tab and Shift+Tab cycle through the controls inside it and never reach the page behind. This is a **focus trap**.
- It closes on Escape, on clicking the backdrop (but not on clicking inside the modal), and on either button.
- When it closes, focus returns to the button that opened it.

Hints: find the focusable elements inside the modal with `querySelectorAll` and a selector listing focusable element types (`'a[href], button:not([disabled]), input:not([disabled]), ...'`). In a `keydown` listener, when Tab is pressed on the last one, call `preventDefault` and focus the first; when Shift+Tab is pressed on the first, focus the last. Add the `keydown` listener to `document` when the modal opens and remove it when it closes; an `AbortController` signal makes the removal one line. Tell a backdrop click from a click inside the modal by comparing `event.target` with `event.currentTarget` (2.1). Store `document.activeElement` when opening so you know where to return.

*Done when:* you cannot Tab out of the open modal in either direction, Escape and backdrop clicks close it, clicks inside it do not, and focus returns to the button that opened it.

<details>
<summary>Solution</summary>

`03-modal/index.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Modal dialog</title>
  <link rel="stylesheet" href="../shared/Base.css">
  <style>
    .backdrop {
      position: fixed;
      inset: 0;
      display: grid;
      place-items: center;
      background: rgb(0 0 0 / 50%);
    }

    /* The hidden attribute must win over display: grid above. */
    .backdrop[hidden] {
      display: none;
    }

    .modal {
      display: grid;
      gap: 0.5rem;
      width: min(30rem, 90vw);
      padding: 1.5rem;
      background: #fff;
      border-radius: 0.5rem;
    }
  </style>
  <script type="module" src="Modal.js"></script>
</head>
<body>
  <main>
    <h1>Account</h1>
    <p>Signed in as Ada.</p>
    <button type="button" data-js="open-modal">Edit profile</button>
    <a href="#help">Help</a>
  </main>

  <div class="backdrop" data-js="backdrop" hidden>
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" data-js="modal">
      <h2 id="modal-title">Edit profile</h2>
      <label for="display-name">Display name</label>
      <input id="display-name" value="Ada">
      <label for="bio">Bio</label>
      <textarea id="bio"></textarea>
      <div>
        <button type="button" data-js="close-modal">Cancel</button>
        <button type="button" data-js="close-modal">Save</button>
      </div>
    </div>
  </div>
</body>
</html>
```

`03-modal/Modal.js`:

```js
// Elements that can receive keyboard focus. tabindex="-1" is focusable by script only, so it is excluded.
const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

const openButton = document.querySelector('[data-js="open-modal"]');
const backdrop = document.querySelector('[data-js="backdrop"]');
const modal = document.querySelector('[data-js="modal"]');

let opener = null;            // the element to give focus back to on close
let keyListeners = null;      // AbortController for the listeners that exist only while open

const getFocusable = () => [...modal.querySelectorAll(FOCUSABLE_SELECTOR)];

// Keep Tab and Shift+Tab cycling inside the modal.
const trapFocus = (event) => {
  const focusable = getFocusable();
  const first = focusable[0];
  const last = focusable.at(-1);
  const active = document.activeElement;

  if (!modal.contains(active)) {
    // Focus escaped (for example, the user clicked blank space). Bring it back.
    event.preventDefault();
    first.focus();
  } else if (event.shiftKey && active === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
};

const closeModal = () => {
  backdrop.hidden = true;
  keyListeners.abort();      // removes the keydown listener added in openModal
  opener.focus();
};

const handleKeydown = (event) => {
  if (event.key === 'Escape') {
    closeModal();
  } else if (event.key === 'Tab') {
    trapFocus(event);
  }
};

const openModal = () => {
  opener = document.activeElement;
  backdrop.hidden = false;
  keyListeners = new AbortController();
  // On document, not the modal, so the keys still work if focus has wandered outside.
  document.addEventListener('keydown', handleKeydown, { signal: keyListeners.signal });
  getFocusable()[0].focus();
};

openButton.addEventListener('click', openModal);

backdrop.addEventListener('click', (event) => {
  // target is what was clicked; currentTarget is the backdrop. They are equal only
  // when the click landed on the backdrop itself, not on something inside the modal.
  if (event.target === event.currentTarget) {
    closeModal();
  }
});

for (const button of modal.querySelectorAll('[data-js="close-modal"]')) {
  button.addEventListener('click', closeModal);
}
```

The `if (!modal.contains(active))` branch handles a case that is easy to miss: clicking on blank space inside the modal (not on a control) moves focus to `body`, and the next Tab would then go to whatever follows that click point, which can be outside the modal.

**What to use in real projects.** HTML has a `<dialog>` element. Calling `dialog.showModal()` opens it with a backdrop, makes the rest of the page unreachable by keyboard, mouse, and screen reader, closes it on Escape, and returns focus to where it was when it closes. Separately, the `inert` attribute makes any part of a page unreachable in the same way. Both are now supported in every major browser. This exercise builds the behavior by hand because components that look like modals (menus, popups, side panels) often have to do some of this themselves, and because you will maintain older code that does it this way.

</details>

## Exercise 4: Live search with debounce and cancellation

Folder: `04-search/`, with `index.html` and `LiveSearch.js`. Lessons needed: 2.1, 2.5, 3.1, 3.6, and Module 1 lessons 3.6 and 3.7 and Exercise 3.

Search the Open Library catalog as the user types. The API:

```
https://openlibrary.org/search.json?q=dune&limit=10&fields=key,title,author_name,first_publish_year
```

returns `{ numFound, docs: [{ key, title, author_name, first_publish_year }, ...] }`. `author_name` is an array and may be missing; so may `first_publish_year`.

- Search when the user pauses typing, not on every keystroke. The pause length is a named constant (around 300 milliseconds).
- Queries shorter than two characters clear the results without making a request.
- When a new search starts, cancel the previous request if it has not finished.
- Show `Loading...` while a request is running, the number of books found when it completes, a "no books found" message when there are none, and a readable error message when the request fails.
- The status message is in a live region so screen readers announce it.
- Each result shows the title, authors, and first publication year.

Hints: copy `debounce` from Module 1 Exercise 3. Keep the current `AbortController` in a variable outside the search function; at the start of each search, call `abort()` on the previous one and create a new one. Use `fetchJson` and `isAbortError` from `shared/FetchJson.js`: an abort error means a newer search replaced this one, so do nothing. Build the URL with `new URL(...)` and `url.searchParams.set(...)`, which encodes spaces and symbols in the query for you. To test failure, set the Network panel's throttling to "Offline."

*Done when:* typing fast makes at most one request per pause (watch the Network panel's Fetch/XHR filter while you type a long query quickly), stale responses never overwrite newer ones, and a network failure shows a message instead of a blank list. To test stale responses, throttle to "3G," type a query, wait for its request to start, and then change the query: the first request shows as `(canceled)` and only the second one's results appear.

<details>
<summary>Solution</summary>

`04-search/index.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Book search</title>
  <link rel="stylesheet" href="../shared/Base.css">
  <script type="module" src="LiveSearch.js"></script>
</head>
<body>
  <main>
    <h1>Book search</h1>
    <label for="query">Search Open Library</label>
    <input id="query" type="search" autocomplete="off">
    <p data-js="status" role="status"></p>
    <ul data-js="results"></ul>
  </main>
</body>
</html>
```

`04-search/LiveSearch.js`:

```js
import { fetchJson, isAbortError } from '../shared/FetchJson.js';

const SEARCH_URL = 'https://openlibrary.org/search.json';
const DEBOUNCE_MS = 300;          // wait this long after the last keystroke before searching
const MIN_QUERY_LENGTH = 2;       // one letter matches too much to be useful
const RESULT_LIMIT = 10;
const RESULT_FIELDS = 'key,title,author_name,first_publish_year';   // ask only for what we show

const input = document.querySelector('#query');
const status = document.querySelector('[data-js="status"]');
const results = document.querySelector('[data-js="results"]');

let controller = null;   // controls the request in flight, so a newer search can cancel it

// From Module 1, Exercise 3.
const debounce = (fn, waitMs) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), waitMs);
  };
};

const buildSearchUrl = (query) => {
  const url = new URL(SEARCH_URL);
  // searchParams encodes spaces, &, and other special characters for us.
  url.searchParams.set('q', query);
  url.searchParams.set('limit', String(RESULT_LIMIT));
  url.searchParams.set('fields', RESULT_FIELDS);
  return url;
};

const createResultItem = (book) => {
  const item = document.createElement('li');
  const title = document.createElement('strong');
  title.textContent = book.title;
  const authors = book.author_name?.join(', ') ?? 'Unknown author';
  const year = book.first_publish_year ?? 'year unknown';
  // textContent, never innerHTML: the titles come from a server we do not control.
  item.append(title, ` by ${authors} (${year})`);
  return item;
};

const showStatus = (message, isError = false) => {
  status.textContent = message;
  status.classList.toggle('error', isError);
};

const search = async (query) => {
  controller?.abort();   // cancel the previous request, if one is still running
  controller = null;

  if (query.length < MIN_QUERY_LENGTH) {
    results.replaceChildren();
    showStatus('');
    return;
  }

  controller = new AbortController();
  showStatus('Loading...');
  try {
    const data = await fetchJson(buildSearchUrl(query), { signal: controller.signal });
    results.replaceChildren(...data.docs.map(createResultItem));
    showStatus(data.docs.length === 0 ? `No books found for "${query}".` : `${data.numFound} books found.`);
  } catch (error) {
    if (isAbortError(error)) {
      return;   // a newer search replaced this one; it will update the page
    }
    results.replaceChildren();
    showStatus(`Search failed: ${error.message}`, true);
  }
};

input.addEventListener('input', debounce(() => search(input.value.trim()), DEBOUNCE_MS));
```

Debouncing and cancelling solve different problems. Debouncing reduces how many requests start. Cancelling deals with the order they finish in: without it, a slow response for `dun` can arrive after the fast response for `dune` and replace the correct results with the wrong ones. You need both.

</details>

## Exercise 5: Form validation

Folder: `05-signup/`, with `index.html` and `SignupForm.js`. Lessons needed: 2.1, 2.5, 3.6.

Build a sign-up form with name, email, password, and confirm password fields.

- Use HTML validation attributes for the built-in rules: all fields `required`, email `type="email"`, password `minlength="8"`.
- Add one custom rule with `setCustomValidity`: the confirm field must match the password.
- The form has `novalidate`. Your code shows the errors.
- Each field has an error element next to it, connected with `aria-describedby`, and the field gets `aria-invalid="true"` while it has an error.
- Errors appear when the user leaves a field they changed, and for every field when they try to submit. Once a field shows an error, the error updates as they type, so it disappears as soon as the problem is fixed.
- Error messages are your own wording, written to say how to fix the problem ("Enter an email address in the form name@example.com"), not only what is wrong.
- A failed submit moves focus to the first invalid field.
- A successful submit shows a confirmation message in a live region and resets the form.

Hints: keep your messages in an object keyed by field name and then by `ValidityState` flag, for example `{ email: { valueMissing: '...', typeMismatch: '...' } }`. Loop over a field's entries and return the first message whose flag is `true`; fall back to `validationMessage` for anything you did not write. Recheck the password match on every `input` event in the form, because changing either field can make them match or stop matching. Give each error element an id built from its field's id (`email-error`), so one function can find the error element for any field.

*Done when:* submit is blocked with helpful messages, focus moves to the first invalid field, and VoiceOver reads the error when a field is focused.

<details>
<summary>Solution</summary>

`05-signup/index.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sign up</title>
  <link rel="stylesheet" href="../shared/Base.css">
  <style>
    .field {
      display: grid;
      gap: 0.25rem;
      margin-bottom: 1rem;
    }

    .field p {
      margin: 0;
    }

    /* Reserve one line for each error, even when empty. Otherwise a message appearing when
       a field loses focus pushes the submit button down while the user is clicking it. */
    .field .error {
      min-height: 1.5em;
    }

    [aria-invalid="true"] {
      border: 2px solid #b00020;
    }
  </style>
  <script type="module" src="SignupForm.js"></script>
</head>
<body>
  <main>
    <h1>Create an account</h1>

    <!-- novalidate turns off the browser's pop-up messages so we can show our own.
         The validation attributes still work and checkValidity() still uses them. -->
    <form data-js="signup" novalidate>
      <div class="field">
        <label for="name">Name</label>
        <input id="name" name="name" required autocomplete="name" aria-describedby="name-error">
        <p id="name-error" class="error"></p>
      </div>

      <div class="field">
        <label for="email">Email</label>
        <input id="email" name="email" type="email" required autocomplete="email" aria-describedby="email-error">
        <p id="email-error" class="error"></p>
      </div>

      <div class="field">
        <label for="password">Password</label>
        <input id="password" name="password" type="password" required minlength="8" autocomplete="new-password" aria-describedby="password-hint password-error">
        <p id="password-hint">At least 8 characters.</p>
        <p id="password-error" class="error"></p>
      </div>

      <div class="field">
        <label for="confirm-password">Confirm password</label>
        <input id="confirm-password" name="confirmPassword" type="password" required autocomplete="new-password" aria-describedby="confirm-password-error">
        <p id="confirm-password-error" class="error"></p>
      </div>

      <button type="submit">Create account</button>
    </form>

    <p data-js="result" role="status"></p>
  </main>
</body>
</html>
```

`05-signup/SignupForm.js`:

```js
const form = document.querySelector('[data-js="signup"]');
const result = document.querySelector('[data-js="result"]');
const fields = [...form.querySelectorAll('input')];
const { password, confirmPassword } = form.elements;

const PASSWORD_MISMATCH = 'The passwords do not match.';

// Our wording for each built-in problem, by field name and then by ValidityState flag.
// Anything not listed here falls back to the browser's own message.
const MESSAGES = {
  name: { valueMissing: 'Enter your name.' },
  email: {
    valueMissing: 'Enter your email address.',
    typeMismatch: 'Enter an email address in the form name@example.com.',
  },
  password: {
    valueMissing: 'Choose a password.',
    tooShort: `Use at least ${password.minLength} characters.`,
  },
  confirmPassword: { valueMissing: 'Type your password a second time.' },
};

const getErrorMessage = (input) => {
  if (input.validity.valid) {
    return '';
  }
  if (input.validity.customError) {
    return input.validationMessage;   // the text we passed to setCustomValidity
  }
  const fieldMessages = MESSAGES[input.name] ?? {};
  for (const [flag, message] of Object.entries(fieldMessages)) {
    if (input.validity[flag]) {
      return message;
    }
  }
  return input.validationMessage;
};

// Shows or clears the message under one field. Returns true when the field is valid.
const showFieldError = (input) => {
  const message = getErrorMessage(input);
  document.getElementById(`${input.id}-error`).textContent = message;
  input.setAttribute('aria-invalid', String(message !== ''));
  return message === '';
};

// The custom rule. An empty confirm field is left to `required`.
const checkPasswordsMatch = () => {
  const mismatch = confirmPassword.value !== '' && confirmPassword.value !== password.value;
  confirmPassword.setCustomValidity(mismatch ? PASSWORD_MISMATCH : '');
};

form.addEventListener('input', () => {
  checkPasswordsMatch();
  // Once a field is showing an error, update it on every keystroke so it clears as soon as it is fixed.
  for (const field of fields) {
    if (field.getAttribute('aria-invalid') === 'true') {
      showFieldError(field);
    }
  }
});

// change fires when the user leaves a field they edited. Check it then, not on every keystroke,
// so nobody sees "Enter a valid email" after typing one letter.
form.addEventListener('change', (event) => {
  showFieldError(event.target);
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  checkPasswordsMatch();
  const validity = fields.map(showFieldError);
  const firstInvalid = fields.find((_, index) => !validity[index]);
  if (firstInvalid) {
    firstInvalid.focus();   // the screen reader reads its label and, through aria-describedby, its error
    return;
  }
  const data = new FormData(form);
  result.textContent = `Account created for ${data.get('email')}.`;
  form.reset();
});
```

The `min-height` on `.error` fixes a bug that is hard to spot. Without it, an empty error paragraph takes no space. A user fills in the last field and clicks the submit button; pressing the mouse button takes focus away from the field, which fires `change`, which shows an error, which pushes the submit button down. When the mouse button comes up, the pointer is no longer over the submit button, so the browser does not count it as a click, and nothing happens. Reserving the space keeps the button still.

The password message is built from `password.minLength`, the property for the `minlength` attribute, so the number lives in one place: the HTML.

</details>

## Exercise 6: Infinite scroll

Folder: `06-scroll/`, with `index.html` and `InfiniteScroll.js`. Also create `shared/HackerNews.js`; the checkpoint project reuses it. Lessons needed: 1.8, 3.1, 3.4, and Module 1 Exercise 5.

Show Hacker News top stories, loading more as the user scrolls. The API is the same as in Module 1:

- `https://hacker-news.firebaseio.com/v0/topstories.json` returns an array of about 500 story ids.
- `https://hacker-news.firebaseio.com/v0/item/{id}.json` returns one story, or `null` if it was deleted.

Requirements:

- Fetch the id list once. Load stories in pages of a named size (20), fetching each page's stories in parallel.
- An empty sentinel element after the list, watched by an `IntersectionObserver`, triggers the next page.
- Never start a second page while one is loading.
- Never show the same story twice.
- Each story is a link to its `url`, or to its Hacker News discussion page (`https://news.ycombinator.com/item?id={id}`) if it has no `url`, with its score and author.
- A failed page shows an error message and a "Try again" button that retries that page.
- When every story is shown, say so and stop observing.

`shared/HackerNews.js` holds the API calls: `fetchTopStoryIds(signal)`, `fetchItem(id, signal)`, and `getStoryUrl(story)`. The `signal` parameters are optional; Exercise 6 does not cancel anything, but the checkpoint project will.

Hints: keep the position of the next page in state (`nextIndex`) and slice the id array from there. A `isLoading` flag that you set before fetching and clear in `finally` prevents overlapping loads. A `Set` of ids already shown prevents duplicates. Use `rootMargin` so loading starts before the user reaches the bottom. The observer only reports changes: if the first page is not tall enough to push the sentinel off screen (try a very tall window), the sentinel stays visible, no change happens, and nothing else loads. Remember whether the sentinel is visible, and after each page finishes, load another if it still is.

*Done when:* scrolling loads more, a sentinel element triggers the load, duplicate stories never appear, a failed load (set throttling to "Offline," scroll, then go back online and press "Try again") recovers, and in a very tall window the page keeps loading until the sentinel is off screen.

<details>
<summary>Solution</summary>

`shared/HackerNews.js`:

```js
import { fetchJson } from './FetchJson.js';

const BASE_URL = 'https://hacker-news.firebaseio.com/v0';
const ITEM_PAGE_URL = 'https://news.ycombinator.com/item?id=';

// Resolves to an array of about 500 story ids, best first.
export const fetchTopStoryIds = (signal) => fetchJson(`${BASE_URL}/topstories.json`, { signal });

// Resolves to one story or comment, or null if the item was deleted.
export const fetchItem = (id, signal) => fetchJson(`${BASE_URL}/item/${id}.json`, { signal });

// Some stories (Ask HN, for example) have no url. Link to the discussion page instead.
export const getStoryUrl = (story) => story.url ?? `${ITEM_PAGE_URL}${story.id}`;
```

`06-scroll/index.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Top stories</title>
  <link rel="stylesheet" href="../shared/Base.css">
  <style>
    .stories li {
      margin-bottom: 0.75rem;
    }

    .meta {
      display: block;
      color: #555;
    }
  </style>
  <script type="module" src="InfiniteScroll.js"></script>
</head>
<body>
  <main>
    <h1>Hacker News top stories</h1>
    <ol class="stories" data-js="stories"></ol>
    <p data-js="status" role="status"></p>
    <button type="button" data-js="retry" hidden>Try again</button>
    <!-- Empty element after the list. When it scrolls into view, the next page loads. -->
    <div data-js="sentinel"></div>
  </main>
</body>
</html>
```

`06-scroll/InfiniteScroll.js`:

```js
import { fetchItem, fetchTopStoryIds, getStoryUrl } from '../shared/HackerNews.js';

const PAGE_SIZE = 20;
const PRELOAD_MARGIN = '200px';   // start loading when the sentinel is this close to the screen

const list = document.querySelector('[data-js="stories"]');
const status = document.querySelector('[data-js="status"]');
const retryButton = document.querySelector('[data-js="retry"]');
const sentinel = document.querySelector('[data-js="sentinel"]');

const state = {
  ids: [],                 // every top story id, fetched once
  nextIndex: 0,            // position in ids where the next page starts
  isLoading: false,        // true while a page is being fetched, so two loads never overlap
  isSentinelVisible: false,
  shownIds: new Set(),     // ids already on the page, so none is added twice
};

const createStoryItem = (story) => {
  const item = document.createElement('li');
  const link = document.createElement('a');
  link.href = getStoryUrl(story);
  link.textContent = story.title;
  const meta = document.createElement('span');
  meta.className = 'meta';
  meta.textContent = `${story.score} points by ${story.by}`;
  item.append(link, meta);
  return item;
};

const hasMore = () => state.ids.length === 0 || state.nextIndex < state.ids.length;

const loadNextPage = async () => {
  if (state.isLoading || !hasMore()) {
    return;
  }
  state.isLoading = true;
  status.textContent = 'Loading...';
  retryButton.hidden = true;
  try {
    if (state.ids.length === 0) {
      state.ids = await fetchTopStoryIds();
    }
    const pageIds = state.ids.slice(state.nextIndex, state.nextIndex + PAGE_SIZE);
    // Not pageIds.map(fetchItem): map also passes the index, which fetchItem would take as a signal.
    const stories = await Promise.all(pageIds.map((id) => fetchItem(id)));
    // The API returns null for a deleted item. Skip those and anything already shown.
    const newStories = stories.filter((story) => story !== null && !state.shownIds.has(story.id));
    for (const story of newStories) {
      state.shownIds.add(story.id);
    }
    list.append(...newStories.map(createStoryItem));
    state.nextIndex += pageIds.length;
    status.textContent = hasMore() ? '' : 'No more stories.';
  } catch (error) {
    status.textContent = `Could not load stories: ${error.message}`;
    retryButton.hidden = false;
  } finally {
    state.isLoading = false;
  }

  // The observer only reports changes. If one page was not enough to push the sentinel
  // off screen, no change happens and no event fires, so check again here.
  if (state.isSentinelVisible && hasMore() && retryButton.hidden) {
    await loadNextPage();
  }
};

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    state.isSentinelVisible = entry.isIntersecting;
    if (entry.isIntersecting) {
      loadNextPage();
    }
  }
}, { rootMargin: PRELOAD_MARGIN });

retryButton.addEventListener('click', loadNextPage);
observer.observe(sentinel);
```

</details>

## Exercise 7: Reflow experiment

Folder: `07-reflow/`, with `index.html` and `Reflow.js`. Lessons needed: 1.8, 3.3, 3.5, and the Performance panel section of Debugging skills.

This exercise measures the claims in lesson 3.3 so you do not have to take them on trust. The page has three buttons. Each one empties a list and then adds 5,000 `li` elements to it in a different way:

1. **One at a time**: `list.append(item)` inside the loop.
2. **With a fragment**: append each item to a `DocumentFragment`, then append the fragment to the list once.
3. **One at a time, reading layout**: the same as 1, but read `list.offsetHeight` after each append.

The page shows how long each took, including the layout and paint that happen after the code finishes.

Steps:

1. Build the page. Before you run it, write down in `notes/module-2.md` which of the three you expect to be fastest and slowest, and by roughly how much.
2. Click each button a few times and note the times.
3. Record each one in the Performance panel. Find the bars for the click event, your function, and the layout work.

Hints: to include the browser's own work in the time, wait for the next frame to be drawn before reading the clock. `requestAnimationFrame` calls you just before a frame is drawn, and a `setTimeout(..., 0)` from inside it runs just after. Wrap the two in a promise and `await` it. Start each run by emptying the list and waiting for a frame, so every run starts from the same place. Put the three methods in an object keyed by the buttons' `data-method` values, and use one delegated listener.

*Done when:* you can point at the difference in the flame chart and explain it. Specifically, in `notes/module-2.md`: what the times were; why methods 1 and 2 take about the same time; and why method 3 is many times slower, pointing at the purple layout bars and the "Forced reflow" warning in its recording.

<details>
<summary>Solution</summary>

`07-reflow/index.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Reflow experiment</title>
  <link rel="stylesheet" href="../shared/Base.css">
  <script type="module" src="Reflow.js"></script>
</head>
<body>
  <main>
    <h1>Reflow experiment</h1>
    <div data-js="methods">
      <button type="button" data-method="oneAtATime">Append one at a time</button>
      <button type="button" data-method="fragment">Append with a fragment</button>
      <button type="button" data-method="forcedLayout">Append one at a time, reading layout</button>
    </div>
    <p data-js="timing" role="status"></p>
    <ul data-js="list"></ul>
  </main>
</body>
</html>
```

`07-reflow/Reflow.js`:

```js
const ITEM_COUNT = 5000;

const methodButtons = document.querySelector('[data-js="methods"]');
const timing = document.querySelector('[data-js="timing"]');
const list = document.querySelector('[data-js="list"]');

const createItem = (index) => {
  const item = document.createElement('li');
  item.textContent = `Item ${index + 1}`;
  return item;
};

// The three ways of adding the same items. Keys match the buttons' data-method values.
const METHODS = {
  // Each append changes the live page, but nothing asks for layout, so the browser waits
  // and lays out the page once when the script finishes.
  oneAtATime: () => {
    for (let i = 0; i < ITEM_COUNT; i += 1) {
      list.append(createItem(i));
    }
  },

  // Build the items off the page, then insert them in one operation.
  fragment: () => {
    const fragment = new DocumentFragment();
    for (let i = 0; i < ITEM_COUNT; i += 1) {
      fragment.append(createItem(i));
    }
    list.append(fragment);
  },

  // Reading offsetHeight right after a change forces the browser to lay out the page
  // immediately so it can answer. Doing that after every append means 5,000 layouts.
  forcedLayout: () => {
    let height = 0;
    for (let i = 0; i < ITEM_COUNT; i += 1) {
      list.append(createItem(i));
      height = list.offsetHeight;
    }
    return height;
  },
};

// Resolves after the browser has laid out and painted the next frame.
const afterNextPaint = () => new Promise((resolve) => {
  requestAnimationFrame(() => setTimeout(resolve, 0));
});

const run = async (methodName) => {
  list.replaceChildren();
  await afterNextPaint();   // start every run from an empty, painted list
  const start = performance.now();
  METHODS[methodName]();
  await afterNextPaint();   // include the layout and paint the browser does afterward
  timing.textContent = `${methodName}: ${Math.round(performance.now() - start)} ms`;
};

methodButtons.addEventListener('click', (event) => {
  const button = event.target.closest('[data-method]');
  if (button) {
    run(button.dataset.method);
  }
});
```

What you should see (exact times depend on the computer; these are from an Apple-silicon Mac running Chrome):

| Method | Time |
|---|---|
| One at a time | about 50 ms |
| With a fragment | about 50 ms |
| One at a time, reading layout | about 1,200 to 1,400 ms |

A recording of each run, counted afterward, showed 2 layout events for method 1, 2 for method 2, and 5,001 for method 3.

Methods 1 and 2 are close because the browser does not lay out the page after each `append`. It waits until the code finishes and lays out all 5,000 items at once. In the flame chart, each shows one long yellow JavaScript bar followed by a purple layout bar.

Method 3 is more than twenty times slower. Each `offsetHeight` read asks for the list's current height, and the browser has to lay out the list to answer, so it does 5,000 layouts instead of one, each a little bigger than the last. In the flame chart, the yellow JavaScript bar has thousands of thin purple layout bars underneath it. DevTools marks them as forced reflows, and clicking one shows the line in `Reflow.js` that caused it.

The lesson: the number of DOM changes matters much less than whether you read layout between them.

</details>

## Checkpoint project: Headlines dashboard

Folder: `08-dashboard/`. Lessons needed: all of this module.

Build a single-page dashboard of Hacker News top stories with three regions: the story list, a detail panel, and a saved list.

**Story list**
- Load the top 30 stories (a named constant) when the page opens.
- Each story shows its title, score, number of comments (`descendants`), author, and time posted. (`time` is in seconds since 1970; `new Date` wants milliseconds.)
- A search box filters the loaded stories by title as the user types. It does not make new requests.
- A sort control orders them by score, by time (newest first), or by number of comments.
- Clicking a story's title shows it in the detail panel.
- Each story has a Save button that adds it to or removes it from the saved list, and shows whether it is saved.

**Detail panel**
- Shows the selected story's title, a link to the article, and its top five comments (a named constant). A story's comment ids are in its `kids` array. Skip comments that are deleted or dead (`deleted: true` or `dead: true`).
- Comment text from the API is HTML (`"It&#x27;s fast.<p>Second paragraph"`). Show it as plain text, keeping paragraph breaks, without putting it into `innerHTML`.
- Selecting a different story while comments are loading cancels the old request.
- Selecting a story moves focus to the detail panel's heading.

**Saved list**
- Shows saved stories as links, each with a Remove button.
- Persisted to `localStorage`. Store each saved story's id, title, and URL, so the list shows immediately on reload without waiting for the network.

**Overall**
- All state lives in one object. Each region has its own render function, and one `render` calls all three.
- Every change goes through one `setState(changes)` function that updates the state, saves the saved list when it changed, and renders.
- One delegated click listener per list.
- A failed story load shows an error and a "Try again" button. A failed comments load shows an error in the detail panel.

Hints:
- Reuse `shared/FetchJson.js`, `shared/HackerNews.js`, `shared/Storage.js`, and `shared/Focus.js`. Do not copy them.
- Split the code into files by job: `Dashboard.js` for state and events, `Render.js` for building the page from state, `Comments.js` for fetching and cleaning up comments.
- For the comment text, `new DOMParser().parseFromString(html, 'text/html')` builds a separate document from an HTML string. That document is never shown and its scripts never run, so reading `.body.textContent` from it is a safe way to turn HTML into text. Replace each `<p>` with two newlines first, and give the comment element `white-space: pre-line` in CSS so the newlines show.
- Put a `tabindex="-1"` on the detail heading so focus can be moved to it.
- Store the sort functions in an object keyed by the `select` option values.
- Build each Save button's accessible name from the title (`aria-label="Save {title}"`) and show its state with `aria-pressed`.

*Done when:* it works with the keyboard alone, handles network errors visibly (test with "Offline" throttling), never uses `innerHTML` with API data, and you have written down in `notes/module-2.md` three things that were tedious. Those three things are what React and TanStack Query will remove.

<details>
<summary>Solution</summary>

`08-dashboard/index.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Headlines dashboard</title>
  <link rel="stylesheet" href="../shared/Base.css">
  <style>
    body {
      max-width: 80rem;
    }

    .layout {
      display: grid;
      grid-template-columns: 2fr 2fr 1fr;
      gap: 1.5rem;
      align-items: start;
    }

    .controls {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: center;
    }

    .story {
      margin-bottom: 0.75rem;
    }

    .story-title {
      padding: 0;
      border: none;
      background: none;
      font: inherit;
      font-weight: bold;
      text-align: left;
      cursor: pointer;
    }

    .story-title[aria-current="true"] {
      text-decoration: underline;
    }

    .meta {
      display: block;
      color: #555;
    }

    [aria-pressed="true"]::before {
      content: "★ ";
    }

    .comment-text {
      white-space: pre-line;   /* show the line breaks htmlToText produces */
    }
  </style>
  <script type="module" src="Dashboard.js"></script>
</head>
<body>
  <header>
    <h1>Headlines</h1>
  </header>

  <main class="layout">
    <section aria-labelledby="stories-heading">
      <h2 id="stories-heading">Top stories</h2>
      <div class="controls">
        <label for="search">Filter by title</label>
        <input id="search" type="search" autocomplete="off">
        <label for="sort">Sort by</label>
        <select id="sort">
          <option value="score">Score</option>
          <option value="time">Newest</option>
          <option value="comments">Most comments</option>
        </select>
      </div>
      <p data-js="stories-status" role="status"></p>
      <button type="button" data-js="retry" hidden>Try again</button>
      <ol data-js="story-list"></ol>
    </section>

    <section aria-labelledby="detail-heading" data-js="detail"></section>

    <section aria-labelledby="saved-heading">
      <h2 id="saved-heading" tabindex="-1">Saved</h2>
      <ul data-js="saved-list"></ul>
    </section>
  </main>
</body>
</html>
```

`08-dashboard/Comments.js`:

```js
import { fetchItem } from '../shared/HackerNews.js';

// Fetch up to `limit` of a story's top-level comments, skipping deleted and removed ones.
export const fetchComments = async (story, limit, signal) => {
  const ids = (story.kids ?? []).slice(0, limit);
  const comments = await Promise.all(ids.map((id) => fetchItem(id, signal)));
  return comments.filter((comment) => comment !== null && !comment.deleted && !comment.dead);
};

// Comment text from the API is HTML. Convert it to plain text without putting it in the page.
// DOMParser builds a separate document that is never displayed and never runs scripts,
// so reading its textContent is safe even if the HTML contains something malicious.
export const htmlToText = (html) => {
  // The API separates paragraphs with <p>. Turn each into a blank line before removing tags.
  const withBreaks = html.replaceAll('<p>', '\n\n');
  return new DOMParser().parseFromString(withBreaks, 'text/html').body.textContent;
};
```

`08-dashboard/Render.js`:

```js
import { htmlToText } from './Comments.js';
import { replaceChildrenKeepingFocus } from '../shared/Focus.js';
import { getStoryUrl } from '../shared/HackerNews.js';

const MS_PER_SECOND = 1000;   // the API gives times in seconds; Date wants milliseconds

// One comparison function per option in the sort <select>. Keys match the option values.
const SORTS = {
  score: (a, b) => b.score - a.score,
  time: (a, b) => b.time - a.time,
  comments: (a, b) => (b.descendants ?? 0) - (a.descendants ?? 0),
};

const searchInput = document.querySelector('#search');
const storiesStatus = document.querySelector('[data-js="stories-status"]');
const retryButton = document.querySelector('[data-js="retry"]');
const storyList = document.querySelector('[data-js="story-list"]');
const detail = document.querySelector('[data-js="detail"]');
const savedHeading = document.querySelector('#saved-heading');
const savedList = document.querySelector('[data-js="saved-list"]');

// Small helper so the render functions read as a description of the markup.
const createElement = (tagName, properties = {}, children = []) => {
  const element = document.createElement(tagName);
  Object.assign(element, properties);
  element.append(...children);
  return element;
};

const isSaved = (state, id) => state.saved.some((story) => story.id === id);

const getVisibleStories = (state) => {
  const query = state.query.toLowerCase();
  return state.stories.items
    .filter((story) => story.title.toLowerCase().includes(query))
    .toSorted(SORTS[state.sortBy]);
};

const createStoryItem = (story, state) => {
  const selectButton = createElement('button', {
    type: 'button',
    id: `select-${story.id}`,
    className: 'story-title',
    textContent: story.title,
  });
  selectButton.dataset.action = 'select';
  selectButton.dataset.id = story.id;
  selectButton.setAttribute('aria-current', String(story.id === state.selectedId));

  const saveButton = createElement('button', { type: 'button', id: `save-${story.id}`, textContent: 'Save' });
  saveButton.dataset.action = 'toggle-save';
  saveButton.dataset.id = story.id;
  saveButton.setAttribute('aria-label', `Save ${story.title}`);
  saveButton.setAttribute('aria-pressed', String(isSaved(state, story.id)));

  const postedAt = new Date(story.time * MS_PER_SECOND).toLocaleString();
  const meta = createElement('span', {
    className: 'meta',
    textContent: `${story.score} points · ${story.descendants ?? 0} comments · ${story.by} · ${postedAt}`,
  });

  return createElement('li', { className: 'story' }, [selectButton, meta, saveButton]);
};

const STORY_STATUS_TEXT = {
  loading: () => 'Loading stories...',
  error: (state) => `Could not load stories: ${state.stories.error}`,
  ready: (state, visibleCount) => `Showing ${visibleCount} of ${state.stories.items.length} stories.`,
};

const renderStories = (state) => {
  const visible = getVisibleStories(state);
  storiesStatus.textContent = STORY_STATUS_TEXT[state.stories.status](state, visible.length);
  storiesStatus.classList.toggle('error', state.stories.status === 'error');
  retryButton.hidden = state.stories.status !== 'error';
  replaceChildrenKeepingFocus(storyList, visible.map((story) => createStoryItem(story, state)), searchInput);
};

const createComment = (comment) => createElement('li', {}, [
  createElement('p', { className: 'meta', textContent: comment.by }),
  createElement('p', { className: 'comment-text', textContent: htmlToText(comment.text ?? '') }),
]);

const createCommentsSection = (comments) => {
  if (comments.status === 'loading') {
    return createElement('p', { textContent: 'Loading comments...' });
  }
  if (comments.status === 'error') {
    return createElement('p', { className: 'error', textContent: `Could not load comments: ${comments.error}` });
  }
  if (comments.items.length === 0) {
    return createElement('p', { textContent: 'No comments yet.' });
  }
  return createElement('ol', {}, comments.items.map(createComment));
};

const renderDetail = (state) => {
  // tabindex -1 lets the code move focus here when a story is selected.
  const heading = createElement('h2', { id: 'detail-heading', tabIndex: -1 });
  const story = state.stories.items.find((item) => item.id === state.selectedId);
  if (story === undefined) {
    heading.textContent = 'Details';
    const hint = createElement('p', { textContent: 'Select a story to read its top comments.' });
    replaceChildrenKeepingFocus(detail, [heading, hint], searchInput);
    return;
  }
  heading.textContent = story.title;
  const link = createElement('a', { id: 'detail-link', href: getStoryUrl(story), textContent: 'Open the article' });
  const status = createElement('div', {}, [createCommentsSection(state.comments)]);
  status.setAttribute('aria-live', 'polite');   // announce when the comments arrive
  replaceChildrenKeepingFocus(detail, [heading, createElement('p', {}, [link]), status], searchInput);
};

const createSavedItem = (saved) => {
  const link = createElement('a', { id: `saved-link-${saved.id}`, href: saved.url, textContent: saved.title });
  const removeButton = createElement('button', { type: 'button', id: `unsave-${saved.id}`, textContent: 'Remove' });
  removeButton.dataset.action = 'toggle-save';
  removeButton.dataset.id = saved.id;
  removeButton.setAttribute('aria-label', `Remove ${saved.title}`);
  return createElement('li', {}, [link, ' ', removeButton]);
};

const renderSaved = (state) => {
  const items = state.saved.length === 0
    ? [createElement('li', { textContent: 'Nothing saved yet.' })]
    : state.saved.map(createSavedItem);
  replaceChildrenKeepingFocus(savedList, items, savedHeading);
};

// Redraw every region from state. Each region has its own function.
export const render = (state) => {
  renderStories(state);
  renderDetail(state);
  renderSaved(state);
};
```

`08-dashboard/Dashboard.js`:

```js
import { fetchComments } from './Comments.js';
import { render } from './Render.js';
import { isAbortError } from '../shared/FetchJson.js';
import { fetchItem, fetchTopStoryIds, getStoryUrl } from '../shared/HackerNews.js';
import { loadJson, saveJson } from '../shared/Storage.js';

const STORY_LIMIT = 30;
const COMMENT_LIMIT = 5;
const SAVED_KEY = 'module-2-saved-stories';

const searchInput = document.querySelector('#search');
const sortSelect = document.querySelector('#sort');
const retryButton = document.querySelector('[data-js="retry"]');
const storyList = document.querySelector('[data-js="story-list"]');
const savedList = document.querySelector('[data-js="saved-list"]');

// All page state lives in this one object.
const state = {
  stories: { status: 'loading', items: [], error: '' },
  query: '',
  sortBy: sortSelect.value,
  selectedId: null,
  comments: { status: 'idle', items: [], error: '' },
  saved: loadJson(SAVED_KEY, []),   // [{ id, title, url }], kept so the list shows without a fetch
};

let commentsController = null;   // cancels the previous comments request when another story is selected

const setState = (changes) => {
  Object.assign(state, changes);
  if ('saved' in changes) {
    saveJson(SAVED_KEY, state.saved);
  }
  render(state);
};

const findStory = (id) => state.stories.items.find((story) => story.id === id);

const loadStories = async () => {
  setState({ stories: { status: 'loading', items: [], error: '' } });
  try {
    const ids = await fetchTopStoryIds();
    const stories = await Promise.all(ids.slice(0, STORY_LIMIT).map((id) => fetchItem(id)));
    setState({ stories: { status: 'ready', items: stories.filter((story) => story !== null), error: '' } });
  } catch (error) {
    setState({ stories: { status: 'error', items: [], error: error.message } });
  }
};

const selectStory = async (id) => {
  commentsController?.abort();
  commentsController = new AbortController();
  const { signal } = commentsController;

  setState({ selectedId: id, comments: { status: 'loading', items: [], error: '' } });
  // Move focus to the detail panel so keyboard and screen reader users land on what they asked for.
  document.querySelector('#detail-heading').focus();

  try {
    const items = await fetchComments(findStory(id), COMMENT_LIMIT, signal);
    setState({ comments: { status: 'ready', items, error: '' } });
  } catch (error) {
    if (isAbortError(error)) {
      return;   // another story was selected; its request will update the panel
    }
    setState({ comments: { status: 'error', items: [], error: error.message } });
  }
};

const toggleSaved = (id) => {
  if (state.saved.some((story) => story.id === id)) {
    setState({ saved: state.saved.filter((story) => story.id !== id) });
    return;
  }
  const story = findStory(id);
  setState({ saved: [...state.saved, { id, title: story.title, url: getStoryUrl(story) }] });
};

// data-action values on buttons, and what each one does.
const ACTIONS = {
  'select': selectStory,
  'toggle-save': toggleSaved,
};

// One delegated click handler for every button in the story and saved lists.
const handleListClick = (event) => {
  const button = event.target.closest('[data-action]');
  if (button) {
    ACTIONS[button.dataset.action](Number(button.dataset.id));
  }
};

storyList.addEventListener('click', handleListClick);
savedList.addEventListener('click', handleListClick);
searchInput.addEventListener('input', () => setState({ query: searchInput.value.trim() }));
sortSelect.addEventListener('change', () => setState({ sortBy: sortSelect.value }));
retryButton.addEventListener('click', loadStories);

loadStories();
```

Things you probably found tedious, and what removes them later:

- **Building elements by hand.** Every story is a dozen lines of `createElement`, `textContent`, and `setAttribute`. React's JSX (Module 6) lets you write the markup directly, with values filled in safely.
- **Restoring focus after every render.** React updates only the elements that changed, so the focused button is never replaced and focus stays put.
- **Tracking loading, error, and cancellation for every request.** The `status`, `error`, and `AbortController` code repeats for stories and comments. TanStack Query (Module 7) does this for every request, and adds caching, so reselecting a story shows its comments instantly.
- **Keeping data attributes and handlers in step.** `data-action` strings in `Render.js` have to match keys in `Dashboard.js`. In React, the handler is attached directly to the element that triggers it.

</details>

---

# Glossary

- **Accessibility.** Building pages that disabled people can use. Often written a11y.
- **Accessibility tree.** The browser's simplified version of the page, listing each element's role, name, and state, which assistive technology reads.
- **API.** Application Programming Interface: the functions and properties some code offers for other code to use. Both the browser's built-in features and a web service such as Open Library have one.
- **ARIA.** Attributes (`role`, `aria-*`) that change what the accessibility tree reports. They add no behavior.
- **Assistive technology.** Software or hardware that helps disabled people use a computer, such as a screen reader.
- **Attribute.** A name and value written in an HTML tag, such as `href="..."`. Compare **property**.
- **Bubbling.** An event moving up from the element where it happened through each ancestor.
- **Capture phase.** The part of an event's journey from `window` down to the target, before bubbling.
- **CORS.** Cross-Origin Resource Sharing: response headers with which a server allows pages from other origins to read its responses.
- **DOM.** Document Object Model: the tree of objects the browser builds from HTML, which JavaScript reads and changes.
- **DocumentFragment.** A container for nodes that is not on the page; appending it moves its children in one operation.
- **Element.** A node made from an HTML tag, such as a `p` or `button`.
- **Event.** The browser's notice that something happened, delivered to listeners as an event object.
- **Event delegation.** One listener on a parent handling events for its children, using `event.target` to find which child.
- **Focus.** The element that receives keyboard input. Only one at a time.
- **Focus trap.** Keeping Tab and Shift+Tab inside one part of the page, such as an open modal.
- **Forced synchronous layout.** Layout done immediately because code read a size or position after changing the page. Also called forced reflow.
- **Frame.** One redraw of the screen, typically 60 per second.
- **Layout.** The browser working out the size and position of every box. Also called reflow.
- **Listener.** A function registered to run when an event happens. Also called a handler.
- **Live region.** An element whose text changes are announced by screen readers (`aria-live`, or `role="status"`).
- **localhost.** The name a computer uses for itself.
- **Modal.** A dialog on top of the page that must be dealt with before returning to the page.
- **Node.** Any object in the DOM tree: an element, a run of text, the document itself.
- **NodeList.** The array-like result of `querySelectorAll`. Static: it does not update.
- **Observer.** An object that watches something and calls your function when it changes, such as `IntersectionObserver`.
- **Origin.** Protocol, host, and port together, such as `http://localhost:3000`.
- **Paint.** The browser drawing pixels after layout.
- **Port.** A number identifying which program on a computer should receive a network request.
- **Property.** A field on the JavaScript object for an element, such as `input.value`. Compare **attribute**.
- **Render function.** A function that builds part of the page from state, completely, each time it runs.
- **Role.** What kind of thing an element is, as reported to assistive technology: button, link, heading, tab, dialog.
- **Roving tabindex.** Giving only one item in a group `tabindex="0"` and the rest `tabindex="-1"`, so Tab enters the group once and arrow keys move within it.
- **Same-origin policy.** The browser rule that a page can only read responses from its own origin unless CORS allows it.
- **Screen reader.** Software that reads the page aloud and lets the user move around it with the keyboard. VoiceOver is the one built into macOS.
- **Selector.** A pattern that matches elements, used in CSS and in `querySelector`.
- **Semantic element.** An HTML element whose name says what its content is, such as `nav` or `button`.
- **Sentinel.** An empty element placed after a list so an observer can tell when the user reaches the end.
- **State.** The data a page is built from, kept in one JavaScript object.
- **Target.** The element where an event happened (`event.target`). The element whose listener is running is `event.currentTarget`.
- **Viewport.** The visible part of the page in the browser window.
- **Web server.** A program that replies to browser requests with files.
- **XSS.** Cross-site scripting: someone else's script running on your page, usually because untrusted text was put into `innerHTML`.

---

# Self-check

Answer without running code, then check.

1. Why does a `<script>` without `defer` or `type="module"` in the `<head>` fail to find elements in the `<body>`?
2. A user types `Grace` into `<input id="name" value="Ada">`. What do `input.value` and `input.getAttribute('value')` return?
3. Why is `element.innerHTML = comment.text` dangerous, and what do you write instead?
4. `<li data-story-id="42">`. How do you read `42` in JavaScript, and what type is it?
5. You click a `span` inside a `button` that has a click listener. What are `event.target` and `event.currentTarget`?
6. Give two reasons to use event delegation for a list instead of a listener on every item.
7. What is the difference between `preventDefault()` and `stopPropagation()`, and which do you call in a form's `submit` listener?
8. What do `tabindex="0"` and `tabindex="-1"` each do? When would you use `-1`?
9. A form field has no `name` attribute. What happens to its value in `new FormData(form)`?
10. What does `localStorage.getItem('todos')` return if nothing was ever stored under that key, and what does `JSON.parse` do with that?
11. Your page on `http://localhost:3000` fetches from an API and the Console shows "blocked by CORS policy." Is the problem in your code? Where is the fix?
12. Why is a loop that appends an item and then reads `offsetHeight` slow, when a loop that only appends is not?
13. Why does re-rendering a list with `replaceChildren` cause a problem for keyboard users, and how do you fix it?
14. A loading message changes to "12 books found." What makes a screen reader announce the change?

<details>
<summary>Answers</summary>

1. A plain script runs as soon as the browser reaches it, before the rest of the HTML has been read, so the body's elements do not exist yet and `querySelector` returns `null`. `defer` and `type="module"` wait until the whole DOM is built.
2. `'Grace'` and `'Ada'`. The property is the current value; the attribute is the starting value written in the HTML.
3. The browser turns the string into elements. If it contains something like `<img src="x" onerror="...">`, that code runs with full access to the page (cross-site scripting). Use `textContent`, or build elements with `createElement` and set their text with `textContent`.
4. `element.dataset.storyId`. It is the string `'42'`; use `Number(...)` to get a number.
5. `event.target` is the `span` (where the click happened). `event.currentTarget` is the `button` (where the listener is).
6. It works for items added after the listener was attached, including after every re-render. And it is one listener instead of one per item.
7. `preventDefault` cancels the browser's own action, such as reloading the page on submit. `stopPropagation` stops ancestors' listeners from seeing the event. Call `preventDefault` in a submit listener; `stopPropagation` is almost never needed.
8. `0` makes an element focusable and puts it in the Tab order. `-1` makes it focusable only from code with `focus()`. Use `-1` for something you move focus to programmatically, such as a heading or a dialog, or for the unselected tabs in a roving tabindex.
9. It is left out. `FormData` only includes fields with a `name`.
10. `null`. `JSON.parse(null)` returns `null`, which breaks code expecting an array. That is why `loadJson` takes a fallback.
11. No. The server did not send an `Access-Control-Allow-Origin` header that allows your origin. The fix is on the server, or in a server of your own that makes the request for you.
12. Reading `offsetHeight` after a change forces the browser to lay out the page right then to give a correct answer, so the loop causes one layout per item. Without the read, the browser waits and does one layout after the loop.
13. Replacing the list removes the element that had focus, and focus moves to `body`, so the user's next Tab starts from the top of the page. Give each focusable element a stable id, note the focused id before replacing, and focus the new element with that id afterward, or a fallback if it is gone. `shared/Focus.js` does this.
14. The message element is a live region (`role="status"` or `aria-live="polite"`) that was already on the page before its text changed.

</details>

---

# Resources

- MDN, "Introduction to the DOM": https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction. Read after 1.4.
- MDN, "Introduction to events": https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events. Read after 2.2.
- MDN, "Client-side form validation": https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation. Read after 2.5.
- The Modern JavaScript Tutorial, Part 2: Browser: Document, Events, Forms: https://javascript.info. The chapters "Document," "Introduction to Events," and "Forms, controls" cover this module's first two weeks in more depth.
- ARIA Authoring Practices Guide, Patterns: https://www.w3.org/WAI/ARIA/apg/patterns/. The "Tabs" and "Dialog (Modal)" pages describe exactly what Exercises 2 and 3 build, including every expected key.
- web.dev, Learn Accessibility: https://web.dev/learn/accessibility. A short course; the chapters on focus, ARIA, and forms match lesson 3.6.
- Chrome DevTools documentation: https://developer.chrome.com/docs/devtools. The "Analyze runtime performance" tutorial walks through the Performance panel before Exercise 7.
- Apple, VoiceOver User Guide for Mac: https://support.apple.com/guide/voiceover/welcome/mac
- Hacker News API: https://github.com/HackerNews/API. Open Library search API: https://openlibrary.org/dev/docs/api/search
