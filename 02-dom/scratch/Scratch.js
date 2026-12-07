console.log('Scratch.js loaded');

const intro = document.querySelector('#intro');        // the first match, or null
const paragraphs = document.querySelectorAll('p');      // every match, as a NodeList
const sameIntro = document.getElementById('intro');

const template = document.querySelector('[data-js="story-template"]');

//   <template data-js="story-template">
//     <li class="story">
//       <a class="story-link"></a>
//       <span class="meta"></span>
//     </li>
//   </template>

// const createStory = (story) => {
//   // template.content is a DocumentFragment. cloneNode(true) copies it and everything inside it.
//   const copy = template.content.cloneNode(true);
//   copy.querySelector('.story-link').textContent = story.title;
//   copy.querySelector('.story-link').href = story.url;
//   copy.querySelector('.meta').textContent = `${story.score} points`;
//   return copy;
// };


// const handleScroll = () => console.log(window.scrollY);
// window.addEventListener('scroll', handleScroll);
// window.removeEventListener('scroll', handleScroll);

const list = document.querySelector('[data-js="list"]');
const firstButton = list.querySelector('button');

firstButton.addEventListener('click', () => console.log('button'));
list.addEventListener('click', () => console.log('list'));
list.addEventListener('click', () => console.log('list, capture phase'), { capture: true });

