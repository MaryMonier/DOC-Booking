function uloggIn() {
    return localStorage.getItem("loggedInUser") !== null;
}

var doctor = JSON.parse(localStorage.getItem("selectedDoctor"));

if (!doctor) {
    document.querySelector(".doctor-details").innerHTML =
        "Please go back and select a doctor first.";
} else {
    displayDoctorDetails(doctor);
}

function displayDoctorDetails(doctor) {

    document.getElementById("doctorImg").src = doctor.picture.large;

    document.getElementById("doctorName").innerText =
        "Dr. " + doctor.name.first + " " + doctor.name.last;

    document.getElementById("doctorEmail").innerText =
        "Email: " + doctor.email;

    document.getElementById("doctorPhone").innerText =
        "Phone: " + doctor.phone;

    document.getElementById("doctorAddress").innerText =
        "Address: " + doctor.location.city + ", " + doctor.location.country;

    document.getElementById("doctorSpecialty").innerText =
        "Specialty: Cardiology";

    document.getElementById("doctorExperience").innerText =
        "Experience: " + (Math.floor(Math.random() * 20 + 1)) + " years";

    document.getElementById("doctorRating").innerText =
        "Rating: " + (Math.random() * 2 + 3).toFixed(1) + "/5";
}

var bookBtn = document.getElementById("bookBtn");

if (bookBtn) {
    bookBtn.onclick = function () {
         if (!uloggIn()) {
        alert("Please login first to book an appointment");
        window.location.href = "login.html";
        return;
    }
        var appointments = JSON.parse(localStorage.getItem("appointments")) || [];

        if (!appointments.some(function(d) {
            return d.login.uuid === doctor.login.uuid;
        })) {
            appointments.push(doctor);
            localStorage.setItem("appointments", JSON.stringify(appointments));
            alert(
                "Appointment booked for Dr. " +
                doctor.name.first + " " +
                doctor.name.last
            );
        } else {
            alert("This doctor is already in your appointments!");
        }

        updateappointmentCount();
    };
}

function updateappointmentCount() {
    var countSpan = document.getElementById("appointmentCount");
    var appointments = JSON.parse(localStorage.getItem("appointments")) || [];
    if (countSpan) {
        countSpan.innerText = appointments.length;
    }
}

updateappointmentCount();