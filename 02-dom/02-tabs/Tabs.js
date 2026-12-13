console.log('tabs loaded');


const setUpTabs = (container) => {
  const tablist = container.querySelector('[role="tablist"]');
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
};

document.querySelectorAll('[data-js="tabs"]').forEach(setUpTabs);
