document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});
document.getElementById("copyEmail").addEventListener("click", () => {
    const email = document.getElementById("email").innerText;
    navigator.clipboard.writeText(email)
        .then(() => alert("Email скопирован: " + email))
        .catch(() => alert("Не удалось скопировать email"));
});

    