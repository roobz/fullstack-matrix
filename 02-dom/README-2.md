# Module 2: Exercises, broken down

This file goes with [README.md](README.md). The lessons and the solutions stay in the original. Here, each exercise is split into small stages you can finish and check one at a time.

How to use it:

- Do the stages in order. Each one builds on the one before.
- Each stage has a **Goal**, the **Lessons** it needs, the **Steps**, some **Hints**, and a **Check**. Do not start the next stage until the check passes.
- There is no solution code here. When you are stuck, re-read the lesson linked in that stage first. The full solution is still collapsed under the exercise in [README.md](README.md).
- Commit after any stage that works. Small commits make it easy to go back when a later stage breaks something.

## Contents

- [Exercise 1: To-do list](#exercise-1-to-do-list)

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
