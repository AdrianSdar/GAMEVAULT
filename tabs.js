//Tabs for info, review and screenshots.

const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

//Shows the selected tab and the panel.
export function selectTab(selectedTab) {
  tabs.forEach((tab) => {
    tab.setAttribute("aria-selected", String(tab === selectedTab));
     if (tab === selectedTab) {
      tab.tabIndex = 0;
    }
    else {
      tab.tabIndex = -1;
    }
  });

  const targetId = selectedTab.getAttribute("aria-controls");
  panels.forEach((panel) => {
    panel.hidden = panel.id !== targetId;
  });
}

//Selects the first tab again
export function firstTab() {
  selectTab(tabs[0]);
}

//Makes it possible to click and use arrow keys to switch between the tabs
export function setupTabs() {
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        const next = tabs[(index + 1) % tabs.length];
        selectTab(next);
        next.focus();
      }
      else if (event.key === "ArrowLeft") {
        const prev = tabs[(index - 1 + tabs.length) % tabs.length];
        selectTab(prev);
        prev.focus();
      }
    });
  });
}