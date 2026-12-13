const projectImage = new URL("../assets/project.png", document.currentScript.src).href;

window.portfolioProjects = Array.from({ length: 9 }, (_, index) => ({
    id: index + 1,
    title: "Project Title",
    description: "This is a brief description of the project, highlighting its main features and purpose.",
    technologies: ["Tools", "Tools", "Tools"],
    image: projectImage,
}));
