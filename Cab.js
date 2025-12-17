// page selector
const homePage = document.getElementById("home-page");
const adminPage = document.getElementById("admin-page");
const passengerPage = document.getElementById("passenger-page");

// buttons
document.getElementById("adminBtn").onclick = () => changePage(adminPage);
document.getElementById("passengerBtn").onclick = () => changePage(passengerPage);

function changePage(page) {
    homePage.classList.remove("active");
    adminPage.classList.remove("active");
    passengerPage.classList.remove("active");
    page.classList.add("active");
}

function goHome() {
    homePage.classList.add("active");
    adminPage.classList.remove("active");
    passengerPage.classList.remove("active");
    document.getElementById("result").innerHTML = "";
    document.getElementById("adminResult").innerHTML = "";
}


// ================= ADMIN =================

document.getElementById("loginAdmin").onclick = () => {
    let pass = document.getElementById("adminPassword").value;
    let box = document.getElementById("adminResult");

    if (pass === "1234") {
        box.innerHTML = `
            <p>Total cabs: <strong>9</strong></p>
            <p>Routes available for:</p>
            <p>Layerpet, Santhapet, Gandhi Road, Court Centre, Bustand, Railway Station</p>
        `;
        box.style.color = "green";
    } else {
        box.innerHTML = "Incorrect password";
        box.style.color = "red";
    }
};


// ================= PASSENGER =================

// route database
const routes = {
    "LAYERPET-SANTHAPET": { d: "2.5km", t: "20min", c: "50/-" },
    "LAYERPET-GANDHI ROAD": { d: "1.5km", t: "10min", c: "30/-" },
    "LAYERPET-BUSTAND": { d: "1.5km", t: "10min", c: "30/-" },
    "LAYERPET-RAILWAY STATION": { d: "3km", t: "25min", c: "55/-" },
    "LAYERPET-COURT CENTRE": { d: "0.5km", t: "5min", c: "10/-" },

    "GANDHI ROAD-BUSTAND": { d: "1.5km", t: "10min", c: "30/-" },
    "GANDHI ROAD-SANTHAPET": { d: "2.5km", t: "20min", c: "50/-" },
    "GANDHI ROAD-COURT CENTRE": { d: "0.1km", t: "2min", c: "5/-" },
    "GANDHI ROAD-RAILWAY STATION": { d: "1.5km", t: "10min", c: "30/-" },

    "RAILWAY STATION-COURT CENTRE": { d: "1.5km", t: "10min", c: "30/-" },
    "RAILWAY STATION-SANTHAPET": { d: "2.5km", t: "20min", c: "50/-" },
    "RAILWAY STATION-BUSTAND": { d: "3.5km", t: "35min", c: "75/-" },

    "SANTHAPET-COURT CENTRE": { d: "2.5km", t: "20min", c: "50/-" },
    "SANTHAPET-BUSTAND": { d: "2.5km", t: "20min", c: "50/-" },

    "BUSTAND-COURT CENTRE": { d: "1km", t: "7min", c: "15/-" }
};

// search button
document.getElementById("checkFare").onclick = () => {
    let pick = document.getElementById("pickup").value.trim().toUpperCase();
    let drop = document.getElementById("drop").value.trim().toUpperCase();
    let result = document.getElementById("result");

    if (pick === "" || drop === "") {
        result.innerHTML = `<span style='color:red;'>Enter both locations</span>`;
        return;
    }

    let key1 = `${pick}-${drop}`;
    let key2 = `${drop}-${pick}`;

    if (routes[key1]) showFare(routes[key1]);
    else if (routes[key2]) showFare(routes[key2]);
    else result.innerHTML = `<span style='color:red;'>Route not available</span>`;
};

function showFare(info) {
    document.getElementById("result").innerHTML = `
        Distance: ${info.d}<br>
        Time: ${info.t}<br>
        Cost: ${info.c}
    `;
}
