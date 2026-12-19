const readMoreButtons = document.querySelectorAll(".read-more");

readMoreButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const details = document.getElementById(
      button.getAttribute("aria-controls"),
    );

    details.hidden = !details.hidden;

    button.textContent = details.hidden ? "Read more" : "Read less";

    button.setAttribute("aria-expanded", String(!details.hidden));
  });
});

const zoomButtons = document.querySelectorAll(".zoom-button");
const imageViewer = document.getElementById("image-viewer");
const largeImage = document.getElementById("large-image");
const closeViewer = document.getElementById("close-viewer");

zoomButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");

    largeImage.src = image.src;
    largeImage.alt = image.alt;

    imageViewer.showModal();
  });
});

closeViewer.addEventListener("click", () => {
  imageViewer.close();
});

imageViewer.addEventListener("click", (event) => {
  if (event.target === imageViewer) {
    imageViewer.close();
  }
});
