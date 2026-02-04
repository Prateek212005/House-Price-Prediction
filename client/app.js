const apiUrl = "http://127.0.0.1:5000";

let bhk = 2;
let bath = 2;

window.onload = function () {
    fetch(apiUrl + "/get_location_names")
        .then(res => res.json())
        .then(data => {
            const locationSelect = document.getElementById("location");
            data.locations.forEach(loc => {
                const option = document.createElement("option");
                option.value = loc;
                option.text = loc;
                locationSelect.appendChild(option);
            });
        });

    setupPills("bhk", value => bhk = value);
    setupPills("bath", value => bath = value);
};

function setupPills(id, callback) {
    document.querySelectorAll(`#${id} button`).forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll(`#${id} button`)
                .forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            callback(parseInt(btn.dataset.value));
        };
    });
}

function estimatePrice() {
    const sqft = document.getElementById("sqft").value;
    const location = document.getElementById("location").value;

    if (!sqft || sqft <= 0) {
        alert("Please enter a valid area in square feet");
        return;
    }

    const formData = new FormData();
    formData.append("total_sqft", sqft);
    formData.append("bhk", bhk);
    formData.append("bath", bath);
    formData.append("location", location);

    fetch(apiUrl + "/predict_home_price", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        if (data.error) {
            alert(data.error);
            return;
        }

        let price = data.estimated_price;
        let displayText = "";

        if (price >= 100) {
            displayText = "₹ " + (price / 100).toFixed(2) + " Cr";
        } else {
            displayText = "₹ " + price.toFixed(2) + " Lakh";
        }

        document.getElementById("result").innerText = displayText;
    })
    .catch(() => {
        alert("Server error. Please try again.");
    });
}
