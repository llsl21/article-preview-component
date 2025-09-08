const shareButtons = document.querySelectorAll(".share-button");
const socialLinks = document.querySelector(".card__social-links");

if (!shareButtons) {
  throw new Error("shareButton not found.");
}
if (!socialLinks) {
  throw new Error("socialLinks not found.");
}

shareButtons.forEach((shareButton) => {
  shareButton.addEventListener("click", () => {
    socialLinks.classList.toggle("active");
  });
});
