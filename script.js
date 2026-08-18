document.getElementById("year").textContent = new Date().getFullYear();

const projects = document.querySelectorAll(".project-image");
projects.forEach((project) => {
  project.addEventListener("mouseenter", () => {
    project.style.transform = "scale(.99)";
    project.style.transition = "transform .35s ease";
  });
  project.addEventListener("mouseleave", () => {
    project.style.transform = "scale(1)";
  });
});
