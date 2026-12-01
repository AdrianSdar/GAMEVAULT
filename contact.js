export function setupContact() {
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");

  form.addEventListener("submit", (evt) => {
    evt.preventDefault();
    const name = form.querySelector('[name="name"]').value;
    status.textContent = "Thanks " + name + "! Your message has been received.";
    form.reset();
  });
}