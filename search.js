 const input = document.getElementById("searchInput");
const results = document.getElementById("searchResults");

if (input && results) {

    input.addEventListener("keyup", () => {

        const value = input.value.trim().toLowerCase();

        results.innerHTML = "";

        if (value === "") return;

        const filtered = searchData.filter(item =>
            item.title.toLowerCase().includes(value)
        );

        if (filtered.length === 0) {

            results.innerHTML = "<p>No results found.</p>";
            return;

        }

        filtered.forEach(item => {

            results.innerHTML += `
                <a href="${item.url}" class="feature-card">
                    ${item.title}
                </a>
            `;

        });

    });

}