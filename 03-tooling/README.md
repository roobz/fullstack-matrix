# Module 3: Tooling

Time: 1 week. Outcome: you can set up a JavaScript project from an empty folder the way every project in the rest of this course is set up. That means a `package.json` you understand line by line, Vite to run and build a browser app, and ESLint to find bugs and fix formatting. One command, `npm run check`, must pass before any work counts as done. You can also read an ESLint message and decide what to do about it without guessing.

Prerequisites: Module 2 complete, including the checkpoint project in `02-dom/08-dashboard/`. `node --version` prints v24. The ESLint extension for VS Code is installed (Module 0, lesson 0.3).

Every project after this one starts from the setup you build here. Take the time to understand each piece now, instead of copying a setup you cannot fix later.

## How to work through this module

- This module is one week. A reasonable split: lessons 1.1 to 1.3 on the first two days, then Exercise 1 up to the point where the app runs in Vite. Lessons 1.4 to 1.6 on days three and four, then the rest of Exercise 1 and Exercise 2. Lessons 1.7 and 1.8 and Exercise 3 on the last day.
- Lessons 1.1 and 1.2 use a throwaway project in `03-tooling/scratch/`. Type the commands and read what they print. The printed output is the lesson.
- The version numbers in this README were current when it was written (Vite 8, ESLint 10, `@stylistic/eslint-plugin` 6, `globals` 17). You will probably install newer ones. The commands and ideas stay the same; if an output looks different, read it carefully rather than assuming something is broken.
- Solutions are collapsed under each exercise. Open them only after you have a working version or have been stuck for more than thirty minutes.
- Commit after each exercise: `Module 3: exercise 1, dashboard in Vite with ESLint`.
- Keep `notes/errors.md` open. Every error that costs you more than ten minutes goes in it. Exercise 2 adds an entry for each lint rule it covers.

## Contents

