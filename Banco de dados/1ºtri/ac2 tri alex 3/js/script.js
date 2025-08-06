function calcularPreco(){

    salario=parseInt(document.getElementById('salario').value)
    credito=0
    if(salario<=1300){
        credito=salario*0.2
    }else if(salario>1300&&salario<=3000){
        credito=salario*0.3
    }else if(salario>3000&&salario<=8000){
        credito=salario*0.45
    }else if(salario>8000&&salario<=10000){
        credito=salario*0.5
    }else{
        credito=salario*0.6
    }

    document.getElementById('res').innerHTML=`credito disponivel: ${credito.toFixed(2)}`

}
 