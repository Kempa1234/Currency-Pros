var date, amount, from, to, result;

async function getValuta() {
    try {
        var response = await fetch("https://api.infojegyzet.hu/valuta/");
        var data = await response.json();
        date = data.date;
        amount = data.amount;
        from = data.from;
        to = data.to;
        result = data.result;

        document.querySelector(".datum").innerHTML = "dátum: " + date;
        document.querySelector(".amount").innerHTML = "mennyit: " + amount;
        document.querySelector(".from").innerHTML = "miből: " + from;
        document.querySelector(".to").innerHTML = "mibe: " + to;
        document.querySelector(".result").innerHTML = "értéke: " + result;
    }
    catch (error) {
        alert(error);
    }

}