**Lessons**
- [1.1 package.json](#11-packagejson)
- [1.2 npm commands](#12-npm-commands)
- [1.3 Vite, and why a bundler exists](#13-vite-and-why-a-bundler-exists)
- [1.4 ESLint](#14-eslint)
- [1.5 Formatting with ESLint Stylistic](#15-formatting-with-eslint-stylistic)
- [1.6 How to read an ESLint error](#16-how-to-read-an-eslint-error)
- [1.7 Editor integration](#17-editor-integration)
- [1.8 .editorconfig and .gitignore](#18-editorconfig-and-gitignore)

**Debugging**
- [Debugging skills](#debugging-skills)

**Exercises**
- [Exercise 1: Migrate the dashboard](#exercise-1-migrate-the-dashboard)
- [Exercise 2: Break it on purpose](#exercise-2-break-it-on-purpose)
- [Exercise 3: Enforce house style](#exercise-3-enforce-house-style)

[Glossary](#glossary) · [Self-check](#self-check) · [Resources](#resources)

### Folder layout for this module

```
03-tooling/
  README.md          # this file
  scratch/           # throwaway project for lessons 1.1 and 1.2
  dashboard/         # the Exercise 1 project; Module 4 converts it to TypeScript
    .editorconfig
    eslint.config.js
    index.html
    package.json
    package-lock.json
    src/
      Base.css
      Comments.js
      Dashboard.js
      ...
```

---

## 1.1 package.json

### Definitions

**A package** is a folder with a `package.json` file in it. Your project is a package. So is every library you install from npm.

**npm** is two things with one name: the command-line program that came with Node, and the public registry at https://www.npmjs.com where packages are published. When you run `npm install vite`, the program downloads the `vite` package from the registry.

**A dependency** is a package your project uses. npm puts it in `node_modules/`.

### Make a scratch project

```sh
cd ~/training
mkdir -p 03-tooling/scratch
cd 03-tooling/scratch
npm init --yes
npm pkg set type=module
```

`npm init --yes` writes a `package.json` with default values. Without `--yes`, it asks you a question for each field. `npm pkg set` edits a field without opening the file. Open `package.json` and read it:

```json
{
  "name": "scratch",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "module"
}
```

### The fields that matter for this course

| Field | What it is for |
|---|---|
| `name` | The package's name. Required if you publish to npm, which you will not do. It must be lowercase with no spaces. |
| `version` | The package's version. Also only matters for publishing. |
| `type` | `"module"` tells Node that `.js` files in this folder use `import` and `export`. Without it, Node treats them as the older CommonJS format, which uses `require`. You set this in Module 0 for the same reason. |
| `scripts` | Named commands you run with `npm run <name>`. Lesson 1.2. |
| `dependencies` | Packages your code needs when it runs. |
| `devDependencies` | Packages you only need while developing: build tools, linters, test runners. |
| `main` | The file other code gets when it imports this package. Only matters for libraries. Your projects can delete it. |

`description`, `keywords`, `author`, and `license` are information for the registry. Leave them or delete them; nothing in this course reads them.

### dependencies versus devDependencies

The difference is about what has to be installed for the program to run.

- A Node server (Module 8) imports Hono to handle requests. Without Hono, the server cannot start. Hono is a **dependency**.
- ESLint checks your code, but the running server never imports it. ESLint is a **devDependency**.

When a server is deployed, `npm ci --omit=dev` installs only `dependencies`, which keeps the deployed folder small. That is where the split has a real effect.

In a browser project built with Vite, the split matters less. Vite copies whatever your code imports into the built files, whichever section the package is listed in. Follow the same rule anyway, because it tells a reader of `package.json` which packages the app uses and which are tools. The dashboard in this module has no runtime dependencies at all: Vite, ESLint, and its plugins are all tools, so all of them are `devDependencies`.

### Version ranges

When you install a package, npm records it with a **version range**, not one exact version:

```json
"devDependencies": {
  "vite": "^8.4.4"
}
```

Versions use **semantic versioning** (semver): three numbers, `MAJOR.MINOR.PATCH`.

- **PATCH** goes up for bug fixes that change nothing else: `8.4.4` to `8.4.5`.
- **MINOR** goes up for new features that do not break existing code: `8.4.4` to `8.5.0`.
- **MAJOR** goes up when something changed in a way that can break code written for the old version: `8.4.4` to `9.0.0`.

The symbol in front of the version says which newer versions npm may install:

| Range | Means | Matches | Does not match |
|---|---|---|---|
| `^7.1.2` | Same major version, at least 7.1.2 | `7.1.2`, `7.3.0` | `7.0.0`, `8.0.0` |
| `~7.1.2` | Same major and minor version, at least 7.1.2 | `7.1.2`, `7.1.9` | `7.2.0` |
| `7.1.2` | Exactly this version | `7.1.2` | anything else |
| `^0.4.1` | Below 1.0.0, `^` behaves like `~` | `0.4.1`, `0.4.9` | `0.5.0` |

The last row exists because a version below `1.0.0` means the package is still unstable, so even a minor change may break things. You can check any range yourself with the `semver` package:

```sh
npx semver -r '^7.1.2' 7.0.0 7.1.2 7.3.0 8.0.0
```

```
7.1.2
7.3.0
```

It prints only the versions that match. `^` is what npm writes by default, and it is the right default: you get bug fixes and features, but never a major version that might break your code.

### The lockfile

A range allows many versions. Two people running `npm install` a month apart could get different ones, and so could your laptop and the CI server. (CI, continuous integration, is a server that runs your checks on every push. Module 10 sets one up.) The same applies to every dependency of every dependency, and Vite alone brings in dozens.

`package-lock.json` solves this. It records the exact version of every package that was installed, all the way down. When it exists, `npm install` and `npm ci` install those exact versions.

Commit `package-lock.json`. Without it, "it works on my machine" is a real possibility, because your machine may have different versions from everyone else's. Never edit it by hand; npm rewrites it whenever you install, update, or remove a package.

---

## 1.2 npm commands

### Installing

Still in `03-tooling/scratch/`, install an older version of Vite on purpose, so that you have something out of date to look at in a moment:

```sh
npm install --save-dev vite@7
```

- `npm install <name>` downloads a package, adds it to `dependencies` in `package.json`, and records the exact version in `package-lock.json`.
- `npm install --save-dev <name>` does the same, but adds the package to `devDependencies` instead. Use `--save-dev` for every tool in this module: Vite, ESLint, and ESLint's plugins.
- `<name>@7` asks for the newest 7.x version. Without `@...` you get the newest version.

Other documentation often writes `--save-dev` as `-D`. Both mean the same thing. This course always writes `--save-dev`, because the full name says what the option does.

Look at `package.json` again: it now has `"vite": "^7.3.8"` or similar. Look at `node_modules/`: dozens of folders, because Vite's own dependencies were installed too.

`npm install` with no package name installs everything listed in `package.json`, at the versions in the lockfile. Run it after cloning a project or pulling someone else's changes.

`npm uninstall <name>` removes a package from `package.json` and `node_modules`.

### Reading the output of npm install

Now run `npm install` with no package name, the way you will after cloning a project:

```sh
npm install
```

It prints this:

```
added 1 package, and audited 15 packages in 342ms

5 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
npm warn install-scripts 2 packages have install scripts not yet covered by allowScripts:
npm warn install-scripts   esbuild@0.28.2 (postinstall: node install.js)
npm warn install-scripts   fsevents@2.3.3 (install: (install scripts present))
npm warn install-scripts
npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.
```

Your numbers and versions will be different. Line by line:

**`added 1 package, and audited 15 packages in 342ms`**

- "added 1 package" is how many packages npm installed into `node_modules/` that were not there before. A moment ago, `npm install --save-dev vite@7` installed Vite and 12 packages Vite depends on. Vite also lists one **optional dependency**, `fsevents`: a package Vite uses if it can be installed, and works without if it cannot. `fsevents` only works on macOS. The first install did not add it, and this one did. When you run `npm install` on a project that is already fully installed, this part says `up to date` instead.
- "audited 15 packages" means npm checked every installed package against a public list of known security problems. That is the same check as `npm audit`, explained below.

**`5 packages are looking for funding` and `run npm fund for details`**

Some package authors ask for donations, and npm counts how many of your packages do. `npm fund` lists them with links. This is for your information only. There is nothing to fix.

**`found 0 vulnerabilities`**

The result of the security check. If it shows a number above 0, read the section on `npm audit` below.

**The four lines starting with `npm warn install-scripts`**

A package can include an **install script**: a command that npm runs on your computer right after it downloads the package. Some packages use one to prepare a program for your type of computer. Because an install script can do anything your user account can do, attackers have published packages whose install script steals passwords and keys. Simply installing such a package was enough to run it. So npm (from version 11) still downloads and installs every package as normal, but it no longer runs these scripts unless someone has approved that package by name. These lines list the packages whose scripts it did not run:

- `esbuild` is a fast program that Vite 7 uses to read and convert JavaScript. Its compiled program arrives in a separate package for your type of computer (`@esbuild/darwin-arm64` on an Apple-silicon Mac), which npm installs normally.
- `fsevents` is the macOS package Vite uses to notice when you save a file.

Both work without their install scripts. Every command this module asks you to run was tested with these scripts not run. That includes installing, building the dashboard, the dev server, and the dev server's reload when you save a file. So there is nothing for you to do about this warning, and it does not mean anything failed.

You will see the warning on most runs of `npm install` and `npm ci` in a project that uses Vite. The very first install in a new project may list fewer packages or none, because that install did not add `fsevents`. Projects that use Vite 8, such as the dashboard in Exercise 1, list only `fsevents`, because Vite 8 does not use `esbuild`.

Do not run the commands the last line suggests. Approving a package means its install script will run on your computer, and nothing in this course needs that.

**Warnings and errors from npm**

npm marks every message line as one of two kinds:

- `npm warn` lines are information. The command still did its job.
- `npm error` lines mean the command failed. Read them from the top, because the first error line usually names the cause. You will see an example under `npm ci` below.

If you are not sure whether a command succeeded, run `echo $?` straight after it. That prints the **exit code**, the number every program reports when it ends. `0` means success; anything else means failure. `npm install` above exits with `0`.

### Running scripts

The `scripts` section of `package.json` holds named commands:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build"
}
```

`npm run dev` runs `vite`. `npm run` on its own lists every script. Two details make scripts more useful than typing the commands yourself:

- While a script runs, `node_modules/.bin/` is on the `PATH`, so `vite` finds the copy installed in this project. Typing `vite` in your terminal outside a script gives `command not found`.
- Scripts can call each other: `"check": "npm run lint && npm run build"`. `&&` runs the second command only if the first succeeded, so a lint failure stops the check before the build starts.

To pass extra arguments through to the command, put them after `--`: `npm run dev -- --open` runs `vite --open`, which opens a browser tab.

### npx

`npx <name>` runs a package's command. If the package is installed in the current project, `npx` uses that copy. If not, it downloads the package to a cache and runs it from there. You used `npx serve` this way in Module 2, and `npx semver` in lesson 1.1. In a project, `npx eslint src/Render.js` is the quick way to run the project's own ESLint on one file.

Never install packages globally (`npm install --global`). A global install is one version shared by every project on the machine, so it cannot match what each project's `package.json` asks for.

### npm outdated

Lists installed packages that have newer versions:

```sh
npm outdated
```

```
Package  Current  Wanted  Latest  Location           Depended by
vite       7.3.8   7.3.8   8.4.4  node_modules/vite  scratch
```

- **Current** is what is installed.
- **Wanted** is the newest version the range in `package.json` allows. `npm update` installs it.
- **Latest** is the newest version published. Getting it means a major upgrade: `npm install --save-dev vite@latest`. Read the package's migration guide before you do that, because a new major version may need changes to your code or configuration.

`npm outdated` exits with code 1 when anything is outdated, so a script can tell the difference.

### npm audit

Checks every installed package against a database of known security problems:

```sh
npm audit
```

```
found 0 vulnerabilities
```

When it finds something, it names the package, the problem, and the fixed version. `npm audit fix` upgrades within the allowed ranges. `npm audit fix --force` also makes major upgrades, which can break your build; run the check afterward if you ever use it.

Many reported problems are in development tools that never run in your users' browsers, such as a weakness in a test runner's file watcher. Read what the problem is and where the package is used before deciding how urgent it is.

### npm ci

`npm ci` ("clean install") is the command for CI servers and for a fresh clone:

1. It deletes `node_modules/` entirely.
2. It installs exactly what `package-lock.json` lists.
3. It never changes `package.json` or `package-lock.json`.
4. If the two files disagree, it stops with an error instead of guessing.

That last point is the reason to use it. Try it: change Vite's range in `package.json` to something the lockfile does not satisfy, then run `npm ci`:

```sh
npm pkg set devDependencies.vite='^8.0.0'
npm ci
```

```
npm error code EUSAGE
npm error
npm error `npm ci` can only install packages when your package.json and package-lock.json or npm-shrinkwrap.json are in sync. Please update your lock file with `npm install` before continuing.
npm error
npm error Invalid: lock file's vite@7.3.8 does not satisfy vite@8.4.4
```

On a CI server this error is what you want: it means someone changed `package.json` and forgot to commit the updated lockfile. Run `npm install` to bring the lockfile back in step with `package.json`, then commit both files.

The scratch project has done its job. Delete it (`rm -rf 03-tooling/scratch` from the `training` folder) or keep it for experiments.

---

## 1.3 Vite, and why a bundler exists

### What a bundler does

In Module 2 you served your files with `npx serve` and the browser loaded each JavaScript module separately, one request per file. That works for small projects. It stops working once you use packages from npm.

**Problem 1: the browser cannot find packages.** In Node, `import { z } from 'zod'` works because Node knows to look in `node_modules/`. The browser does not know `node_modules/` exists. It only understands imports that are paths or full URLs. You saw this error in Module 2:

```
TypeError: Failed to resolve module specifier "zod". Relative references must start with either "/", "./", or "../".
```

A **module specifier** is the text in quotes after `from`. A **bundler** reads your code, follows every import (including into `node_modules/`), and produces files the browser can load.

**Problem 2: many files means many requests.** A real app has hundreds of modules once you count its packages. Downloading them one by one is slow, because each file is only requested after the file that imports it has arrived. A bundler joins them into a few files, called **bundles**.

**Problem 3: source code is larger than it needs to be.** Comments, long variable names, and whitespace help people, not browsers. **Minification** removes or shortens them. The built dashboard's JavaScript is one line of about 6 kB.

**Problem 4: users download code they may never run.** **Code splitting** puts part of the app into a separate file that is only downloaded when it is needed. You ask for it with a dynamic `import()`, a function call that loads a module when the line runs instead of when the page loads:

```js
// Main.js
document.querySelector('#load').addEventListener('click', async () => {
  const { heavy } = await import('./Heavy.js');
  console.log(heavy());
});
```

Building that produces a separate file for `Heavy.js`, which the browser only requests on the first click:

```
dist/index.html                0.23 kB │ gzip: 0.18 kB
dist/assets/Heavy-B2bJOmsQ.js  0.03 kB │ gzip: 0.05 kB
dist/assets/index-BHnl7AYv.js  2.52 kB │ gzip: 1.21 kB
```

The dashboard is too small for code splitting to matter. React apps in Modules 6 and 7 use it to load each page of the app only when the user visits it.

### Vite

**Vite** (French for "fast", pronounced "veet") is the build tool this course uses for every browser project. It has two modes.

**Development (`vite`, which you run as `npm run dev`).** A local web server, like `serve`, with three additions:

- It serves your source files almost unchanged, one module per request, so it starts in a fraction of a second whatever the size of the project. It rewrites package imports such as `'zod'` into paths the browser can load.
- It watches your files and updates the open page when you save. This is called **hot reload**. When you save a CSS file, Vite swaps the new styles into the page without reloading it, so what you typed in a search box stays there. When you save a JavaScript file, Vite reloads the whole page. The terminal tells you which one happened:

  ```
  [vite] (client) hmr update /src/Base.css?direct
  [vite] (client) page reload src/Comments.js
  ```

  HMR stands for **hot module replacement**: replacing one module in the running page without a reload. For CSS it always works. For JavaScript, the code has to say how to swap itself in safely. React's Vite plugin does that for components (Module 6); plain JavaScript like the dashboard gets a full reload instead.
- Errors appear in the terminal and as an overlay on the page, with the file and line.

**Production (`vite build`, which you run as `npm run build`).** It bundles, minifies, and code-splits everything into a `dist/` folder (short for distribution). These are the files you would upload to a web server. `vite preview` (`npm run preview`) serves `dist/` locally so you can check the built version before anyone else sees it.

Always check the built app with `npm run preview`, not only the development server. They are different code paths, and some problems only appear in one of them: a file that exists in development but was not included in the build, or a path that only works from the dev server.

The dev server uses port 5173 and the preview server uses port 4173: `http://localhost:5173/` and `http://localhost:4173/`. If another program already has the port, Vite uses the next free one and prints the address it chose on its `Local:` line.

### index.html is the entry point

Most bundlers start from a JavaScript file. Vite starts from `index.html` in the project's root folder. It reads the page, finds the `<script type="module">` and `<link rel="stylesheet">` tags, and follows them.

```html
<link rel="stylesheet" href="/src/Base.css">
<script type="module" src="/src/Dashboard.js"></script>
```

A path starting with `/` means "from the project's root folder," the folder that holds `index.html`. In Module 2, the same page needed `../shared/Base.css` because `serve` served the whole `02-dom/` folder. With Vite, the project folder is the root.

### What the build produces

```
vite v8.4.4 building client environment for production...
transforming...
✓ 12 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                 1.82 kB │ gzip: 0.87 kB
dist/assets/index-ZLe7tHtK.css  0.32 kB │ gzip: 0.25 kB
dist/assets/index-Cppn8uz6.js   5.94 kB │ gzip: 2.38 kB

✓ built in 344ms
```

- Eight JavaScript files became one. The CSS file was copied and minified. `dist/index.html` has its `<script>` and `<link>` tags rewritten to point at the new files.
- `ZLe7tHtK` and `Cppn8uz6` are **content hashes**: short codes calculated from each file's contents. When a file's contents change, its name changes. That lets a web server tell browsers to keep these files forever, because an updated file will have a new name and the browser will download it fresh.
- **gzip** is a compression format that web servers use when they send files. The second size is what actually travels over the network.

Do not open `dist/index.html` by double-clicking it. The built page uses module scripts and paths starting with `/`, and neither works from a `file://` address (Module 2, lesson 1.1). Use `npm run preview`.

`dist/` is regenerated by every build. Never edit files in it, and never commit it.

---

## 1.4 ESLint

### Definitions

**Linting** is checking source code for likely mistakes without running it. The name comes from `lint`, a 1970s program that did this for the C language.

**ESLint** is the linter for JavaScript and TypeScript. It reads each file, checks it against a set of rules, and reports every place a rule is broken.

**A rule** checks one thing. `no-unused-vars` reports variables you declared but never used. `eqeqeq` reports `==` and `!=`. Each rule has a documentation page that explains what it reports, why, and which options it takes.

**A plugin** is a package that adds more rules. `@stylistic/eslint-plugin` adds formatting rules (lesson 1.5). In Module 4, `typescript-eslint` adds rules that use type information.

**A config** (configuration) is a list of which rules are on, with which options, for which files. A **shared config** or **preset** is a config someone else published so you do not have to choose hundreds of rules yourself. `@eslint/js` provides `recommended`, a preset of rules that report real bugs and almost never report correct code.

**Autofix** means ESLint can rewrite the code to satisfy the rule. `eslint --fix` applies every safe autofix.

### What ESLint catches

ESLint finds mistakes that are legal JavaScript, so the program runs, but are almost certainly not what you meant:

```js
const total = (items) => {
  return items.length;
  console.log('done'); // no-unreachable: this line can never run
};
```

```js
const label = 'unused'; // no-unused-vars: probably a typo or a leftover from a deleted feature
```

Nothing crashes. The mistake shows up later as wrong behavior, or never. Lint finds it the moment you type it, if your editor shows lint errors (lesson 1.7).

### const, let, and var

JavaScript has three ways to declare a variable. This course uses them in a fixed order of preference, and two lint rules in Exercise 3 enforce it.

**1. `const` is the default.** Use it for every variable whose value is set once and never replaced. That is most variables. A reader who sees `const` knows the name means the same thing on every line after it, without reading the rest of the function. If code later tries to assign a new value, JavaScript stops it:

```js
const saved = [];
saved = []; // TypeError: Assignment to constant variable.
```

`const` stops the variable from being pointed at a new value. It does not stop changes inside an object or array: `saved.push(story)` is still allowed. Avoiding those changes is the separate habit from Module 1, lesson 2.4: build a new array or object instead of changing the old one.

**2. `let` is for a value that has to change** as the function or block runs, such as a running count in a loop:

```js
export const countWords = (words) => {
  let count = 0;
  for (const word of words) {
    if (word !== '') {
      count += 1;
    }
  }
  return count;
};
```

`count` starts at 0 and goes up, so it must be `let`. `word` gets a new variable on each pass of the loop and is never assigned inside it, so it is `const`. If you write `let` and never reassign the variable, the `prefer-const` rule reports it and `--fix` changes it to `const`.

**3. `var` is never used.** It is the original declaration from before 2015. `var` ignores blocks: a `var` declared inside an `if` or a loop is visible to the whole function (Module 1, lesson 1.7). It also lets you declare the same name twice, and the second declaration silently replaces the first:

```js
var total = 0;
// ...forty lines later, someone adds:
var total = 5; // no error: the first total is gone
```

With `let` or `const`, the same mistake stops the program before it runs:

```
SyntaxError: Identifier 'total' has already been declared
```

Code that is designed well never needs to declare a name twice. Each variable has one job and one declaration. If a value changes, that is one `let` assigned more than once. If two values are different things, they get two different names. Needing to redeclare a variable means the function is doing too much or the names are not specific enough. The `no-var` rule (Exercise 3) reports every `var`.

### The config file: eslint.config.js

ESLint reads `eslint.config.js` from the project root. This format is called **flat config**: the file exports one array of config objects. For each file it checks, ESLint goes through the array from top to bottom. Every object that applies to that file is merged in, and a later object overrides an earlier one for the same rule.

```js
import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['dist/']),
  js.configs.recommended,
]);
```

- `defineConfig` checks the shape of what you pass it, gives the editor something to autocomplete from, and returns the config array ESLint uses.
- `globalIgnores(['dist/'])`: never lint the build output. It is generated code; the source it was built from is what you check.
- `js.configs.recommended`: a config object whose `rules` turn on ESLint's recommended rules.

An object can have a `files` key with patterns such as `'src/**/*.js'` (`**` means "in any folder below"). The object then applies only to matching files. Without `files`, it applies to every file ESLint checks.

Each rule is set to one of three levels: `'off'`, `'warn'`, or `'error'`. Options come after the level in an array: `'no-magic-numbers': ['error', { ignore: [0, 1] }]`.

This course uses only `'error'` and `'off'`. A warning is easy to scroll past, and a lint result full of ignored warnings hides the new one that matters. The lint script runs ESLint with `--max-warnings 0`, so even if a preset sets something to `'warn'`, the check still fails.

You may find older guides that use a file called `.eslintrc.json` or `.eslintrc.js`. That is the format ESLint used before version 9, and current ESLint does not read it.

### Globals: telling ESLint where the code runs

Run ESLint with only the recommended rules on the Module 2 dashboard and you get 22 errors like these:

```
src/Dashboard.js
  11:21  error  'document' is not defined         no-undef
  52:28  error  'AbortController' is not defined  no-undef

src/Storage.js
   5:18  error  'localStorage' is not defined  no-undef
```

`no-undef` reports any name that was never declared or imported, because that is usually a typo. ESLint does not know your code runs in a browser, where `document`, `localStorage`, and `fetch` are **globals**: names that exist everywhere without being imported. You tell it with `languageOptions.globals`, using the lists in the `globals` package:

```js
import globals from 'globals';

// ...inside the array:
{
  files: ['src/**/*.js'],
  languageOptions: {
    globals: globals.browser,
  },
},
```

The `files` pattern matters. Files in `src/` run in the browser. `eslint.config.js` itself runs in Node, where `document` does not exist. If ESLint thought `document` existed everywhere, it could not catch a Node file that uses it by mistake. In Module 8, Node files get `globals.node` instead.

### Running ESLint

```sh
npx eslint .               # check every file in the project
npx eslint src/Render.js   # check one file
npx eslint . --fix         # check, and apply every autofix
```

A clean run prints nothing and exits with code 0. Any error makes it exit with code 1, which is what stops `npm run check`.

---

## 1.5 Formatting with ESLint Stylistic

### Formatting is not the same as correctness

Some rules find bugs: `no-unreachable`, `no-undef`, `eqeqeq`. Others only decide what the code looks like: single or double quotes, semicolons, two or four spaces. Code formatted either way runs identically.

A team picks a format so that nobody argues about it, and so that a diff (the list of lines changed in a commit) shows only real changes, not someone's editor re-indenting a file. The format is less important than having one, and having a tool apply it for you.

### One tool for both

ESLint used to include formatting rules. It deprecated them (marked them as being removed in a future version) because maintaining them was a separate job from finding bugs. The **ESLint Stylistic** project took them over and maintains them as `@stylistic/eslint-plugin`. Every rule from the plugin has a name starting with `@stylistic/`.

With it, ESLint is both linter and formatter in this course: one config file and one command, and no second tool that might disagree with it. Nearly every formatting rule can be autofixed, so `eslint --fix` is your formatter. The main exception is line length (`@stylistic/max-len`), because shortening a long line needs a decision about where to break it, which a tool cannot make for you.

### The preset and the house style

ESLint Stylistic provides `customize`, a function that builds a preset from a few choices. Anything you do not choose gets the plugin's default. Its defaults differ from this course's house style in three places:

| Option | Plugin default | House style | Why it matters |
|---|---|---|---|
| `semi` | `false`: no semicolons | `true` | The course uses semicolons everywhere. |
| `arrowParens` | `false`: `story => ...` | `true`: `(story) => ...` | Every example in Modules 1 and 2 uses parentheses. With the default, `--fix` would rewrite them all. |
| `braceStyle` | `'stroustrup'`: `}` and `else {` on separate lines | `'1tbs'`: `} else {` on one line | The usual JavaScript layout. |

Quotes (`'single'`) and indentation (`2`) already match the defaults. Exercise 3 writes them out anyway, so the config shows the whole house style.

```js
import stylistic from '@stylistic/eslint-plugin';

// ...inside the array:
stylistic.configs.customize({
  semi: true,
  arrowParens: true,
  braceStyle: '1tbs',
}),
```

Running this on the Module 2 dashboard finds five problems, all of the same kind:

```
src/Render.js
    5:28  error  Multiple spaces found before '// the API giv...'  @stylistic/no-multi-spaces
```

The Module 2 solutions lined up end-of-line comments with several spaces. `--fix` reduces each gap to one space. Nothing else changes, and the app behaves exactly as before. That is what you should expect from every formatting fix.

### Restating a rule replaces its options

Each preset rule comes with options, not just a level. If you also list the same rule in a later `rules` block, your entry replaces the preset's entry completely, options included. For example, writing `'@stylistic/indent': ['error', 2]` in a `rules` block throws away the preset's indentation options, including settings for TypeScript syntax that Module 4 needs. Set formatting choices through `customize`, and use `rules` for rules the preset does not set.

To see the final setting of every rule for a file, after all merging:

```sh
npx eslint --print-config src/Render.js
```

It prints JSON. Search it for the rule name. This is the way to answer "why is this rule doing that?"

---

## 1.6 How to read an ESLint error

### The three parts

```
/Users/you/training/03-tooling/dashboard/src/Broken.js
   3:40  error  Expected '===' and instead saw '=='  eqeqeq
```

1. **Location.** The file on its own line, then `line:column`. Line 3, column 40. In VS Code's terminal, `Cmd+click` the path to open the file.
2. **The message.** What the rule found.
3. **The rule name.** `eqeqeq`. This is the part to search for.

At the bottom, ESLint counts problems and says how many `--fix` can repair:

```
✖ 9 problems (9 errors, 0 warnings)
  6 errors and 0 warnings potentially fixable with the `--fix` option.
```

### What to do about it

Look up the rule's documentation page. For ESLint's own rules it is `https://eslint.org/docs/latest/rules/` followed by the rule name, for example `https://eslint.org/docs/latest/rules/eqeqeq`. For `@stylistic/` rules, search the rule name on https://eslint.style. In VS Code, the rule name in the Problems panel is a link to the page.

The page tells you what the rule reports, why that is usually a mistake, and examples of wrong and right code. Then choose one of three responses, in this order:

1. **Fix the code.** This is the answer almost every time. The rule exists because the pattern causes bugs.
2. **The rule is wrong for this project.** Change it in `eslint.config.js`, with a comment saying why. That decision then applies to the whole project and everyone can see it.
3. **This one line is a justified exception.** Disable the rule for that line only, with the reason after `--`:

   ```js
   // eslint-disable-next-line no-magic-numbers -- the API returns seconds; this converts to milliseconds
   ```

   A disable comment without a reason is a problem in itself, because the next person cannot tell whether it is still needed. ESLint also reports disable comments that are no longer needed:

   ```
   1:1  warning  Unused eslint-disable directive (no problems were reported from 'no-magic-numbers')
   ```

   With `--max-warnings 0`, that warning fails the check, so stale disable comments get removed.

### Autofix, suggestions, and hand fixes

Rules fall into three groups:

- **Autofixable.** `--fix` rewrites the code. Only offered when the rewrite cannot change what the code does: adding a semicolon, changing `var` to `let` or `const`, re-indenting.
- **Suggestions.** The rule knows a likely fix, but it might change behavior, so `--fix` does not apply it. In VS Code, a suggestion appears as a Quick Fix (`Cmd+.` on the underlined code), and you decide. `eqeqeq` is one: changing `==` to `===` is almost always right, but `value == 0` is also true when `value` is `''`, and after the change it is not. You have to check that nothing depended on that.
- **Hand fix only.** `no-unreachable`, `no-magic-numbers`, `default-case`. The fix needs a decision only you can make: which line was meant to run, what to name the number, what the default case should do.

### Parsing errors

```
src/Broken.js
  21:7  error  Parsing error: Identifier 'count' has already been declared
```

A **parsing error** means ESLint could not read the file at all, so no rules ran on it. There are two causes:

- **The code is not valid JavaScript.** Above, `let count` was declared twice in the same block, which JavaScript does not allow (lesson 1.4). VS Code also underlines it in red. Fix the syntax.
- **The configuration does not match the file.** ESLint was given a file type it cannot read, such as a TypeScript file with no TypeScript parser configured. This is the common cause from Module 4 onward. The code is fine; the config is wrong.

If VS Code shows no syntax error on the line, look at the config.

### When ESLint itself fails

When the problem is ESLint's setup rather than your code, ESLint prints `Oops! Something went wrong! :(` and no lint results. The message after it says what is wrong. The three you are most likely to see:

```
ESLint couldn't find an eslint.config.* file.
```
You ran ESLint in a folder with no `eslint.config.js`, often the wrong folder. Check with `pwd`.

```
Error [ERR_MODULE_NOT_FOUND]: Cannot find package '@stylistic/eslint-plugin' imported from /Users/you/.../eslint.config.js
```
The config imports a package that is not installed in this project. Run `npm install --save-dev` with that package name.

```
A configuration object specifies rule "stylistic/quotes", but could not find plugin "stylistic".
```
The rule name has the wrong prefix. It should be `@stylistic/quotes`.

---

## 1.7 Editor integration

Running `npm run lint` finds problems after you have finished. The ESLint extension for VS Code finds them while you type, and an error you see while typing costs seconds to fix.

You installed the extension in Module 0 and added this to your user settings:

```json
"editor.codeActionsOnSave": {
  "source.fixAll.eslint": "explicit"
}
```

With an `eslint.config.js` in the project, two things now happen:

- **Problems appear inline.** A red underline on the code, the message at the end of the line (from Error Lens), and every problem in the project in the Problems panel (`Cmd+Shift+M`).
- **Saving applies every autofix.** Save a file with wrong quotes or indentation and it is corrected. `"explicit"` means this happens when you save with `Cmd+S`, not when VS Code saves on its own after a delay. That way the file does not change under you while you type.

Suggestions and hand-fix rules are not applied on save. They stay underlined until you deal with them.

### Open the project folder itself

Open the dashboard as its own VS Code window:

```sh
code ~/training/03-tooling/dashboard
```

The extension uses the ESLint installed in the project's `node_modules/` and the `eslint.config.js` next to it. Opening the project folder directly makes sure it finds both.

### When nothing is underlined

If an obvious error shows no underline:

1. Open the Output panel (`Cmd+Shift+U`) and choose **ESLint** from the drop-down on its right. The extension writes its errors there, for example a config file that failed to load.
2. Check that `npx eslint <file>` in the terminal reports the problem. If the terminal does not report it either, the problem is the config, not the editor.
3. Run "ESLint: Restart ESLint Server" from the command palette after changing `eslint.config.js` or installing a plugin.

---

## 1.8 .editorconfig and .gitignore

### .editorconfig

`.editorconfig` is a small file that tells editors the basic formatting for a project: spaces or tabs, how many, which line endings. Many editors read it without any setup. VS Code needs the "EditorConfig for VS Code" extension (`EditorConfig.EditorConfig`) to read it, but your Module 0 user settings already set the same things for VS Code.

So why add it? Because your user settings only apply on your computer. A colleague with a different editor, or with tabs set as their default, gets the right settings from this file before ESLint ever runs. Put it in the project root:

```ini
# Editor settings for anyone who opens this project. ESLint enforces the same rules.
root = true

[*]
charset = utf-8
end_of_line = lf
indent_style = space
indent_size = 2
insert_final_newline = true
trim_trailing_whitespace = true
```

`root = true` tells editors to stop looking for `.editorconfig` files in parent folders. `[*]` applies the settings below it to every file.

### .gitignore

Module 0 created `~/training/.gitignore` with these lines, among others:

```
node_modules/
dist/
.env
```

A pattern without a `/` at the start or in the middle matches at any depth, so `node_modules/` in the root `.gitignore` also ignores `03-tooling/dashboard/node_modules/`. The dashboard needs no `.gitignore` of its own.

Check that you have not committed anything that should be ignored: `git status` after `npm install` and `npm run build` should not list `node_modules/` or `dist/`.

What each line keeps out of the repository:

- `node_modules/`: hundreds of megabytes, rebuilt exactly from the lockfile by `npm ci`.
- `dist/`: rebuilt by `npm run build`.
- `.env`: files of secrets such as API keys (Module 9). A secret committed once stays in the git history even after you delete the file.

---

# Debugging skills

## Find out which tool reported the problem

In this module there are four tools that can report an error, and the fix depends on which one it was:

| Where you see it | Looks like | Tool |
|---|---|---|
| Terminal, after `npm run lint` | `3:40  error  ...  eqeqeq` | ESLint. A rule name at the end. |
| Terminal, after `npm run dev`, and as an overlay on the page | `[vite] Internal server error: ...` | Vite's dev server. |
| Terminal, after `npm run build` | `✗ Build failed` | Vite's build. |
| Chrome's Console | `TypeError: ...` with a link to a source file | Your code, running in the browser. |
| Terminal, after any `npm` command | `npm error code ...` | npm itself. |

## Common errors in this module

| Message | Usual cause |
|---|---|
| `'document' is not defined  no-undef` | ESLint does not know the file runs in a browser. Add `globals.browser` for that file's pattern (1.4). |
| `Parsing error: ...` | Invalid JavaScript in the file, or a config that cannot read this file type (1.6). |
| `ESLint couldn't find an eslint.config.* file.` | Running ESLint in the wrong folder, or the file is missing or misnamed. |
| `Cannot find package '...' imported from .../eslint.config.js` | A package the config imports is not installed. |
| `A configuration object specifies rule "...", but could not find plugin "..."` | A typo in the rule's prefix. |
| `Unused eslint-disable directive` | A disable comment for a problem that no longer exists. Delete the comment. |
| `[vite] Internal server error: Failed to resolve import "./Comment.js" from "src/Dashboard.js". Does the file exist?` | A misspelled import path, in the dev server. |
| `[UNRESOLVED_IMPORT] Could not resolve './Comment.js' in src/Dashboard.js` | The same mistake, reported by `npm run build`. |
| `Found another Vite dev process for this project at http://localhost:5173/` | `npm run dev` is already running for this project in another terminal tab. Use that one, or stop it there with `Ctrl+C`. |
| `Port 5173 is in use, trying another one...` | Another program, such as a different project's dev server, has port 5173. Vite picked the next free port. Read the `Local:` line for the address it is really using. |
| A blank page, and the Console shows `Access to script at 'file:///assets/index-....js' from origin 'null' has been blocked by CORS policy` | You opened `dist/index.html` by double-clicking it. Use `npm run preview` (1.3). |
| `npm error code EUSAGE` from `npm ci` | `package.json` and `package-lock.json` disagree. Run `npm install` and commit both. |
| `zsh: command not found: vite` | You typed `vite` in the terminal directly. Use `npm run dev` or `npx vite`. Or `npm install` has not been run since cloning. |
| `npm warn install-scripts ...` | Information, not an error: npm did not run some packages' install scripts. For `fsevents` and `esbuild` there is nothing to do (lesson 1.2). |

## Check the setting a rule actually has

`npx eslint --print-config src/SomeFile.js` prints the final config for that file. Use it when a rule reports something you did not expect, or does not report something you did. You see the level and the options after every preset and override has been merged.

---

# Exercises

All three exercises work in one project, `03-tooling/dashboard/`. Exercise 1 creates it, Exercise 2 adds a file to it, and Exercise 3 tightens its rules.

Each exercise is checked the same way:

1. `npm run check` passes and prints no lint problems.
2. The app works from `npm run dev` and from `npm run preview` after `npm run build`: stories load, selecting a story shows comments, saving survives a reload, everything works with the keyboard only, and the Console has no errors.
3. Your commit includes `package.json` and `package-lock.json`, and does not include `node_modules/` or `dist/`.

## Exercise 1: Migrate the dashboard

Folder: `03-tooling/dashboard/`. Lessons needed: all of them.

Move your Module 2 checkpoint project into a Vite project with ESLint. Leave `02-dom/` as it is; this is a copy.

1. Create the project folder, then `package.json` with `"type": "module"`.
2. Install Vite with `npm install --save-dev`. Read the output and check it against lesson 1.2.
3. Copy `02-dom/08-dashboard/index.html` to the project root. Copy the dashboard's JavaScript files, plus every `02-dom/shared/` file the dashboard uses, into `src/`. Fix the import paths and the two paths in `index.html`.
4. Add the scripts `dev`, `build`, and `preview`. Get the app working from `npm run dev`.
5. Install ESLint, `@eslint/js`, `@stylistic/eslint-plugin`, and `globals`. Write `eslint.config.js` with the recommended rules, the Stylistic preset set to the house style (1.5), browser globals for `src/`, and an ignore for `dist/`.
6. Add the scripts `lint` (ESLint with `--max-warnings 0`), `lint:fix` (ESLint with `--fix`), and `check` (lint, then build).
7. Run `npm run lint:fix`, fix whatever is left by hand, and add `.editorconfig`.

Hints:
- `npm pkg set scripts.dev=vite` adds a script without opening the file. For a value with spaces, put it in quotes: `npm pkg set scripts.build='vite build'`. A name with a colon works the same way: `npm pkg set scripts.lint:fix='eslint . --fix'`.
- `npm pkg delete main scripts.test` removes the two fields `npm init` added that this project does not use.
- After copying, `../shared/` in the imports becomes `./`, because everything is in `src/` now.
- In `index.html`, paths that start with `/` are relative to the project root (1.3).
- Read the lint output before running `lint:fix`. Know what each problem is before letting a tool change it.

*Done when:* `npm run check` passes with zero warnings and the app works from `npm run dev` and from `npm run preview` after a build.

<details>
<summary>Solution</summary>

Commands, from the `training` folder:

```sh
mkdir -p 03-tooling/dashboard/src
cd 03-tooling/dashboard
npm init --yes
npm pkg set type=module
npm pkg delete main scripts.test
npm install --save-dev vite

cp ../../02-dom/08-dashboard/index.html .
cp ../../02-dom/08-dashboard/*.js src/
cp ../../02-dom/shared/Base.css ../../02-dom/shared/FetchJson.js ../../02-dom/shared/Focus.js \
   ../../02-dom/shared/HackerNews.js ../../02-dom/shared/Storage.js src/

npm pkg set scripts.dev=vite scripts.build='vite build' scripts.preview='vite preview'
npm run dev
```

The `\` at the end of a line continues the command on the next line.

Two lines of `index.html` change:

```html
<link rel="stylesheet" href="/src/Base.css">
```

```html
<script type="module" src="/src/Dashboard.js"></script>
```

In `src/Dashboard.js`, `src/Render.js`, and `src/Comments.js`, every `'../shared/` import becomes `'./`:

```js
import { fetchComments } from './Comments.js';
import { render } from './Render.js';
import { isAbortError } from './FetchJson.js';
import { fetchItem, fetchTopStoryIds, getStoryUrl } from './HackerNews.js';
import { loadJson, saveJson } from './Storage.js';
```

`src/HackerNews.js` already imported `'./FetchJson.js'` and needs no change.

Then ESLint:

```sh
npm install --save-dev eslint @eslint/js @stylistic/eslint-plugin globals
```

The first `npm install --save-dev vite` prints no install-scripts warning. This second install adds `fsevents`, so its output ends with the warning from lesson 1.2, listing only `fsevents`:

```
found 0 vulnerabilities
npm warn install-scripts 1 package has install scripts not yet covered by allowScripts:
npm warn install-scripts   fsevents@2.3.3 (install: (install scripts present))
npm warn install-scripts
npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.
```

There is nothing to do about it. Then add the lint scripts:

```sh
npm pkg set scripts.lint='eslint . --max-warnings 0' scripts.lint:fix='eslint . --fix' \
  scripts.check='npm run lint && npm run build'
```

`eslint.config.js`:

```js
import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
  // Build output is generated code. Never lint it.
  globalIgnores(['dist/']),

  // Correctness: ESLint's recommended rules.
  js.configs.recommended,

  // Formatting: the stylistic preset, with the three options where the course differs from its defaults.
  stylistic.configs.customize({
    semi: true,
    arrowParens: true, // (story) => ..., not story => ...
    braceStyle: '1tbs', // } else {, on one line
  }),

  // Files in src/ run in the browser, so document, fetch, localStorage and the rest exist.
  {
    files: ['src/**/*.js'],
    languageOptions: {
      globals: globals.browser,
    },
  },
]);
```

`npm run lint` on the Module 2 reference solution reports five `@stylistic/no-multi-spaces` errors, one for each end-of-line comment that was lined up with extra spaces. `npm run lint:fix` changes each one like this:

```js
// Before
const MS_PER_SECOND = 1000;   // the API gives times in seconds; Date wants milliseconds
// After
const MS_PER_SECOND = 1000; // the API gives times in seconds; Date wants milliseconds
```

Your own Module 2 code will have different problems. Read each one before fixing it.

`.editorconfig` is the file from lesson 1.8.

The finished `package.json` (your version numbers will differ):

```json
{
  "name": "dashboard",
  "version": "1.0.0",
  "description": "",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint . --max-warnings 0",
    "lint:fix": "eslint . --fix",
    "check": "npm run lint && npm run build"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "module",
  "devDependencies": {
    "@eslint/js": "^10.0.1",
    "@stylistic/eslint-plugin": "^6.1.0",
    "eslint": "^10.17.0",
    "globals": "^17.15.0",
    "vite": "^8.4.4"
  }
}
```

Checking it:

```sh
npm run check      # lint prints nothing, then the build output from lesson 1.3
npm run dev        # open http://localhost:5173/ and use the app
npm run preview    # after the build: open http://localhost:4173/ and use the app again
```

In both, test the same things as in Module 2: stories load, Tab to a story title and press Enter (focus moves to the detail heading and comments load), save a story and reload (it is still saved), and set Network throttling to "Offline" and reload (the error message and "Try again" button appear).

</details>

## Exercise 2: Break it on purpose

File: `03-tooling/dashboard/src/Broken.js`. Lessons needed: 1.4 and 1.6.

Write a file that contains these five mistakes, each in its own small exported function:

1. A variable that is declared and never used.
2. A comparison with `==`.
3. A line after a `return` that can never run.
4. A variable declared twice with `let` in the same function.
5. A `switch` with no `default` case.

Run `npm run lint`. For each problem it reports, open the rule's documentation page, read why the rule exists, and fix the code. Then add an entry for each rule to `notes/errors.md`: the exact message, what caused it, and how you fixed it.

Not every mistake will be reported. When one is not, find the rule that reports it in the ESLint rules list at https://eslint.org/docs/latest/rules/, turn it on in `eslint.config.js`, and confirm it now reports your mistake. Then fix the code.

Hints:
- Declaring the same name twice with `let` or `const` is not valid JavaScript, so ESLint reports a parsing error instead of a rule (lesson 1.6). A parsing error stops every rule from running on that file, so at first it is the only problem you will see. Fix it first, then run the lint again to see the rest. Write its `notes/errors.md` entry like any other.
- To fix the redeclaration, decide what the variable is for (lesson 1.4). If it holds one value, declare it once with `const`. If its value really changes, declare it once with `let` and assign it again without `let`. Do not switch to `var` to make the error go away. `var` allows redeclaring, which hides the mistake instead of fixing it, and this course never uses `var`.
- The rules list has a search box. Search for words from the problem: "switch", "equality".
- In VS Code, `Cmd+.` on an underlined `==` offers the `eqeqeq` suggestion. Before accepting it, think about whether any value your function receives would behave differently with `===`.

*Done when:* each fix is a code change, not a disable comment, and `notes/errors.md` has an entry for each rule.

<details>
<summary>Solution</summary>

`src/Broken.js` before fixing:

```js
const label = 'unused';

export const isZero = (value) => value == 0;

export const describe = (status) => {
  switch (status) {
    case 'loading':
      return 'Loading';
    case 'error':
      return 'Failed';
  }
};

export const total = (items) => {
  return items.length;
  console.log('done');
};

export const redeclare = () => {
  let count = 1;
  let count = 2;
  return count;
};
```

`npm run lint` with the Exercise 1 config reports only one problem:

```
src/Broken.js
  21:7  error  Parsing error: Identifier 'count' has already been declared

✖ 1 problem (1 error, 0 warnings)
```

ESLint could not read the file, so no rules ran. `count` is set to 1 and then immediately to 2, and nothing reads the 1, so the variable only ever needs one value. Declare it once, with `const`:

```js
export const redeclare = () => {
  const count = 2;
  return count;
};
```

Now the file can be read and the rules run:

```
src/Broken.js
   1:7  error  'label' is assigned a value but never used  no-unused-vars
  16:3  error  Unreachable code                            no-unreachable
```

`==` and the missing `default` are not reported. ESLint's recommended set is kept to rules that almost never report correct code, and both of these patterns are sometimes written on purpose: `value == null` to match both `null` and `undefined`, or a `switch` that should do nothing for any other value. The rules that report them are `eqeqeq` and `default-case`. Add them to `eslint.config.js`, after the globals object:

```js
  // House rules on top of recommended.
  {
    rules: {
      'eqeqeq': 'error',
      'default-case': 'error',
    },
  },
```

Now the other four are reported:

```
src/Broken.js
   1:7   error  'label' is assigned a value but never used  no-unused-vars
   3:40  error  Expected '===' and instead saw '=='         eqeqeq
   6:3   error  Expected a default case                     default-case
  16:3   error  Unreachable code                            no-unreachable
```

None of these can be fixed with `--fix`. `no-unused-vars` and `eqeqeq` offer suggestions in VS Code; the other two need a decision.

`src/Broken.js` after fixing:

```js
// Exercise 2: five mistakes, each fixed by changing the code.

export const isZero = (value) => value === 0;

export const describe = (status) => {
  switch (status) {
    case 'loading':
      return 'Loading';
    case 'error':
      return 'Failed';
    default:
      throw new Error(`Unknown status: ${status}`);
  }
};

export const total = (items) => {
  console.log('done');
  return items.length;
};

export const redeclare = () => {
  const count = 2;
  return count;
};
```

How each was decided:

- **`no-unused-vars`**: nothing used `label`, so it was deleted. If it had been meant for something, the fix would be to use it.
- **`eqeqeq`**: `value == 0` is also true for `''`, `'0'`, `[]`, and `false`, because `==` converts both sides before comparing (Module 1, lesson 1.4). The function is called `isZero`, so only the number 0 should pass, and `===` is correct.
- **`default-case`**: an unknown status is a bug in the caller, so the default throws with the value in the message. Returning `undefined`, which the original did without saying so, would hide the bug.
- **`no-unreachable`**: the `console.log` was clearly meant to run, so it moved above the `return`. If it had been leftover code, deleting it would be the fix.
- **The parsing error**: `count` was declared twice, but only ever needed one value, so it became one `const`. ESLint's recommended set does include a rule for redeclaring, `no-redeclare`, but it can only ever report `var`, because the language itself refuses a second `let` or `const`. That is one more reason the course uses only `const` and `let`.

One entry in `notes/errors.md`, as an example of the format:

```md
## eqeqeq: Expected '===' and instead saw '=='

- Where: 03-tooling/dashboard/src/Broken.js:3:40
- Cause: `value == 0` converts types before comparing, so `''`, `'0'`, `[]` and `false` all count as zero.
- Fix: `value === 0`. ESLint offers this as a suggestion, not an autofix, because the change can alter behavior.
  Checked that every caller passes a number.
- Not in `recommended`. Turned on in eslint.config.js.
```

Keep the fixed `Broken.js` in the project. Nothing imports it, so it is not part of the built app, but it stays linted, so later rules check it too.

</details>

## Exercise 3: Enforce house style

File: `03-tooling/dashboard/eslint.config.js`. Lessons needed: 1.5 to 1.7.

Make the house style from `CURRICULUM.md` part of the config, so that a tool enforces it and nobody has to remember it:

- `@stylistic/quotes`: single quotes.
- `@stylistic/semi`: always.
- `@stylistic/indent`: 2 spaces.
- `prefer-const`: `const` for every variable that is never reassigned.
- `no-var`: no `var` at all.
- `eqeqeq`: already on from Exercise 2.
- `prefer-arrow-callback`: arrow functions for callbacks.
- `no-magic-numbers`, ignoring 0 and 1.

Run `npm run lint:fix`, then fix the rest by hand. Then test fix-on-save in VS Code.

Hints:
- The three `@stylistic/` rules are already on through the preset (1.5). Make all three choices visible as `customize` options rather than restating the rules in a `rules` block. Confirm with `npx eslint --print-config src/Render.js` that each one has the value you expect.
- Read the `no-magic-numbers` documentation before you fix its errors. It does not report every number: some places are allowed because the code already gives the number a name. Your job is to name the others with `UPPER_SNAKE_CASE` constants.
- `eslint.config.js` is linted too. The house style applies to it.
- For fix-on-save, make a scratch file with double quotes, four-space indentation, and a `var`. Save it and watch it change. Then delete the file.
- Exercise 2's fixed `Broken.js` uses `0` in `value === 0`. That is why `ignore` includes it.

*Done when:* the codebase passes, saving a file in VS Code fixes its formatting automatically, and you can explain which rules are formatting (stylistic, autofixable, never a bug) and which are correctness (may need a hand fix).

<details>
<summary>Solution</summary>

`eslint.config.js`:

```js
import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';

const INDENT_SPACES = 2;

export default defineConfig([
  // Build output is generated code. Never lint it.
  globalIgnores(['dist/']),

  // Correctness: ESLint's recommended rules.
  js.configs.recommended,

  // Formatting: the stylistic preset, set to the course's house style.
  stylistic.configs.customize({
    indent: INDENT_SPACES,
    quotes: 'single',
    semi: true,
    arrowParens: true, // (story) => ..., not story => ...
    braceStyle: '1tbs', // } else {, on one line
  }),

  // Files in src/ run in the browser, so document, fetch, localStorage and the rest exist.
  {
    files: ['src/**/*.js'],
    languageOptions: {
      globals: globals.browser,
    },
  },

  // House rules on top of recommended.
  {
    rules: {
      'eqeqeq': 'error',
      'default-case': 'error',
      'prefer-const': 'error',
      'no-var': 'error',
      'prefer-arrow-callback': 'error',
      'no-magic-numbers': ['error', { ignore: [0, 1] }],
    },
  },
]);
```

`npx eslint --print-config src/Render.js` confirms the three formatting rules. The real output is long JSON spread over many lines; here each rule is shortened to one line:

```
"@stylistic/quotes": [2, "single", { "allowTemplateLiterals": "always", ... }]
"@stylistic/semi": [2, "always"]
"@stylistic/indent": [2, 2, { "SwitchCase": 1, ... }]
```

In the printed config, `2` as the first item means `'error'` (`0` is off and `1` is warn).

`indent: 2` is an object property, and `no-magic-numbers` does not report numbers that are property values (its `detectObjects` option is off by default), because the property name already says what the number is. `INDENT_SPACES` is still the house style for a number, so it is named anyway.

On the Module 2 reference solution, the new rules report nothing: those files were written in the house style from the start. Your own Module 2 code probably uses `function` callbacks, a `let` that never changes, or an unnamed number somewhere. To see what each rule reports, here is a file that breaks all of them:

```js
var retries = 3
let name = "Ada";

export const greet = () => {
    return `Hello, ${name}`;
};

export const delays = [100, 200].map(function (ms) {
  return ms * retries;
});

export const isEmpty = (items) => items.length == 0;
```

```
   1:1   error  Unexpected var, use let or const instead         no-var
   1:16  error  Missing semicolon                                @stylistic/semi
   2:5   error  'name' is never reassigned. Use 'const' instead  prefer-const
   2:12  error  Strings must use singlequote                     @stylistic/quotes
   5:1   error  Expected indentation of 2 spaces but found 4     @stylistic/indent
   8:24  error  No magic number: 100                             no-magic-numbers
   8:29  error  No magic number: 200                             no-magic-numbers
   8:38  error  Unexpected function expression                   prefer-arrow-callback
  12:48  error  Expected '===' and instead saw '=='              eqeqeq

✖ 9 problems (9 errors, 0 warnings)
  6 errors and 0 warnings potentially fixable with the `--fix` option.
```

After `--fix` (or saving in VS Code):

```js
const retries = 3;
const name = 'Ada';

export const greet = () => {
  return `Hello, ${name}`;
};

export const delays = [100, 200].map((ms) => {
  return ms * retries;
});

export const isEmpty = (items) => items.length == 0;
```

Three problems are left for you: the two numbers in the array need names, and `==` needs the check described in Exercise 2. `retries = 3` was not reported, because a number assigned directly to a variable already has a name: the variable's.

`--fix` changed `var` to `let` (`no-var`) and then to `const` (`prefer-const`). It runs the fixes again until nothing more changes, so one rule's fix can lead to another's.

Formatting versus correctness, for the rules in this config:

| Rule | Kind | `--fix`? | Why |
|---|---|---|---|
| `@stylistic/quotes`, `@stylistic/semi`, `@stylistic/indent`, every other `@stylistic/` rule | Formatting | Yes | The code runs the same either way. |
| `prefer-const` | Correctness | Yes | `const` is the default (lesson 1.4). It tells the reader the value never changes, and makes an accidental reassignment an error. The fix is safe because the rule only reports variables that are never reassigned. |
| `no-var` | Correctness | Yes, when safe | `var` is never used (lesson 1.4): it ignores blocks and allows a name to be declared twice. The rule reports every `var`, but `--fix` leaves one alone when changing it would alter behavior. Those need a hand fix, usually a redesign so each variable has one declaration. |
| `prefer-arrow-callback` | Correctness | Yes, when safe | Arrow functions do not have their own `this` (Module 1, lesson 1.8). The rule skips callbacks that use `this`. |
| `eqeqeq` | Correctness | Suggestion only | Can change behavior (Exercise 2). |
| `no-magic-numbers`, `default-case`, `no-unreachable`, `no-unused-vars` | Correctness | No | The fix needs a name, a decision, or knowing what you meant. |

The short version: a formatting rule never finds a bug, and `--fix` can always apply it. A correctness rule may find a bug, and may need you to decide the fix.

</details>

---

# Glossary

- **Autofix.** A change ESLint can make to the code itself, applied with `--fix` or on save.
- **Build.** Turning source files into the files you deploy. `npm run build` puts them in `dist/`.
- **Bundle.** One output file made from many source modules.
- **Bundler.** A tool that follows imports, including into `node_modules/`, and produces bundles. Vite is the one used in this course.
- **CI (continuous integration).** A server that runs your checks on every push. It uses `npm ci`.
- **Code splitting.** Putting part of an app in a separate file that loads only when needed, using `import()`.
- **Config (ESLint).** The array in `eslint.config.js` that says which rules apply to which files.
- **Content hash.** A short code calculated from a file's contents, added to its name in `dist/` so a changed file gets a new name.
- **Dependency.** A package your code needs at runtime. Listed in `dependencies`.
- **Dev dependency.** A package used only while developing, such as a linter. Listed in `devDependencies`.
- **Dev server.** A local web server for development that serves source files and reloads the page on save. `npm run dev`.
- **Entry point.** The file a tool starts from. For Vite, `index.html`.
- **Flat config.** ESLint's configuration format since version 9: one array in `eslint.config.js`.
- **Formatter.** A tool that rewrites code layout without changing behavior. In this course, `eslint --fix` with the Stylistic rules.
- **Global.** A name available everywhere without an import, such as `document` in the browser or `process` in Node.
- **gzip.** A compression format web servers use when sending files.
- **Hot module replacement (HMR).** Swapping one changed module into the running page without reloading it.
- **Hot reload.** Updating the open page automatically when a file is saved, by HMR or by a full reload.
- **Exit code.** The number a program reports when it ends. `0` means success; anything else means failure. `echo $?` prints the last one.
- **Install script.** A command a package asks npm to run on your computer after downloading it. npm 11 installs the package but does not run the script unless the package has been approved by name.
- **Optional dependency.** A package another package uses if it can be installed, and works without if it cannot. `fsevents` is one.
- **Linter.** A tool that checks code for likely mistakes without running it.
- **Lockfile.** `package-lock.json`: the exact version of every installed package.
- **Minification.** Removing comments and whitespace and shortening names, to make files smaller.
- **Module specifier.** The text after `from` in an import: `'./Render.js'` or `'zod'`.
- **Package.** A folder with a `package.json`. Your project and every library on npm.
- **Parsing error.** ESLint could not read a file at all: invalid syntax, or a config that cannot handle the file type.
- **Plugin (ESLint).** A package that adds rules.
- **Preset (ESLint).** A ready-made config, such as `js.configs.recommended`. Also called a shared config.
- **Registry.** The server npm downloads packages from, https://www.npmjs.com.
- **Rule (ESLint).** One check, with a name such as `eqeqeq` and a documentation page.
- **Semantic versioning (semver).** `MAJOR.MINOR.PATCH` version numbers, where a major change may break your code.
- **Suggestion (ESLint).** A fix ESLint offers in the editor but does not apply with `--fix`, because it might change behavior.
- **Version range.** The versions `package.json` allows, such as `^8.4.4`.

---

# Self-check

Answer without looking anything up, then check.

1. You clone a project and run `npm install`. Which file decides the exact versions you get, and why is that file committed?
2. `package.json` says `"vite": "^7.1.2"`. Will `npm install` ever give you 7.4.0? 8.0.0? What about `~7.1.2`?
3. What does `npm ci` do differently from `npm install`, and why is that what a CI server wants?
4. Why does `import { z } from 'zod'` fail in a page served by `npx serve`, and work in a page served by Vite?
5. You save a CSS file and then a JavaScript file while the dev server is running. What happens in the browser each time?
6. Why should you test with `npm run preview` as well as `npm run dev`?
7. ESLint reports `'document' is not defined` in every file in `src/`. Is your code wrong? What do you change?
8. What are the three parts of an ESLint message, and which one do you search for?
9. Name the three things you can do about a lint error, in the order you should consider them.
10. Why will `--fix` not change `==` to `===`?
11. ESLint reports `Parsing error: Identifier 'size' has already been declared`. Did any rules run on that file?
12. You add `'@stylistic/indent': ['error', 2]` to a `rules` block, and now some code the preset accepted is reported. Why, and how do you find out what changed?
13. Which kind of rule, formatting or correctness, can find a bug?

<details>
<summary>Answers</summary>

1. `package-lock.json`. It is committed so that everyone, and the CI server, installs identical versions of every package, including the dependencies of dependencies.
2. 7.4.0, yes: `^` allows any newer version with the same major number. 8.0.0, never. With `~7.1.2`, only 7.1.x versions from 7.1.2 up, so not 7.4.0.
3. It deletes `node_modules/`, installs exactly what the lockfile lists, never changes `package.json` or the lockfile, and fails if the two disagree. A CI server needs the same versions you tested with, and needs to fail loudly when the lockfile was not committed.
4. The browser only understands import paths and URLs, and does not know about `node_modules/`. Vite rewrites package imports into paths that point at the installed package.
5. CSS: the new styles are swapped into the page without a reload, so form input and scroll position stay. JavaScript: the whole page reloads, because plain JavaScript modules cannot be swapped in safely.
6. They are different code paths. The dev server serves source files one by one. The build bundles, minifies, and rewrites paths. A problem in the build process only appears in the built version.
7. Your code is fine. ESLint does not know these files run in a browser. Add `languageOptions.globals: globals.browser` in a config object with `files: ['src/**/*.js']`.
8. Location (`file`, `line:column`), the message, and the rule name. Search for the rule name.
9. Fix the code. If the rule is wrong for the whole project, change the config with a comment explaining why. If this one line is a justified exception, add `// eslint-disable-next-line rule-name -- reason`.
10. Because it can change behavior. `value == 0` is true for `''`, `'0'`, `[]`, and `false`; `value === 0` is only true for `0`. ESLint offers it as a suggestion and leaves the decision to you.
11. No. A parsing error means ESLint could not read the file, so no rules ran on it. Here the cause is invalid JavaScript: `let count` declared twice in the same block.
12. Restating a rule replaces the preset's entry for it completely, including its options, so the preset's extra indentation settings are gone. `npx eslint --print-config <file>` shows the setting that is actually in effect. Set formatting choices through `customize` instead.
13. Correctness. Formatting rules only change how code looks, never what it does.

</details>

---

# Resources

- npm documentation, "package.json": https://docs.npmjs.com/cli/configuring-npm/package-json. The reference for every field. Read the sections on `dependencies`, `devDependencies`, and `scripts` after lesson 1.1.
- npm semver calculator: https://semver.npmjs.com. Type a package name and a range to see which published versions match.
- Vite guide: https://vite.dev/guide/. Read "Getting Started," "Features," and "Building for Production" after lesson 1.3.
- ESLint, "Configure ESLint": https://eslint.org/docs/latest/use/configure/. The configuration files page explains how flat config merges objects, with more examples than lesson 1.4.
- ESLint rules reference: https://eslint.org/docs/latest/rules/. Every core rule, with a mark for the ones in `recommended` and the ones `--fix` can apply.
- ESLint Stylistic: https://eslint.style. The "Shared Configs" guide documents every `customize` option, and the rules list covers every `@stylistic/` rule.
- EditorConfig: https://editorconfig.org. The full list of properties and which editors read the file without a plugin.
