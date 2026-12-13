document.querySelector(".feltoltes").addEventListener("click", () => {
    save();
})

async function save() {
    try {
        var nev = document.querySelector(".CoinNeve").value;
        var units = document.querySelector(".unitMaker").value;
        var mennyiseg = document.querySelector(".mennyiseg").value;
        var response = await fetch("https://reeldev.hu/api/6b127f0e3c454915679086/cryptopros", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                "fullname": nev,
                "unit": units,
                "quantity": mennyiseg,
            })
        });

    } catch (error) {
        alert(error);
    }
}