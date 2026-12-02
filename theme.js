//Toggles between light and dark theme.

//Switches the data theme attribute when the button is clicked.
export function setupTheme() {
  const root = document.documentElement;
  const button = document.querySelector("#theme-toggle");

  button.addEventListener("click", () => {
    if (root.getAttribute("data-theme") === "light") {
      root.setAttribute("data-theme", "dark");
    }
    else {
      root.setAttribute("data-theme", "light");
    }
  });
}