async function getRandomUser(){
    try{
        var response = await fetch("https://api.infojegyzet.hu/");
        var data = await response.json();
    }catch(error){
        alert(error);
    }
}

