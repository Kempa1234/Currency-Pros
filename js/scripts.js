var name, unit, value, type;
async function atvalto(){
    try{
        var response = await fetch("https://api.coingecko.com/api/v3/exchange_rates");
        var data = await response.json();
        name = data.rates.btc.name;

    }catch(error){
        alert(error);
    }
}




document.querySelector(".atvaltas").addEventListener("click", () => {
    atvalto()
    document.querySelector(".unit2").innerHTML = name;


})
