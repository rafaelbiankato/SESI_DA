
function calcular(){


    var campoPao = document.getElementById("pao").value;
    var campoBolo = document.getElementById("bolo").value;
    var campoCafe = document.getElementById("cafe").value;
    var camporesultado = document.getElementById("resultado");

    var resultado = 0;

    resultado = (campoPao * 1.00) + (campoBolo * 15.00)  + (campoCafe * 5.00);


    alert(resultado);

    camporesultado.innerHTML = "AMANHA VAMOS TERMINAR!"

    for(var i=0; i < 10; i++){
        alert("Bom dia Bruno");
    }

}


// function teste(){
//     var campoPao = document.getElementById("pao");

//     if(campoPao.value > 50){
//         campoPao.value = 50;
//     }
// }