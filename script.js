
function nextPage(pageNumber) {
    showPage(pageNumber);
}
// Função responsável pela navegação
function showPage(pageNumber) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById("page" + pageNumber);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


function updateCountdown() {
    const birthday = new Date("2027-01-03T15:00:00+02:00");
    const now = new Date();

    const difference = birthday - now;

    if (difference <= 0) {
        document.querySelector(".countdown").innerHTML =
            "<h3>Chegou o grande dia! 🎂💙</h3>";
        return;
    }

    document.getElementById("days").textContent =
        Math.floor(difference / (1000 * 60 * 60 * 24));

    document.getElementById("hours").textContent =
        Math.floor((difference / (1000 * 60 * 60)) % 24);

    document.getElementById("minutes").textContent =
        Math.floor((difference / (1000 * 60)) % 60);

    document.getElementById("seconds").textContent =
        Math.floor((difference / 1000) % 60);
}

updateCountdown();
setInterval(updateCountdown, 1000);

function confirmAttendance() {

    const nome = document.getElementById("guestName").value.trim();

    // Substitui pelo número de WhatsApp pretendido
    const numeroWhatsApp = "258842565786";

    if (nome === "") {
        alert("Por favor, escreve o teu nome.");
        return;
    }

    const mensagem = `Olá! Gostaria de confirmar a minha presença na festa de aniversário da Melissa Buleza. O meu nome é ${nome}.`;

    const link = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, "_blank");
}


function showWelcomePage() {

    const envelope = document.querySelector(".luxury-envelope");

    envelope.classList.add("opening");

    setTimeout(function() {

        document.querySelectorAll(".page").forEach(function(page) {
            page.classList.remove("active");
        });

        document.getElementById("pageWelcome").classList.add("active");

        envelope.classList.remove("opening");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1200);
}