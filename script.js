const button = document.getElementById("themeBtn");
let darkTheme = true;

button.addEventListener("click", () => {
    document.body.classList.toggle("light");
    button.textContent = document.body.classList.contains("light")
        ? "Тёмный фон"
        : "Светлый фон";
});






function filterYoutubers(country) {
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        if (country === "all") {
            card.style.display = "block";
        } else if (card.dataset.country === country) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}




function searchYoutubers() {
    const input = document.getElementById("searchInput");
    const filter = input.value.toLowerCase();
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        const title = card.querySelector("h2");
        const text = title.textContent;
        const lowerText = text.toLowerCase();

        title.innerHTML = text;

        if (lowerText.includes(filter)) {
            card.style.display = "block";

            if (filter !== "") {
                const start = lowerText.indexOf(filter);
                const end = start + filter.length;

                const highlighted =
                    text.substring(0, start) +
                    "<span class='highlight'>" +
                    text.substring(start, end) +
                    "</span>" +
                    text.substring(end);

                title.innerHTML = highlighted;
            }
        } else {
            card.style.display = "none";
        }
    });
}

