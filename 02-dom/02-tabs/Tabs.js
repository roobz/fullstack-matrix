console.log('tabs loaded');


const setUpTabs = (container) => {
  const tablist = container.querySelector('[role="tablist"]');
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];

  const selectTab = (selected) => {
    tabs.forEach((tab) => {
      const isSelected = tab === selected;
      tab.tabIndex = isSelected ? 0 : -1;
      tab.setAttribute('aria-selected', String(isSelected));
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      panel.hidden = !isSelected;
    });
    selected.focus();
  };

  tablist.addEventListener('click', (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (!tab) {
      return;
    }
    selectTab(tab);
  });

};

document.querySelectorAll('[data-js="tabs"]').forEach(setUpTabs);
