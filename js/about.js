const about = document.getElementById("about");

about.innerHTML = `
    <article class="about">
        <h1>About Me</h1>
        <p>I'm a computer science student with a growing interest in web development and the ways thoughtful design can make technology easier to use. I enjoy building small projects that help me put what I learn into practice, from structuring a page to adding interactive features with JavaScript.</p>
        <p>When I work on a project, I focus on understanding the problem first, keeping the code clear, and improving the result through testing and feedback. I'm continuing to develop my skills in front-end development and computer science, and I use each new project as a chance to learn something useful.</p>
        <p>My goal is to create useful, accessible websites while learning something new with every project I build. Outside of coding, I enjoy exploring new ideas and finding inspiration in the world around me.</p>
        <p>I believe patience and curiosity are important parts of learning, and I bring both to every new challenge.</p>
        <a href="cv.html" target="_blank" rel="noopener noreferrer">Download CV</a>
    </article>
    <section class="skills">
        <h2>Skills</h2>
        <ul class="list" aria-label="Development skills"></ul>
    </section>
`;

const skills = [
    "fa-brands fa-html5",
    "fa-brands fa-css3-alt",
    "fa-brands fa-js",
    "fa-brands fa-react",
    "fa-brands fa-node-js",
    "fa-brands fa-python",
    "fa-brands fa-git-alt",
    "fa-brands fa-github",
    "fa-brands fa-bootstrap",
    "fa-brands fa-sass",
    "fa-brands fa-npm",
    "fa-brands fa-linux",
    "fa-brands fa-java",
    "fa-brands fa-php",
    "fa-brands fa-wordpress",
    "fa-brands fa-figma",
    "fa-brands fa-docker",
    "fa-solid fa-database",
    "fa-solid fa-terminal",
    "fa-solid fa-code"
];

const skillsList = document.querySelector(".list");

for (const skill of skills) {
    const skillElement = document.createElement("li");
    const iconElement = document.createElement("i");

    iconElement.className = skill;
    iconElement.setAttribute("aria-hidden", "true");
    skillElement.append(iconElement);
    skillsList.appendChild(skillElement);
};