const projectsContainer = document.getElementById("projects");

projectsContainer.innerHTML = `
    <section class="projects">
        <div class="grid"></div>
    </section>
`;

const grid = projectsContainer.querySelector(".grid");

window.portfolioProjects.forEach((project) => {
    const article = document.createElement("article");
    article.className = "card";

    const image = document.createElement("img");
    image.className = "image";
    image.src = project.image;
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
    const detailsUrl = new URL("../projectDetails/projectDetails.html", document.currentScript.src);
    detailsUrl.searchParams.set("id", project.id);
    link.href = detailsUrl;
    link.textContent = "View Project";
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const arrowIcon = document.createElement("i");
    arrowIcon.className = "fa-solid fa-arrow-right";
    arrowIcon.setAttribute("aria-hidden", "true");
    link.appendChild(arrowIcon);

    content.append(title, description, technologies, link);
    article.append(image, content);
    grid.appendChild(article);
});