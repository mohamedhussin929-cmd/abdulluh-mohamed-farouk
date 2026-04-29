// بيانات الجيمات
const gyms = [
    { name: "Olympia Gym", lat: 29.9737, lng: 32.5263 },
    { name: "Titanium Gym", lat: 29.9668, lng: 32.5498 },
    { name: "El Winch Gym", lat: 29.9785, lng: 32.5401 },
    { name: "Dr Fit Gym", lat: 29.9700, lng: 32.5300 }
];

// زرار أقرب جيم
function findNearestGym() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {

            const userLat = position.coords.latitude;
            const userLng = position.coords.longitude;

            let nearestGym = null;
            let minDistance = Infinity;

            gyms.forEach(gym => {
                const distance = Math.sqrt(
                    (userLat - gym.lat) ** 2 +
                    (userLng - gym.lng) ** 2
                );

                if (distance < minDistance) {
                    minDistance = distance;
                    nearestGym = gym;
                }
            });

            alert("أقرب جيم ليك: " + nearestGym.name);

            window.open(`https://www.google.com/maps?q=${nearestGym.lat},${nearestGym.lng}`);

        });
    } else {
        alert("المتصفح لا يدعم GPS");
    }
}

// زرار كل الجيمات
function openAllGyms() {
    gyms.forEach(gym => {
        window.open(`https://www.google.com/maps?q=${gym.lat},${gym.lng}`);
    });
}