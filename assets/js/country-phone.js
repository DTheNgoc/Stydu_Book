document.addEventListener("DOMContentLoaded", function () {
    fetch("https://restcountries.com/v3.1/all")
        .then(res => res.json())
        .then(data => {
            const select = document.getElementById("countrySelect");
            const flag = document.getElementById("flagIcon");
            const code = document.getElementById("countryCode");

            const countries = data
                .filter(c => c.idd?.root)
                .sort((a, b) => a.name.common.localeCompare(b.name.common));

            countries.forEach(country => {
                const phoneCode = country.idd.root + (country.idd.suffixes ? country.idd.suffixes[0] : '');
                const name = country.translations?.vie?.common || country.name.common;
                const code2 = country.cca2.toLowerCase();

                const option = document.createElement("option");
                option.value = code2;
                option.textContent = `${name} (${phoneCode})`;
                option.setAttribute("data-code", phoneCode);
                option.setAttribute("data-flag", `https://flagcdn.com/w40/${code2}.png`);

                select.appendChild(option);
            });

            select.addEventListener("change", function () {
                const selected = this.options[this.selectedIndex];
                const phoneCode = selected.getAttribute("data-code");
                const flagURL = selected.getAttribute("data-flag");
                const countryName = selected.textContent.split(" (")[0]; // Lấy tên quốc gia
            
                code.textContent = phoneCode || '';
                flag.src = flagURL || '';
                flag.title = countryName; // Gắn title
            });
        })
        .catch(err => console.error("Lỗi khi lấy dữ liệu quốc gia:", err));
});
