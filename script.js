const form = document.querySelector(".form-context");
const ticket = document.getElementById("ticket");
const heroHeadline = document.querySelector(".hero-headline");

const fullName = document.getElementById("full_name");
const email = document.getElementById("email_address");
const username = document.getElementById("username");
const avatarInput = document.getElementById("avatar");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const githubError = document.getElementById("githubError");

let avatarPreview = document.createElement("img");
let selectedAvatar = null;

// Avatar preview
avatarInput.addEventListener("change", function () {
    const file = this.files[0];
    if (!file) return;

    if (!["image/jpeg", "image/png"].includes(file.type)) {
        alert("Only JPG or PNG images are allowed.");
        avatarInput.value = "";
        return;
    }

    if (file.size > 500000) {
        alert("Image must be less than 500KB.");
        avatarInput.value = "";
        return;
    }

    selectedAvatar = file;
    const reader = new FileReader();
    reader.onload = () => {
        avatarPreview.src = reader.result;
        document.querySelector(".upload-box").innerHTML = `
            <img src="${reader.result}" alt="Avatar Preview" style="border-radius:50%;width:80px;height:80px;object-fit:cover;margin-bottom:10px;">
            <p>Click to change</p>
        `;
    };
    reader.readAsDataURL(file);
});

// Form submission
form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validateForm()) return;

    // Hide form & hero
    form.style.display = "none";
    heroHeadline.style.display = "none";

    ticket.hidden = false;
    generateTicket();
});

// Form validation
function validateForm() {
    let valid = true;

    if (!fullName.value.trim()) {
        nameError.textContent = "Full name is required.";
        valid = false;
    } else nameError.textContent = "";

    if (!email.value || !email.checkValidity()) {
        emailError.textContent = "Please enter a valid email.";
        valid = false;
    } else emailError.textContent = "";

    if (!username.value.trim()) {
        githubError.textContent = "GitHub username is required.";
        valid = false;
    } else githubError.textContent = "";

    if (!selectedAvatar) {
        alert("Please upload an avatar.");
        valid = false;
    }

    return valid;
}

// Generate ticket
function generateTicket() {
    ticket.innerHTML = `
        <div class="ticket-success">

        <div class="success-headline">
           <h1>
                Congrats, <span class="gradient-text">${fullName.value}</span>!<br>
                Your ticket is ready.
            </h1>

            <p class="ticket-email">
                We've emailed your ticket to
                <span class="gradient-text">${email.value}</span> and will send you updates 
                in the run up to the event.
            </p>
        </div>

            <div class="ticket-card">
                <div class="ticket-left">
                    <div class="ticket-logo">
                       <img src="logo.png" alt="Coding Conf">
                       <h3>Coding Conf</h3>
                    </div>
                    <small>Jan 31, 2025 · Austin, TX</small>

                    <div class="ticket-user">
                        <img src="${avatarPreview.src}" alt="Avatar">
                        <div>
                            <p>${fullName.value}</p>
                            <span>${username.value}</span>
                        </div>
                    </div>
                </div>

                <div class="ticket-right">
                    <span>#${Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
            </div>
        </div>
    `;
}