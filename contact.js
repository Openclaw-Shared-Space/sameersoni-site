(() => {
  const form = document.querySelector(".contact-form");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const defaultBtnText = submitBtn ? submitBtn.textContent : "Send Message";

  function showStatus(kind, heading, detail) {
    statusEl.className = `form-status form-status-${kind}`;
    statusEl.setAttribute("role", kind === "error" ? "alert" : "status");
    statusEl.replaceChildren();

    const title = document.createElement("p");
    title.className = "form-status-title";
    title.textContent = heading;

    const text = document.createElement("p");
    text.className = "form-status-text";
    text.textContent = detail;

    statusEl.append(title, text);
    statusEl.hidden = false;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    statusEl.hidden = true;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }

    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const isJson = (response.headers.get("content-type") || "").includes("application/json");
      const data = isJson ? await response.json().catch(() => null) : null;

      if (response.ok && data && data.ok) {
        form.reset();
        showStatus(
          "success",
          "Message sent.",
          data.message || "Your message has been delivered to hello@sameersoni.cv."
        );
        return;
      }

      if (response.status === 403 || response.status === 429) {
        showStatus(
          "error",
          data && data.heading ? data.heading : "Too many messages right now.",
          (data && data.error) ||
            "Please wait a few minutes and try again, or email hello@sameersoni.cv directly."
        );
        return;
      }

      showStatus(
        "error",
        (data && data.heading) || "Couldn't send message.",
        (data && data.error) ||
          "Something went wrong. Please try again or email hello@sameersoni.cv directly."
      );
    } catch {
      showStatus(
        "error",
        "Network error.",
        "Couldn't reach the server. Please check your connection or email hello@sameersoni.cv directly."
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultBtnText;
      }
    }
  });
})();
