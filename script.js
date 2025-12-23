const text = "Hey, I'm Afrin";
let i = 0;

function type() {
    document.getElementById("text").textContent += text.charAt(i);
    i++;
    if (i < text.length) {
        setTimeout(type, 100);
    }
}

window.onload = type;

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    const mailtoLink = `mailto:afrin93444@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message)}`;

    window.location.href = mailtoLink;
});