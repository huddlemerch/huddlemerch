// Paste the form address from your email tool here (Formspree, for example).
// It must accept a POST with an "email" field. Until it is set, the form tells
// visitors that sign-ups aren't open yet and saves nothing.
const SIGNUP_URL = "";

const form = document.getElementById("notify");
const email = document.getElementById("email");
const status = document.getElementById("status");
const button = form.querySelector("button");

function say(text, bad = false) {
  status.textContent = text;
  status.classList.toggle("bad", bad);
  email.setAttribute("aria-invalid", String(bad && !email.validity.valid));
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!email.validity.valid) {
    say("Enter an email address like you@example.com.", true);
    email.focus();
    return;
  }
  if (!SIGNUP_URL) {
    say("Sign-ups aren’t open yet. Please check back soon.", true);
    return;
  }
  button.disabled = true;
  say("Adding you…");
  try {
    const response = await fetch(SIGNUP_URL, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
    });
    if (!response.ok) throw new Error(response.status);
    form.reset();
    say("You’re on the list. We’ll email you when we open.");
  } catch {
    say("That didn’t go through. Please try again.", true);
  } finally {
    button.disabled = false;
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

// The yellow dots follow the cursor. Touch screens have none to follow.
if (matchMedia("(hover: hover)").matches) {
  const dots = document.querySelector(".dots");
  let frame = 0, x = 0, y = 0;
  addEventListener("pointermove", (event) => {
    x = event.clientX;
    y = event.clientY;
    frame ||= requestAnimationFrame(() => {
      frame = 0;
      const box = dots.getBoundingClientRect();
      dots.style.setProperty("--mx", `${x - box.left}px`);
      dots.style.setProperty("--my", `${y - box.top}px`);
      dots.style.setProperty("--lit", "1");
    });
  });
  document.documentElement.addEventListener("pointerleave", () => dots.style.setProperty("--lit", "0"));
}
