const header = document.getElementById("header");
const siteRoot = new URL("../../", document.currentScript.src);

window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 50);
});

header.innerHTML = `
    <a href="${new URL("index.html", siteRoot)}">
        <img class="img" alt="logo" width="50" height="50" />
    </a>
    <ul id="navList"></ul>
`;

const img = header.querySelector("img");
img.src = new URL("public/logo.png", siteRoot);

const list = ["home", "about", "projects", "contact"];
const pagePaths = {
    home: "index.html",
    about: "src/pages/about/about.html",
    projects: "src/pages/projects/projects.html",
    contact: "src/pages/contact/contact.html",
};

list.forEach((item) => {
    const li = document.createElement("li");
    const link = document.createElement("a");
    const target = new URL(pagePaths[item], siteRoot);
    link.href = target;
    link.textContent = item.charAt(0).toUpperCase() + item.slice(1);
    if (item === "home" && (window.location.pathname === siteRoot.pathname || window.location.pathname.endsWith("/index.html"))) {
        link.classList.add("active");
    } else if (item !== "home" && window.location.pathname === target.pathname) {
        link.classList.add("active");
    }
    li.append(link);
    document.getElementById("navList").appendChild(li);
});