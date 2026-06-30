const form = document.getElementById("form");

form.addEventListener("submit", function (event) {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "") {
        alert("Name is required");
        event.preventDefault();
        return;
    }

    if (subject === "") {
        alert("Subject is required");
        event.preventDefault();
        return;
    }

    if (message === "") {
        alert("Message is required");
        event.preventDefault();
        return;
    }


    alert("Form submitted successfully!");
});