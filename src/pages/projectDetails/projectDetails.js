const projectDetails = document.getElementById("projectDetails");
const projectId = new URLSearchParams(window.location.search).get("id");
const project = window.portfolioProjects.find((item) => String(item.id) === projectId);

if (!project) {
    projectDetails.innerHTML = `
        <section class="project-not-found">
            <h1>Project not found</h1>
            <p>The requested project does not exist. Choose a project from the projects page.</p>
            <a href="../projects/projects.html">Back to Projects</a>
        </section>
    `;
} else {
    document.title = `${project.title} | Project Details`;
    projectDetails.innerHTML = `
        <article class="project-details">
            <header class="project-heading">
                <div class="project-copy">
                    <h1 class="project-title"></h1>
                    <p class="project-description"></p>
                </div>
                <img class="project-image" />
            </header>
            <section class="project-overview">
                <h2>Project Overview</h2>
                <p></p>
            </section>
            <section class="project-stack">
                <h2>Technologies</h2>
                <ul class="technology"></ul>
            </section>
        </article>
    `;

    const title = projectDetails.querySelector(".project-title");
    const description = projectDetails.querySelector(".project-description");
    const overview = projectDetails.querySelector(".project-overview p");
    const image = projectDetails.querySelector(".project-image");
    const technologyList = projectDetails.querySelector(".technology");

    title.textContent = project.title;
    description.textContent = project.description;
    overview.textContent = project.description;
    image.src = project.image;
    image.alt = `${project.title} project preview`;

    project.technologies.forEach((technology) => {
        const item = document.createElement("li");
        item.textContent = technology;
        technologyList.appendChild(item);
    });
}