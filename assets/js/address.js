document.addEventListener('DOMContentLoaded', function () {
    const citySelect = document.getElementById('city');
    const districtSelect = document.getElementById('district');
    const wardSelect = document.getElementById('ward');

    // Load dữ liệu tỉnh/thành phố
    fetch('https://provinces.open-api.vn/api/?depth=3')
        .then(response => response.json())
        .then(data => {
            data.forEach(city => {
                let option = document.createElement('option');
                option.value = city.code;
                option.text = city.name;
                citySelect.add(option);
            });

            // Khi chọn tỉnh/thành phố
            citySelect.addEventListener('change', function () {
                districtSelect.length = 1; // Xóa các quận/huyện cũ
                wardSelect.length = 1;     // Xóa các phường/xã cũ
                const selectedCity = data.find(city => city.code == this.value);

                if (selectedCity) {
                    selectedCity.districts.forEach(district => {
                        let option = document.createElement('option');
                        option.value = district.code;
                        option.text = district.name;
                        districtSelect.add(option);
                    });
                }
            });

            // Khi chọn quận/huyện
            districtSelect.addEventListener('change', function () {
                wardSelect.length = 1; // Xóa các phường/xã cũ
                const selectedCity = data.find(city => city.code == citySelect.value);
                const selectedDistrict = selectedCity.districts.find(district => district.code == this.value);

                if (selectedDistrict) {
                    selectedDistrict.wards.forEach(ward => {
                        let option = document.createElement('option');
                        option.value = ward.code;
                        option.text = ward.name;
                        wardSelect.add(option);
                    });
                }
            });
        })
        .catch(error => console.error('Lỗi tải dữ liệu tỉnh thành:', error));
});
