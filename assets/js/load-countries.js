// load-countries.js

fetch('https://restcountries.com/v3.1/all')
    .then(response => response.json())
    .then(data => {
        const nationSelect = document.getElementById('nation');
        data.sort((a, b) => a.name.common.localeCompare(b.name.common));
        data.forEach(country => {
            const option = document.createElement('option');
            option.value = country.cca2;
            option.text = country.name.common;
            nationSelect.appendChild(option);
        });
    })
    .catch(error => console.error('Có lỗi khi tải quốc gia:', error));
