import { replaceChildrenKeepingFocus } from '../shared/Focus.js';
import { loadJson, saveJson } from '../shared/Storage.js';

console.log('TodoList.js loaded');

const form = document.querySelector('[data-js="add-form"]');
const filters = document.querySelector('[data-js="filters"]');
const filterButtons = filters.querySelectorAll('[data-filter]');
const list = document.querySelector('[data-js="list"]');
const summary = document.querySelector('[data-js="summary"]');

const STORAGE_KEY = 'dom-todo:todos';

const state = {
  todos: loadJson(STORAGE_KEY, []),
  filter: 'all'
};

const FILTERS = {
  all: () => true,
  active: (todo) => !todo.done,
  done: (todo) => todo.done
};

function createTodoItem(todo) {
  const li = document.createElement('li');
  li.className = 'todo-item';
  li.dataset.id = todo.id;
  li.classList.toggle('todo-done', todo.done);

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
  deleteButton.setAttribute('aria-label', `Delete ${todo.text}`);

  li.append(checkbox, label, deleteButton);
  return li;
}

const update = (changes) => {
  Object.assign(state, changes);
  saveJson(STORAGE_KEY, state.todos);
  render();
};

function toggleTodo(id) {
  update({
    todos: state.todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ),
  });
}

function deleteTodo(id) {
  update({ todos: state.todos.filter((todo) => todo.id !== id) });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = form.elements.text.value.trim();
  if (text === '') return;

  const newTodo = { id: crypto.randomUUID(), text, done: false };

  update({ todos: [...state.todos, newTodo] });
  form.reset();
});

list.addEventListener('change', (event) => {
  const checkbox = event.target;
  if (checkbox.dataset.action !== 'toggle') return;

  const id = checkbox.closest('li').dataset.id;
  toggleTodo(id);
});

list.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action="delete"]');
  if (!button) return;

  const id = button.closest('li').dataset.id;
  deleteTodo(id);
});

filters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;

  update({ filter: button.dataset.filter });
});

function render() {
  const visible = state.todos.filter(FILTERS[state.filter]);
  const items = visible.map(createTodoItem);
  replaceChildrenKeepingFocus(list, items, form.elements.text);

  const remaining = state.todos.filter(FILTERS.active).length;
  summary.textContent = `${remaining} ${remaining === 1 ? 'item' : 'items'} left`;

  for (const button of filterButtons) {
    const isCurrent = button.dataset.filter === state.filter;
    button.setAttribute('aria-pressed', String(isCurrent));
  }
}

render();
