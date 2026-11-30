const views = ["games", "about", "contact", "detail"];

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

export function setupNav() {
  const links = document.querySelectorAll("nav a, #logo, #detail a");
  for (let i = 0; i < links.length; i++) {
    links[i].addEventListener("click", (evt) => {
      evt.preventDefault();
      showView(links[i].getAttribute("href").slice(1));
    });
  }
}