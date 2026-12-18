const form = document.querySelector("#basvuru");
const ileti = document.querySelector("#basvuru-ileti");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    ileti.textContent = "Başvurunuz alındı.";
    form.reset();
});

