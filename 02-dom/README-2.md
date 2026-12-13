# Module 2: Exercises, broken down

This file goes with [README.md](README.md). The lessons and the solutions stay in the original. Here, each exercise is split into small stages you can finish and check one at a time.

How to use it:

- Do the stages in order. Each one builds on the one before.
- Each stage has a **Goal**, the **Lessons** it needs, the **Steps**, some **Hints**, and a **Check**. Do not start the next stage until the check passes.
- There is no solution code here. When you are stuck, re-read the lesson linked in that stage first. The full solution is still collapsed under the exercise in [README.md](README.md).
- Commit after any stage that works. Small commits make it easy to go back when a later stage breaks something.

## Contents

- [Exercise 1: To-do list](#exercise-1-to-do-list)
- [Exercise 2: Tabs component](#exercise-2-tabs-component)

---

## Exercise 1: To-do list

Folder: `01-todo/`, with `index.html` and `TodoList.js`.

### The big picture

You are building one page with four parts:

```
┌────────────────────────────────────┐
│ New item [______________] [Add]    │  ← a form
│                                    │
│ Show: [All] [Active] [Done]        │  ← filter buttons
│                                    │
│ ☐ Buy milk                [Delete] │  ← the list
│ ☑ Walk the dog            [Delete] │
│                                    │
│ 1 item left                        │  ← the count
└────────────────────────────────────┘
```

All four parts are drawn from **one JavaScript object**, the state. This is the State, Render, Update pattern from [3.2 State and render](README.md#32-state-and-render). If that lesson is not clear yet, re-read it before you start. The whole exercise is practice for that one idea:

1. **State** holds the data: the items and the current filter.
2. **Render** draws the page from the state. It always redraws all of it.
3. **Update**: when the user does something, change the state, save it, and call render. Event handlers never change the DOM themselves.

### Requirements the original leaves unstated

The original exercise assumes these things without saying so. Each one is covered in a stage below.

| Unstated requirement | Why it matters | Stage |
|---|---|---|
| The page must be served from a local server, not opened as a file | `type="module"` scripts and `crypto.randomUUID()` do not work on `file://` pages | 0 |
| You write the HTML yourself: form, filter buttons, an empty list, a count paragraph | The exercise only describes behaviour | 1 |
| Buttons that are not the form's submit button need `type="button"` | Inside or near a form, a button without a type can submit it | 1, 2 |
| Done items look different, for example struck through | The user has to see which items are done | 1 |
| The count paragraph gets `aria-live="polite"` | Screen reader users hear the count change | 1 |
| Every focusable element in a list item gets a stable `id` built from the item's id. That means the delete button too, not only the checkbox | `shared/Focus.js` finds the element to refocus by `id`. Without an id it cannot | 2, 8 |
| Text from the user is set with `textContent`, never `innerHTML` | This is what the `<img src=x onerror=alert(1)>` check tests | 2 |
| Text is trimmed before the "blank" check, and the field is cleared after adding | `"   "` counts as blank | 3 |
| You change the items array by making a new one (`map`, `filter`, spread), not by editing it in place | Keeps every change going through `update` | 3, 4 |
| The count shows items left to do across all items, not only the visible ones | With the Done filter on, the list shows done items but the count is still about active items | 5 |
| The filter buttons get their own listener, separate from the list's two | The "one `change` and one `click` listener" rule is about the list only | 6 |
| Only the items array is saved. The filter goes back to "All" on reload | The original solution saves `state.todos` only. Saving the filter too is fine if you want it | 7 |
| You need a storage key, a string such as `'module-2-todos'` | `loadJson` and `saveJson` both take one | 7 |
| When the focused item disappears, focus goes to the text input | This is the `fallback` argument of `replaceChildrenKeepingFocus` | 8 |

---

### Stage 0: Setup

**Goal:** an empty page that loads your script, served from a local server.

**Lessons:** [1.1 Serving a page](README.md#11-serving-a-page), [1.9 Scripts](README.md#19-scripts)

**Steps:**

1. Make sure `shared/Base.css`, `shared/Storage.js`, and `shared/Focus.js` exist. They are built in lessons 1.3, 2.6, and 3.2.
2. Start with an `index.html` containing only the page skeleton (doctype, `lang`, charset, viewport, title), the link to `../shared/Base.css`, and a `<script type="module">` pointing at `TodoList.js`.
3. Put one `console.log('TodoList.js loaded')` in `TodoList.js`.
4. Serve the `02-dom` folder the way lesson 1.1 shows, and open the page through `http://localhost:...`.

**Check:** the console shows your message, with no red errors. In the console, `crypto.randomUUID()` returns a long string. If it says `crypto.randomUUID is not a function`, you are not on `localhost`.

---

### Stage 1: The HTML, with no JavaScript yet

**Goal:** the page looks right, even though nothing works.

**Lessons:** [1.2 HTML](README.md#12-html), [1.3 Enough CSS](README.md#13-enough-css), [2.5 Forms](README.md#25-forms) (the "Labels" part), [3.6 Accessibility](README.md#36-accessibility) (ARIA, live regions)

**Steps.** Inside a `main`, add:

1. A heading.
2. A **form** containing a `label`, a text `input` (give it a `name`, so you can reach it with `form.elements`), and a submit button that says Add.
3. A group of three **filter buttons**: All, Active, Done. A `fieldset` with a `legend` is a good wrapper. Each button needs:
   - `type="button"`
   - a `data-filter` attribute naming its filter: `all`, `active`, or `done`
   - `aria-pressed`, set to `"true"` on All and `"false"` on the others for now
4. An empty **`ul`** for the items.
5. An empty **`p`** for the count, with `aria-live="polite"`.
6. A `data-js="..."` hook on each element your JavaScript will need to find: the form, the filter group, the list, and the count. See [Hooks for JavaScript](README.md#hooks-for-javascript).
7. A little CSS in a `<style>` block: remove the list bullets, put each item's parts in a row, and add a class for done items that strikes through the text.

**Hints:**

- Check that the `label`'s `for` matches the input's `id`.
- You can test your "done" style now. Type a fake `<li>` into the `ul` by hand, add your done class to it, and look. Delete it afterwards.

**Check:** the page shows the form, three buttons, and nothing else. Clicking the label puts the cursor in the input. Pressing Tab moves through the input, Add, All, Active, and Done, with a visible outline on each.

---

### Stage 2: State and render, with fake data

**Goal:** items in a state object appear on the page. Nothing is clickable yet.

**Lessons:** [1.5 Selecting elements](README.md#15-selecting-elements), [1.6 Reading and writing elements](README.md#16-reading-and-writing-elements), [1.8 Creating and removing elements](README.md#18-creating-and-removing-elements), [3.2 State and render](README.md#32-state-and-render)

**Steps:**

1. At the top of `TodoList.js`, select the elements you hooked in Stage 1 and store them in `const`s.
2. Make a `state` object with two fields: `todos`, an array, and `filter`, a string set to `'all'`. For now, fill `todos` with two or three hard-coded items shaped like `{ id, text, done }`. Make one of them done. Plain ids like `'a'` and `'b'` are fine for now.
3. Write a function that takes **one** todo and returns **one** `li` element. The `li` contains:
   - a checkbox, `checked` when the todo is done
   - a `label` showing the text, connected to the checkbox with `id` and `for` (in JavaScript the `for` property is `htmlFor`)
   - a Delete button with `type="button"`

   Also:
   - Put the todo's id on the `li` with a `data-` attribute. Stage 4 uses it to find which item was clicked.
   - Mark the checkbox and the button with what they do, for example `data-action="toggle"` and `data-action="delete"`.
   - Give **both** the checkbox and the button an `id` built from the todo's id, such as `toggle-${todo.id}` and `delete-${todo.id}`. Stage 8 needs this.
   - Give the button an `aria-label` that includes the item's text, such as "Delete Buy milk".
   - Add your done class to the `li` when the todo is done.
4. Write `render`. For now it maps `state.todos` through your function from step 3 and puts the results in the list with `replaceChildren`.
5. Call `render()` once at the bottom of the file.

**Hints:**

- Set the label's text with `textContent`. See [why not `innerHTML`](README.md#html-innerhtml-and-why-you-will-not-use-it-with-data).
- An `id` cannot be just a number at the start, and two elements cannot share one. Prefixes like `toggle-` and `delete-` fix both problems.

**Check:** your fake items appear, and the done one is struck through. In the Elements panel, each `li` has its `data-` id, and each checkbox and button has its own `id`. Clicking an item's text ticks its checkbox. (The tick is not saved anywhere yet. That is expected.)

---

### Stage 3: Adding items

**Goal:** typing text and pressing Enter, or clicking Add, adds an item.

**Lessons:** [2.1 Events](README.md#21-events), [2.3 preventDefault and stopPropagation](README.md#23-preventdefault-and-stoppropagation), [2.5 Forms](README.md#25-forms) (Submitting)

**Steps:**

1. Write the `update(changes)` function from lesson 3.2: copy the changes into state, then call `render`.
2. Listen for `submit` on the form, not `click` on the button and not `keydown` on the input. One `submit` listener handles both Enter and the Add button.
3. In the handler: stop the page from reloading, read the input's value, trim it, and stop if it is empty.
4. Build a new todo `{ id, text, done: false }` with `crypto.randomUUID()` as the id.
5. Call `update` with a **new** array that has the old todos plus the new one. Do not `push` onto `state.todos`.
6. Clear the form.
7. Now that adding works, empty the hard-coded array from Stage 2.

**Hints:**

- If the page flashes and your item disappears, the form submitted for real. Look at step 3 again.
- Why a new array and not `push`? Every change then goes through `update`, which is the one place that saves and renders. Stage 7 depends on this.

**Check:**

- Enter adds an item, and clicking Add adds an item.
- An empty field, or only spaces, adds nothing.
- The field is empty after adding.
- **Security check:** add an item whose text is `<img src=x onerror=alert(1)>`. It should show as that literal text, and no alert should appear.

---

### Stage 4: Toggling and deleting, with event delegation

**Goal:** the checkboxes and Delete buttons work, using two listeners on the `ul` and none on the items.

**Lessons:** [2.2 Bubbling and event delegation](README.md#22-bubbling-and-event-delegation), [`event.target` and `event.currentTarget`](README.md#eventtarget-and-eventcurrenttarget)

**Why delegation:** render rebuilds every `li` each time. Listeners attached to the old elements would be thrown away with them. A listener on the `ul` survives because the `ul` itself is never replaced, and it hears events from every child through bubbling.

**Steps:**

1. Add a **`change`** listener on the list. If the element that changed is a toggle checkbox, find its `li`, read the todo id from it, and toggle that todo.
2. Add a **`click`** listener on the list. If the click was on (or inside) a delete button, find its `li`, read the id, and delete that todo.
3. Write toggle and delete as small functions that each call `update` with a new array:
   - Toggle: `map` over the todos, and return a copy with `done` flipped for the matching id.
   - Delete: `filter` out the matching id.

**Hints:**

- `element.closest('li')` walks up from any element to its `li`.
- For the click listener, use `event.target.closest('[data-action="delete"]')`. The lesson explains why plain `event.target` is not enough.
- Read whether an item is done from **state**, not from `checkbox.checked`. The solution's closing note in README.md explains why.

**Check:**

- Ticking a box strikes the item through, and unticking removes the strike.
- Delete removes the right item.
- In the Elements panel, select the `ul` and open the **Event Listeners** tab. You should see `change` and `click`. Select an `li`, checkbox, or button and untick "Ancestors". It should have no listeners of its own.

---

### Stage 5: The count

**Goal:** the paragraph under the list says how many items are left to do.

**Lessons:** [3.2 State and render](README.md#32-state-and-render)

**Steps:**

1. In `render`, count the todos that are **not** done and set the paragraph's text.
2. Get the plural right: "1 item left", but "0 items left" and "2 items left".

**Hint:** do this inside `render`, not in the toggle, delete, or add handlers. Because render runs after every change, the count can never be out of date.

**Check:** adding, toggling, and deleting all update the count straight away.

---

### Stage 6: Filters

**Goal:** All, Active, and Done change which items are shown, and the pressed button looks pressed.

**Lessons:** [2.2 Bubbling and event delegation](README.md#22-bubbling-and-event-delegation), [3.6 Accessibility](README.md#36-accessibility) (ARIA: `aria-pressed`), and Module 1's lookup tables

**Steps:**

1. Make a lookup object with one key per filter name. Each value is a function that takes a todo and returns `true` when it should be shown. The keys must match your `data-filter` values exactly.
2. In `render`, filter `state.todos` through the current filter's function **before** building the `li`s.
3. Also in `render`, loop over the filter buttons and set each one's `aria-pressed` to `"true"` if it is the current filter and `"false"` if not.
4. Add one `click` listener on the filter group. Find the clicked filter button, read its `data-filter`, and call `update` with the new filter.

**Hints:**

- `aria-pressed` must be the **string** `"true"` or `"false"`, not a boolean.
- Your Stage 1 CSS, or Base.css, can style `[aria-pressed="true"]` so the active button is visible. Then the same attribute serves both the screen reader and the eye.
- The count from Stage 5 should still use **all** todos, not the filtered ones. Your lookup object's `active` function is handy for it.

**Check:**

- Each filter shows the right items.
- Ticking an item while on Active makes it disappear from view.
- In the Elements panel, only one button at a time has `aria-pressed="true"`.
- The count does not change when you switch filters.

---

### Stage 7: Saving with localStorage

**Goal:** reloading the page keeps your items.

**Lessons:** [2.6 localStorage and sessionStorage](README.md#26-localstorage-and-sessionstorage)

**Steps:**

1. Import `loadJson` and `saveJson` from `../shared/Storage.js`.
2. Choose a storage key string and store it in a `const`.
3. When you create `state`, set `todos` to `loadJson(yourKey, [])` instead of `[]`. The `[]` is the fallback for a first visit.
4. In `update`, save `state.todos` before calling `render`.

**Hint:** because every change already goes through `update` (Stages 3 and 4), saving takes one line in one place. If you find you need to save in several places, something is changing state without going through `update`.

**Check:**

- Add, toggle, and delete some items, then reload. Everything is as you left it, and the filter is back on All.
- DevTools → **Application** → Local Storage → `http://localhost:...` shows your key with a JSON array as its value.
- Delete that key in DevTools and reload. The page starts empty with no errors.

---

### Stage 8: Keeping keyboard focus

**Goal:** a keyboard user does not lose their place when render rebuilds the list.

**Lessons:** [2.4 The keyboard and focus](README.md#24-the-keyboard-and-focus), [Re-rendering and focus](README.md#re-rendering-and-focus), [Testing with the keyboard](README.md#testing-with-the-keyboard)

**First, see the problem.** Before changing anything, put the mouse aside. Tab to an item's checkbox and press Space. Then press Tab once. Focus jumps back to the top of the page, because render replaced the checkbox you were on.

**Steps:**

1. Import `replaceChildrenKeepingFocus` from `../shared/Focus.js`.
2. In `render`, use it instead of `list.replaceChildren(...)`. It takes the container, an **array** of new children, and a fallback element. Use the text input as the fallback.

**How it works:** before replacing, it remembers the `id` of the focused element. Afterwards it focuses the new element with the same id. This is why you gave the checkbox and the delete button ids in Stage 2. If no element has that id any more, for example because you just deleted that item, focus goes to the fallback.

**Check (keyboard only):**

- Tab to a checkbox and press Space. Focus stays on that same checkbox.
- Tab to a Delete button and press Enter. The item goes, and focus moves to the text input.
- On the Active filter, tick an item with Space. The item disappears from view, and focus moves to the text input.

---

### Final check

These are the original "Done when" conditions, plus the requirements, as a checklist:

- [ ] Add with Enter and with the Add button. Blank text is ignored.
- [ ] Toggle done and not done. Delete.
- [ ] All, Active, and Done filters work, and `aria-pressed` shows the active filter.
- [ ] The count shows the number of items left to do, across all items.
- [ ] Reloading keeps the items.
- [ ] `state` is one object: `{ todos: [{ id, text, done }, ...], filter }`.
- [ ] There is exactly **one** `render` function, and it draws the list, the filter buttons, and the count.
- [ ] The list has one `change` listener and one `click` listener, and no item has its own listener.
- [ ] Items are saved with `shared/Storage.js`.
- [ ] Focus is kept after toggling with Space and moves to the input after deleting with Enter (`shared/Focus.js`).
- [ ] `<img src=x onerror=alert(1)>` shows as text, with no alert.
- [ ] Nothing in your handlers reads data back out of the DOM, such as `checkbox.checked` or a label's text.

When every box is ticked, compare your code with the solution in [README.md](README.md#exercise-1-to-do-list). Differences in naming and order are fine. Look for differences in **approach**, and work out why the solution did it that way.

---

## Exercise 2: Tabs component

Folder: `02-tabs/`, with `index.html` and `Tabs.js`.

### The big picture

You are building one component: a row of tabs, and under it one visible panel.

```
┌──────────────────────────────────────┐
│ [ News ] [ Sports ] [ Weather ]      │  ← the tablist (three tab buttons)
│──────────────────────────────────────│
│ City council approves the new        │  ← the one visible panel
│ transit budget.                      │     (the other two are hidden)
└──────────────────────────────────────┘
```

This exercise is mostly about the **keyboard** and **ARIA**, not about data. It follows the ARIA "tabs" pattern, which is a fixed recipe of roles, attributes, and keys that screen readers and keyboard users already expect.

Three ideas carry the whole exercise:

1. **The ARIA attributes describe the component.** `role="tablist"`, `role="tab"`, and `role="tabpanel"` say what each part is. `aria-selected`, `aria-controls`, and `aria-labelledby` say how they connect and which tab is chosen. ARIA adds no behaviour: you write all of it. See [ARIA](README.md#aria).
2. **One function changes the selection.** `selectTab(tab)` updates every tab and every panel. The click handler and the key handler only work out *which* tab to pass to it.
3. **Roving tabindex.** Only the selected tab is in the Tab order (`tabindex="0"`). The others are `tabindex="-1"`: the arrow keys reach them, the Tab key skips them. So a keyboard user presses Tab once to get into the strip, arrows to choose, and Tab once more to get into the panel.

**How this differs from Exercise 1:** there is no `state` object and no `render`. Here the selection *is* the `aria-selected` attributes. There is no data to save or redraw, and nothing is created or removed. The elements stay on the page the whole time and only their attributes change. That is a reasonable choice for a small widget like this. Once there is real data, go back to the Exercise 1 pattern.

### Requirements the original leaves unstated

| Unstated requirement | Why it matters | Stage |
|---|---|---|
| The page is served from a local server | `type="module"` scripts do not load from `file://` pages | 0 |
| You write all the HTML yourself, three tabs and three panels, with real text in each panel | The exercise only lists the attributes | 1 |
| The HTML starts already in the "first tab selected" state: the right `aria-selected`, `tabindex`, and `hidden` values on every element | The page is correct before the JavaScript runs, and nothing flickers when it does | 1 |
| Every tab and every panel has an `id`, and each id is unique on the whole page | `aria-controls` and `aria-labelledby` point at ids. A second tab component on the page needs different ids | 1, 7 |
| Tab buttons have `type="button"` | Same habit as Exercise 1: a button with no type can submit a form | 1 |
| The tabs are **direct children** of the `tablist` element. Do not wrap each one in a `li` or `div` | The screen reader counts the tabs inside the tablist to say "2 of 3". Wrappers can break that count | 1, 8 |
| The selected tab looks different in more than colour, for example bold text or a border | Rule 7 in [3.6](README.md#the-rules-for-every-page-in-this-course): colour is never the only signal | 2 |
| The selected style comes from `[aria-selected="true"]` in CSS, not from an extra class | One attribute then drives both the screen reader and the look, so they cannot disagree | 2 |
| No CSS rule gives the panels a `display` value | A `display` rule beats the `hidden` attribute, so hidden panels would still show. See [Showing and hiding](README.md#showing-and-hiding-hidden) | 2 |
| Elements are looked up **inside the container**, not in the whole `document`. The panel lookup by id is the one exception | Then two components on one page cannot grab each other's tabs | 3, 7 |
| The tabs go into a real array, not a NodeList | You need `indexOf` to find the current tab, and a NodeList does not have it. See [NodeList](README.md#nodelist) | 3 |
| Each tab finds its panel through its `aria-controls` value, not by position | The HTML is then the only place the tab-to-panel link is written | 4 |
| `aria-selected` is set to the **string** `"true"` or `"false"` | Same as `aria-pressed` in Exercise 1 | 4 |
| `selectTab` moves focus to the chosen tab, even after a click | In Safari and Firefox on a Mac, clicking a button does not focus it. Without the `focus()` call, the arrow keys would not work after a click | 4 |
| One `click` listener and one `keydown` listener per component, both on the tablist | Event delegation again, this time on the tablist | 5, 6 |
| `preventDefault()` is called **only** for the keys you handle | Call it for every key and the Tab key stops working, so the user is trapped in the strip | 6 |
| A key press that does not come from a tab is ignored | The handler then never runs with a bad index | 6 |
| Up and Down Arrow do nothing | This strip is horizontal. The ARIA pattern uses Left and Right for horizontal tabs | 6 |
| Arrowing to a tab selects it straight away ("automatic activation") | This is the original's choice. Read the note under the solution for when not to do it | 6 |
| The panel's `tabindex="0"` is there because the panel holds no buttons or links of its own | Without it, Tab would jump past the panel text to whatever comes after it | 1, 8 |

---

### Stage 0: Setup

**Goal:** an empty page in `02-tabs/` that loads your script.

**Lessons:** [1.1 Serving a page](README.md#11-serving-a-page), [1.9 Scripts](README.md#19-scripts)

**Steps:**

1. Make the `02-tabs/` folder next to `01-todo/`.
2. Make `index.html` from the scratch page: change the title, keep the link to `../shared/Base.css`, and point a `<script type="module">` at `Tabs.js`.
3. Put one `console.log('Tabs.js loaded')` in `Tabs.js`.
4. Serve the `02-dom` folder and open `http://localhost:.../02-tabs/`.

**Check:** the console shows your message, with no red errors.

---

### Stage 1: The HTML, with all the ARIA and no JavaScript

**Goal:** the markup is complete and already shows the first tab as selected. Nothing reacts to clicks yet.

**Lessons:** [1.2 HTML](README.md#12-html), [2.4 The keyboard and focus](README.md#24-the-keyboard-and-focus) (the `tabindex` table), [3.6 Accessibility](README.md#36-accessibility) (ARIA)

**Steps.** Inside a `main`, add a heading, then:

1. A wrapper `div` with `data-js="tabs"`. The JavaScript finds the component through this.
2. Inside it, a `div` with `role="tablist"` and an `aria-label` naming the group, for example "Sections".
3. Inside the tablist, three `button`s, each with:
   - `type="button"` and `role="tab"`
   - its own `id`, such as `tab-news`
   - `aria-controls` set to its panel's id, such as `panel-news`
   - `aria-selected`: `"true"` on the first tab, `"false"` on the other two
   - `tabindex="-1"` on the second and third tabs only. The first needs no `tabindex`, because a button is in the Tab order already.
4. After the tablist (still inside the wrapper), three panels. A `section` is a good element. Each panel has:
   - `role="tabpanel"`
   - its own `id`, the one its tab's `aria-controls` names
   - `aria-labelledby` set to its tab's id. This gives the panel its name.
   - `tabindex="0"`
   - a sentence or two of content
   - `hidden` on the second and third panels

**Hints:**

- Draw the links on paper before you type: tab `id` → panel `aria-labelledby`, and tab `aria-controls` → panel `id`. Each tab and panel pair points at each other.
- Keep the three buttons as direct children of the tablist (see the requirements table).

**Check:**

- Only the first panel's text is visible.
- Press Tab from the top of the page. Focus goes to the first tab, and the next Tab goes into the panel. The second and third tabs are skipped. That is roving tabindex working with HTML alone.
- In the Elements panel, select the second tab and open the **Accessibility** tab ([The accessibility tree](README.md#the-accessibility-tree)). It shows role `tab`, your text as the name, and selected `false`. Select a panel: role `tabpanel`, with its tab's text as its name.

---

### Stage 2: CSS

**Goal:** it looks like a tab strip, and the selected tab is obvious.

**Lessons:** [1.3 Enough CSS](README.md#13-enough-css), [Showing and hiding](README.md#showing-and-hiding-hidden)

**Steps.** In a `<style>` block:

1. Lay the tablist out in a row (flexbox), with a line under it.
2. Style `[role="tab"]` as a tab: padding and a border.
3. Style `[role="tab"][aria-selected="true"]` so the selected tab is different in at least one way that is **not** colour.
4. Give the panels some padding. Do not give them a `display`.

**Hint:** use attribute selectors here, not classes. When Stage 4 changes `aria-selected`, the look changes with it and you write no extra code.

**Check:**

- In the Elements panel, change the first tab's `aria-selected` to `"false"` and the second's to `"true"` by hand. The highlight moves. Put them back.
- Take `hidden` off a panel by hand. It appears. Put it back.
- Your focus outline from Base.css is still visible on the tabs.

---

### Stage 3: Find each component

**Goal:** the script finds every `data-js="tabs"` element and collects its parts.

**Lessons:** [1.5 Selecting elements](README.md#15-selecting-elements), [NodeList](README.md#nodelist)

**Steps:**

1. Write a function `setUpTabs(container)`. Everything else in this exercise goes inside it, so each component gets its own variables.
2. In it, find the tablist **inside `container`**, then the tabs inside the tablist. Turn the tabs into a real array.
3. At the bottom of the file, loop over every `[data-js="tabs"]` on the page and call `setUpTabs` on each.

**Hint:** spreading a NodeList into `[...]` gives an array.

**Check:** temporarily `console.log` the tabs array inside `setUpTabs`. You see an array of three buttons, and `Array.isArray` on it is `true`. Remove the log.

---

### Stage 4: `selectTab`

**Goal:** one function that makes any tab the selected one.

**Lessons:** [1.6 Reading and writing elements](README.md#16-reading-and-writing-elements), [1.7 Attributes versus properties](README.md#17-attributes-versus-properties), [`tabindex`](README.md#tabindex)

**Steps.** Write `selectTab(selected)` inside `setUpTabs`. It loops over **all** the tabs, and for each one:

1. Works out whether this tab is the selected one.
2. Sets `aria-selected` to `"true"` or `"false"`.
3. Sets its tab index to `0` if selected, `-1` if not. This is the roving part.
4. Finds its panel using the tab's `aria-controls` value, and hides or shows it.

After the loop, focus the selected tab.

**Hints:**

- The property is `tabIndex`, with a capital I. `setAttribute('tabindex', ...)` also works.
- `hidden` is a boolean property, so you can set it to `true` or `false` directly ([1.7](README.md#17-attributes-versus-properties)).
- Update every tab, not only the old one and the new one. Then you never have to remember which one was selected before.

**Check:** temporarily add `selectTab(tabs[2])` at the end of `setUpTabs` and reload. Weather is highlighted, its panel shows, the others are hidden, and focus is on the Weather tab. Press Tab: focus goes into the Weather panel. Press Shift+Tab: focus goes back to Weather, not to News. Remove the test line.

---

### Stage 5: Clicking

**Goal:** clicking a tab selects it.

**Lessons:** [2.1 Events](README.md#21-events), [2.2 Bubbling and event delegation](README.md#22-bubbling-and-event-delegation)

**Steps:**

1. Add one `click` listener on the tablist.
2. Find the tab that was clicked. If there is one, pass it to `selectTab`.

**Hint:** use `closest` with the tab role, as you did for the delete button in Exercise 1. That keeps working if a tab later gets an icon inside it.

**Check:**

- Clicking each tab shows its panel, and only its panel.
- Clicking the empty space in the tablist, beside the tabs, does nothing and causes no error.
- In Safari, click a tab and then press Tab. Focus goes into that tab's panel. This only works because `selectTab` focuses the tab.

---

### Stage 6: The keyboard

**Goal:** Left and Right Arrow move between tabs and wrap around at the ends. Home and End jump to the first and last tab.

**Lessons:** [Keyboard events](README.md#keyboard-events), [Keys a user expects to work](README.md#keys-a-user-expects-to-work), [2.3 preventDefault and stopPropagation](README.md#23-preventdefault-and-stoppropagation), and Module 1's lookup tables

**Steps:**

1. **Outside** `setUpTabs`, write a small function that takes a key name, the current index, and the number of tabs. It returns the index to move to, or `undefined` for any key tabs do not handle. It touches no DOM at all.
   - `Home` returns the first index, and `End` the last.
   - For the arrows, look the key up in an object such as `{ ArrowLeft: -1, ArrowRight: 1 }` to get an offset.
   - Wrap with `(index + offset + count) % count`.
2. Inside `setUpTabs`, add one `keydown` listener on the tablist.
3. In it, find the index of the focused tab in your array, and ask your function for the next index.
4. If the key came from something that is not a tab, or your function returned `undefined`, return without doing anything.
5. Otherwise call `preventDefault()`, then `selectTab` with the tab at the new index.

**Hints:**

- Work out the wrap on paper first, with three tabs. Left from index 0: `(0 - 1 + 3) % 3` is `2`. Without the `+ count`, JavaScript's `%` gives `-1`.
- Why keep the key function outside `setUpTabs`, with no DOM in it? It does pure arithmetic, so you can test it on its own and every component can share it.
- Step 4 must come before step 5. If `preventDefault` runs for every key, the Tab key stops working.
- `event.key` for the arrows is `'ArrowLeft'` and `'ArrowRight'`. Check the spelling, because a typo here fails silently.

**Check (keyboard only):**

- Tab into the strip. Right Arrow goes News → Sports → Weather → News. Left Arrow goes the other way and wraps from News to Weather.
- Home goes to News, and End goes to Weather.
- Each arrow press also changes the visible panel.
- Make the window short so the page can scroll. The arrows, Home, and End do not scroll the page while focus is on a tab.
- Tab still leaves the strip and goes into the panel. Up and Down Arrow do nothing.

---

### Stage 7: Two components on one page

**Goal:** prove the "a page could hold several" requirement.

**Lessons:** [1.5 Selecting elements](README.md#15-selecting-elements)

**Steps:**

1. Copy the whole `data-js="tabs"` block and paste it below the first one.
2. Change **every** `id`, `aria-controls`, and `aria-labelledby` in the copy so that no id appears twice on the page. Change the tablist's `aria-label` too, so the screen reader can tell the two groups apart.

**Check:**

- Clicking or arrowing in one component never changes the other one.
- Tab from the first component's panel goes to the second component's selected tab.
- If one component controls the other, look for a `document.querySelector` that should be `container.querySelector`, or for an id that appears twice.

You can delete the copy afterwards or keep it. The JavaScript should not need to change either way.

---

### Stage 8: Listen with VoiceOver

**Goal:** the screen reader announces everything the "Done when" asks for.

**Lessons:** [Testing with the keyboard](README.md#testing-with-the-keyboard), [Testing with VoiceOver](README.md#testing-with-voiceover)

**Steps:**

1. Turn VoiceOver on with `Cmd+F5`.
2. Tab into the strip and listen. Then press Right Arrow and listen again.
3. Tab into the panel and listen.

**Check.** On a tab, you should hear all four of these:

- its name ("Sports")
- its role ("tab")
- its state ("selected")
- its position ("2 of 3")

The exact wording and order depend on the browser. In the panel you should hear that it is a tab panel, its name taken from its tab, and its text.

If the position is missing, check that the tabs are direct children of the tablist. If "selected" is wrong, check that `aria-selected` is being set as a string.

---

### Final check

The original "Done when" conditions and requirements, plus the unstated ones above, as a checklist:

- [ ] Three `button` tabs with `role="tab"` sit directly inside a `role="tablist"` that has an `aria-label`.
- [ ] Each tab has a unique `id`, `aria-controls` naming its panel, and `aria-selected` as `"true"` or `"false"`.
- [ ] Each panel has `role="tabpanel"`, `aria-labelledby` naming its tab, and `tabindex="0"`. Unselected panels have `hidden`.
- [ ] The HTML is correct before the JavaScript runs.
- [ ] The selected tab looks different in more than colour, styled from `[aria-selected="true"]`.
- [ ] Clicking a tab selects it, shows its panel, and focuses it.
- [ ] Left and Right Arrow move and wrap. Home and End go to the first and last tab.
- [ ] Only the selected tab has `tabindex="0"`, so Tab goes from the strip into the panel.
- [ ] The handled keys do not scroll the page. Tab and every other key still work as normal.
- [ ] There is one `selectTab` function, and both handlers go through it.
- [ ] There is one `click` and one `keydown` listener per component, both on the tablist.
- [ ] Each `data-js="tabs"` element is set up separately, and two on one page do not affect each other.
- [ ] VoiceOver announces name, role, selected state, and "2 of 3" style position.
- [ ] No errors in the Console.

When every box is ticked, compare your code with the solution in [README.md](README.md#exercise-2-tabs-component). Then read the paragraph under the solution about automatic and manual activation, and work out which one you would pick if each panel loaded its content with `fetch`.
