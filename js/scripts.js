var name, unit, value, type;
var currency = ["ars", "amd", "aud", "azn", "bhd", "bdt", "bmd", "bob", "bam", "brl", "gbp", "bgn", "mmk", "khr", "cad", "xaf", "clp", "cny", "cop", "crc", "czk", "dkk", "dop", "egp", "etb", "eur", "gel", "ghs", "gtq", "hnl", "hkd", "huf", "xdr", "isk", "inr", "idr", "ils", "jmd", "jpy", "jod", "kzt", "kes", "kwd", "lbp", "mga", "myr", "mxn", "mdl", "mad", "twd", "nzd", "ngn", "nok", "pkr", "pgk", "pen", "php", "pln", "ron", "rub", "svc", "sar", "sgd", "zar", "krw", "lkr", "sek", "chf", "thb", "try", "usd", "ugx", "uah", "aed", "uyu", "uzs", "vef", "vnd", "xof", "zmw"];
async function atvalto() {
    try {
        var response = await fetch("https://api.coingecko.com/api/v3/exchange_rates");
        var data = await response.json();
        for (let index = 1; index <= 2; index++) {
        var kivalasztott = document.querySelector(".kivalasztott" + index).value;    
        name = data.rates[kivalasztott].name;
        unit = data.rates[kivalasztott].unit;
        value = data.rates[kivalasztott].value;
        type = data.rates[kivalasztott].type;
        document.querySelector(".nev"+index).innerHTML = name;
        document.querySelector(".unit"+index).innerHTML = "Unit: " + unit;
        document.querySelector(".ertek"+index).innerHTML = "Értéke: " + value;
        document.querySelector(".fajta"+index).innerHTML = "Fajta: " + type;
        }

    } catch (error) {
        alert(error);
    }
}



for (let index = 0; index < currency.length; index++) {

    document.querySelector(".form-select").innerHTML += `<option value="${currency[index]}" class="${currency[index]}">${currency[index]}</option>`
    document.querySelector(".kivalasztott2").innerHTML += `<option value="${currency[index]}" class="${currency[index]}">${currency[index]}</option>`

}
document.querySelector(".atvaltas").addEventListener("click", () => {
    
        atvalto()

})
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
