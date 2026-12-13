var name, unit, value, type;
var currency = ["ars", "amd", "aud", "azn", "bhd", "bdt", "bmd", "bob", "bam", "brl", "gbp", "bgn", "mmk", "khr", "cad", "xaf", "clp", "cny", "cop", "crc", "czk", "dkk", "dop", "egp", "etb", "eur", "gel", "ghs", "gtq", "hnl", "hkd", "huf", "xdr", "isk", "inr", "idr", "ils", "jmd", "jpy", "jod", "kzt", "kes", "kwd", "lbp", "mga", "myr", "mxn", "mdl", "mad", "twd", "nzd", "ngn", "nok", "pkr", "pgk", "pen", "php", "pln", "ron", "rub", "svc", "sar", "sgd", "zar", "krw", "lkr", "sek", "chf", "thb", "try", "usd", "ugx", "uah", "aed", "uyu", "uzs", "vef", "vnd", "xof", "zmw"];
var atvaltos = ["ARS", "AMD", "AUD", "AZN", "BHD", "BDT", "BMD", "BOB", "BAM", "BRL", "GBP", "BGN", "MMK", "KHR", "CAD", "XAF", "CLP", "CNY", "COP", "CRC", "CZK", "DKK", "DOP", "EGP", "ETB", "EUR", "GEL", "GHS", "GTQ", "HNL", "HKD", "HUF", "XDR", "ISK", "INR", "IDR", "ILS", "JMD", "JPY", "JOD", "KZT", "KES", "KWD", "LBP", "MGA", "MYR", "MXN", "MDL", "MAD", "TWD", "NZD", "NGN", "NOK", "PKR", "PGK", "PEN", "PHP", "PLN", "RON", "RUB", "SVC", "SAR", "SGD", "ZAR", "KRW", "LKR", "SEK", "CHF", "THB", "TRY", "USD", "UGX", "UAH", "AED", "UYU", "UZS", "VEF", "VND", "XOF", "ZMW"];
async function atvalto() {
    try {
        var response = await fetch("https://api.coingecko.com/api/v3/exchange_rates");
        var data = await response.json();
        for (let index = 1; index <= 2; index++) {
        var kivalasztott = document.querySelector(".kivalasztott" + index).value;    
        name = data.rates[kivalasztott].name;
        unit = data.rates[kivalasztott].unit;
        value = data.rates[kivalasztott].value;
        document.querySelector(".nev"+index).innerHTML = name;
        document.querySelector(".unit"+index).innerHTML = "Unit: " + unit;
        document.querySelector(".ertek"+index).innerHTML = "Értéke: " + value;
        }

        var response = await fetch("https://api.infojegyzet.hu/valuta/");
        var data = await response.json();
        for (let index = 1; index <= 2; index++){
            var kivalasztott = document.querySelector(".kivalasztott" + index).value;
            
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

