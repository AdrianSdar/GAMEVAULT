//Switches between the different views which are games, about, contact and detail.

const views = ["games", "about", "contact", "detail"];


//Shows one view and hides the others.
export function showView(name) {
  for (let i = 0; i < views.length; i++) {
    document.querySelector("#" + views[i]).hidden = views[i] !== name;
  }

  const navLinks = document.querySelectorAll("nav a");
  for (let i = 0; i < navLinks.length; i++) {
    if (navLinks[i].getAttribute("href") === "#" + name) {
      navLinks[i].setAttribute("aria-current", "page");
    }
    else {
      navLinks[i].removeAttribute("aria-current");
    }
  }
}


//Makes the menu links switch view instead of reloading the whole page.
export function setupNav() {
  const links = document.querySelectorAll("nav a, #logo, #detail a");
  for (let i = 0; i < links.length; i++) {
    links[i].addEventListener("click", (evt) => {
      evt.preventDefault();
      showView(links[i].getAttribute("href").slice(1));
    });
  }
}