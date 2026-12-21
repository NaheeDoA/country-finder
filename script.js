
const searchBtn = document.getElementById("searchBtn");
const countryCode = document.getElementById("countryCode");
const result = document.getElementById("result");
const themeButton = document.getElementById("themeButton");

searchBtn.addEventListener("click", getCountry);

countryCode.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        getCountry();
    }
});

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");

    themeButton.textContent =
        document.body.classList.contains("light-mode") ? "☾" : "☀";
});

async function getCountry() {
    const code = countryCode.value.trim().toUpperCase();

    if (code === "") {
        result.innerHTML = '<p class="error">Please enter a country code.</p>';
        return;
    }

    try {
        searchBtn.disabled = true;
        result.innerHTML = '<p class="loading">Loading country information...</p>';

        const response = await fetch(
            `https://countries.dev/alpha/${encodeURIComponent(code)}`
        );

        if (!response.ok) {
            throw new Error("Country not found. Please enter a valid country code.");
        }

        const data = await response.json();

        result.innerHTML = `
            <div class="country-card">
                <div class="flag">${data.flag || ""}</div>
                <h2>${data.name || "Unknown country"}</h2>
                <p><strong>Country Code:</strong> ${data.alpha2Code || code}</p>
                <p><strong>Capital:</strong> ${data.capital || "Not available"}</p>
                <p><strong>Region:</strong> ${data.region || "Not available"}</p>
                <p><strong>Population:</strong> ${data.population?.toLocaleString() ?? "Not available"}</p>
                <p><strong>Area:</strong> ${data.area?.toLocaleString() ?? "Not available"} km²</p>
            </div>
        `;

        result.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } catch (error) {
        result.innerHTML = `<p class="error">${error.message}</p>`;
    } finally {
        searchBtn.disabled = false;
    }
}
