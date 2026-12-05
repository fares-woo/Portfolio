const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 50);
});

header.innerHTML = `
    <a href="index.html">
        <img src="gallery/logo/logo.png" alt="Logo" width="50" height="50" />
    </a>
    <ul id="navList"></ul>
`;

const list = ["home", "about", "projects", "contact"];

list.forEach((item) => {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = `${item}.html`;
    link.textContent = item.charAt(0).toUpperCase() + item.slice(1);
    if (item === "home") {
        link.href = "index.html";
        link.classList.add("active");
    } else if (window.location.pathname.includes(item)) {
        link.classList.add("active");
        document.getElementById("navList").querySelector('a[href="index.html"]').classList.remove("active");
    }
    li.append(link);
    document.getElementById("navList").appendChild(li);
});