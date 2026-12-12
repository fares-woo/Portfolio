const projectsContainer = document.getElementById("projects");
const projectImage = new URL("../../assets/project.png", document.currentScript.src);

projectsContainer.innerHTML = `
    <section class="projects">
        <div class="grid"></div>
    </section>
`;

const grid = projectsContainer.querySelector(".grid");

const projects = [
    {
        id: 1,
        title: "Project Title",
        description: "This is a brief description of the project, highlighting its main features and purpose.",
        technologies: ["HTML", "CSS", "JavaScript"],
    },
    {
        id: 2,
        title: "Project Title",
        description: "This is a brief description of the project, highlighting its main features and purpose.",
        technologies: ["HTML", "CSS", "JavaScript"],
    },
    {
        id: 3,
        title: "Project Title",
        description: "This is a brief description of the project, highlighting its main features and purpose.",
        technologies: ["HTML", "CSS", "JavaScript"],
    },
    {
        id: 4,
        title: "Project Title",
        description: "This is a brief description of the project, highlighting its main features and purpose.",
        technologies: ["HTML", "CSS", "JavaScript"],
    },
    {
        id: 5,
        title: "Project Title",
        description: "This is a brief description of the project, highlighting its main features and purpose.",
        technologies: ["HTML", "CSS", "JavaScript"],
    },
    {
        id: 6,
        title: "Project Title",
        description: "This is a brief description of the project, highlighting its main features and purpose.",
        technologies: ["HTML", "CSS", "JavaScript"],
    },
    {
        id: 7,
        title: "Project Title",
        description: "This is a brief description of the project, highlighting its main features and purpose.",
        technologies: ["HTML", "CSS", "JavaScript"],
    },
    {
        id: 8,
        title: "Project Title",
        description: "This is a brief description of the project, highlighting its main features and purpose.",
        technologies: ["HTML", "CSS", "JavaScript"],
    },
    {
        id: 9,
        title: "Project Title",
        description: "This is a brief description of the project, highlighting its main features and purpose.",
        technologies: ["HTML", "CSS", "JavaScript"],
    }
];

projects.forEach((project) => {
    const article = document.createElement("article");
    article.className = "card";

    const image = document.createElement("img");
    image.className = "image";
    image.src = projectImage;
    image.alt = `${project.title} project preview`;
    image.loading = "lazy";

    const content = document.createElement("div");
    content.className = "content";

    const title = document.createElement("h2");
    title.className = "title";
    title.textContent = project.title;

    const description = document.createElement("p");
    description.className = "description";
    description.textContent = project.description;

    const technologies = document.createElement("ul");
    technologies.className = "technology";
    project.technologies.forEach((technology) => {
        const li = document.createElement("li");
        li.textContent = technology;
        technologies.appendChild(li);
    });

    const link = document.createElement("a");
    link.className = "view";
    link.href = "../projectDetails/projectDetails.html";
    link.textContent = "View Project";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    content.append(title, description, technologies, link);
    article.append(image, content);
    grid.appendChild(article);
});