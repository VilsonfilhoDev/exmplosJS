function adivinhar(){
    let numeros = 50;
    let chute = prompt("COLOQUE UM NUMERO DE 1 Á 100")
    if(chute >  numeros){
        alert("Seu Numero e Maior😎😎")     
    }
    else if(chute == numeros)
        {
        alert("Seu numero esta certo😎😮‍💨")
    }else{
        alert("Seu numero é menor 😖😁")
    }
}