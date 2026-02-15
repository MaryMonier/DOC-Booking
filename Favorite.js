var container = document.getElementById("doctorsContainer");
var favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function displayFavorites() {
    container.innerHTML = "";

    if (favorites.length === 0) {
        container.innerHTML = "<h2>No favorite doctors ❤️</h2>";
        return;
    }

    favorites.forEach(function (doctor, index) {
        container.innerHTML += `
            <div class="card">
                <img src="${doctor.picture.large}" class="doctor-img">
                <h3>Dr. ${doctor.name.first} ${doctor.name.last}</h3>
                <p>${doctor.location.city}, ${doctor.location.country}</p>

                <button class="remove-btn" onclick="removeFromFavorites(${index})">
                    Remove ❌
                </button>
                
                <a href="./index.html" class="remove-btn">Back</a>

            </div>
        `;
    });
}

displayFavorites();
function removeFromFavorites(index) {
    favorites.splice(index, 1);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    displayFavorites();
}
