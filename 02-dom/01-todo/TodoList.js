import { replaceChildrenKeepingFocus } from '../shared/Focus.js';
import { loadJson, saveJson } from '../shared/Storage.js';

console.log('TodoList.js loaded');

const form = document.querySelector('[data-js="add-form"]');
const filters = document.querySelector('[data-js="filters"]');
const list = document.querySelector('[data-js="list"]');

const state = {
  todos: [],
  filter: 'all'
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
  render();
};

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = form.elements.text.value.trim();
  if (text === '') return;

  const newTodo = { id: crypto.randomUUID(), text, done: false };

  update({ todos: [...state.todos, newTodo] });
  form.reset();
});

function render() {
  const items = state.todos.map(createTodoItem);
  list.replaceChildren(...items);
}

render();





