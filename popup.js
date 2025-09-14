document.getElementById("helpButton").addEventListener("click", () => {
  const email = "teacher@example.com";  // <-- change this to your parent/teacher email
  const subject = encodeURIComponent("I Need Help");
  const body = encodeURIComponent("I'm feeling overwhelmed and need help right now.");

  const mailtoLink = `mailto:${email}?subject=${subject}&body=${body}`;
  window.open(mailtoLink, "_blank");
});
