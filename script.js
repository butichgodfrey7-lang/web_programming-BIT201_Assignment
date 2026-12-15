
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const menuLinks = document.getElementById("menuLinks");

menuToggle.addEventListener("click", function () {
    menuLinks.classList.toggle("open");
});

// Close menu after selecting a section
document.querySelectorAll("#menuLinks a").forEach(function (link) {
    link.addEventListener("click", function () {
        menuLinks.classList.remove("open");
    });
});

// CONTACT FORM
document.getElementById("contactForm").addEventListener("submit", function (event) {

    event.preventDefault();

    // Replace this with your real email address
    const receiver = "butichgodfrey7@gmail.com";

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value || "Website enquiry";
    const message = document.getElementById("message").value;
    const copy = document.getElementById("copy").checked;

    const body =
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message;

    let mailLink =
        "mailto:" + receiver +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

    if (copy) {
        mailLink += "&cc=" + encodeURIComponent(email);
    }

    document.getElementById("notice").textContent =
        "Your email application is opening. Please press Send to deliver your message.";

    window.location.href = mailLink;
});
