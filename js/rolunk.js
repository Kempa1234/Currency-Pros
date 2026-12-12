new Chart(document.getElementById("coinChart"), {
    type: "line",
    data: {
        labels: ["Január", "Február", "Március", "Április", "Május", "Június"],
        datasets: [{
            label: "CPC COIN árfolyam",
            data: [1.2, 1.8, 1.5, 2.4, 3.1, 2.9]
        }]
    }
});