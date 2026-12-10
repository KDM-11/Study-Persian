
// Shows a green (good) or red (bad) message under the boxes
function showMessage(text, kind) {
    var message = document.getElementById("message");
    message.className = "message " + kind;
    message.textContent = text;
}

// Log in button
async function logIn() {
    var email = document.getElementById("email").value.trim();
    var password = document.getElementById("password").value;

    if (email == "" || password == "") {
        showMessage("Enter your email or username, and your password.", "bad");
        return;
    }

    // Usernames can't contain "@", so no "@" means it is a username.
    // The database gives back the email only if the password is right.
    if (email.indexOf("@") == -1) {
        var lookup = await db.rpc("email_for_login", { name: email, pass: password });

        if (lookup.error) {
            showMessage("Could not log in. Try again.", "bad");
            return;
        }
        if (!lookup.data) {
            showMessage("Invalid login credentials", "bad");
            return;
        }
        email = lookup.data;
    }

    var result = await db.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (result.error) {
        showMessage(result.error.message, "bad");
        return;
    }

    window.location.href = "colloquial.html";
}
