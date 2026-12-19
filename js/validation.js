const form = document.getElementById("contact-form");
const fields = [
  { id: "full-name", key: "name", label: "Name" },
  { id: "email", key: "email", label: "Email" },
  { id: "subject", key: "subject", label: "Subject" },
  { id: "message", key: "message", label: "Message" },
];
form.addEventListener("submit", (event) => {
  event.preventDefault();
  let valid = true;
  for (const field of fields) {
    const input = document.getElementById(field.id);
    const value = input.value.trim();
    let error = "";
    if (!value) error = field.label + " cannot be empty.";
    else if (field.key === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      error = "Enter a valid email address.";
    document.getElementById(field.key + "-error").textContent = error;
    input.classList.toggle("invalid", Boolean(error));
    input.setAttribute("aria-invalid", String(Boolean(error)));
    if (error) valid = false;
  }
  const status = document.getElementById("form-status");
  status.hidden = !valid;
  if (valid)
    status.textContent =
      "All fields are valid. Your message is ready (demo only; no email sent).";
});
