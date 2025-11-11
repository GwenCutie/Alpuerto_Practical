document.addEventListener("DOMContentLoaded", () => {
    // Floating glowing asterisks
    for (let i = 0; i < 30; i++) {
        const star = document.createElement("div");
        star.classList.add("forest-asterisk");
        document.body.appendChild(star);
        animateStar(star);
    }

    function animateStar(star) {
        const x = Math.random() * window.innerWidth + "px";
        const y = Math.random() * window.innerHeight + "px";
        star.style.left = x;
        star.style.top = y;
        star.style.setProperty("--x", `${Math.random() * 100 - 50}px`);
        star.style.setProperty("--y", `${Math.random() * 100 - 50}px`);
        setTimeout(() => animateStar(star), 8000);
    }

    // Fetch holidays
    const form = document.getElementById("holidayForm");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const country = document.getElementById("country").value;
            const year = document.getElementById("year").value;

            fetch(`fetch_holidays.php?country=${country}&year=${year}`)
                .then(res => res.json())
                .then(data => {
                    const results = document.getElementById("results");
                    results.innerHTML = "";
                    if (data && data.length > 0) {
                        data.forEach(holiday => {
                            const p = document.createElement("p");
                            p.textContent = `${holiday.name} - ${holiday.date}`;
                            results.appendChild(p);
                        });
                    } else {
                        results.innerHTML = "No holidays found.";
                    }
                })
                .catch(() => {
                    document.getElementById("results").innerHTML = "Error fetching data.";
                });
        });
    }
});
