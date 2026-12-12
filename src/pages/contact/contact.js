const contact = document.getElementById("contact");

contact.innerHTML = `
    <section class="contact">
        <h2>Let's create something amazing together.</h2>
        <form>
            <div class="name">
                <input
                type="text"
                name="firstName"
                placeholder="First Name"
                aria-label="First Name"
                autocomplete="given-name"
                required />
                <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                aria-label="Last Name"
                autocomplete="family-name"
                required />
            </div>
            <input class="email"
            type="email"
            name="email"
            placeholder="Email"
            aria-label="Email"
            autocomplete="email"
            required />
            <textarea
            name="message"
            placeholder="Your message"
            aria-label="Your message"
            rows="10"
            required></textarea>
            <button type="submit">Send Message</button>
        </form>
    </section>
    <section class="social" aria-label="Contact details and social media">
        <p>Have a project in mind or want to collaborate? Get in touch or connect with me on social media.</p>
        <div class="methods">
            <a href="mailto:youremail@example.com">
                <i class="fa-solid fa-envelope" aria-hidden="true"></i>
                <span>youremail@example.com</span>
            </a>
            <a href="tel:+1234567890">
                <i class="fa-solid fa-phone" aria-hidden="true"></i>
                <span>+1 234 567 890</span>
            </a>
        </div>
        <h3>Follow me</h3>
        <ul class="socialLinks" aria-label="Social media links"></ul>
    </section>
`;

const socialLinks = [
    { name: "GitHub", url: "https://github.com/", icon: "fa-github" },
    { name: "Instagram", url: "https://www.instagram.com/", icon: "fa-instagram" },
    { name: "TikTok", url: "https://www.tiktok.com/", icon: "fa-tiktok" },
];

const socialLinksList = contact.querySelector(".socialLinks");

for (let i = 0; i < socialLinks.length; i++) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    const icon = document.createElement("i");

    link.href = socialLinks[i].url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", socialLinks[i].name);

    icon.className = `fa-brands ${socialLinks[i].icon}`;
    icon.setAttribute("aria-hidden", "true");

    link.appendChild(icon);
    item.appendChild(link);
    socialLinksList.appendChild(item);
};