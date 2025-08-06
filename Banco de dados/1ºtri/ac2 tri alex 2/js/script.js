function calcularPreco(){
    peso=parseFloat(document.getElementById('peso').value)
    altura=parseFloat(document.getElementById('altura').value)
    imc=peso/(altura*altura)
    mensagem=``
    if(imc<18.5){
        mensagem=`Abaixo do peso`
    }else if(imc >=18.5 && imc<=24.9){
        mensagem=`peso normal ${imc.toFixed(2)}`
    }else if(imc >=25 && imc<= 29.9){
        mensagem=`sobrepeso ${imc.toFixed(2)}`
    }else{
        mensagem=`obesidade ${imc.toFixed(2)}`
    }
    document.getElementById('res').innerHTML=mensagem

}
 
 