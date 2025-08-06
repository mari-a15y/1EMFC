function calcularPreco(){
    tipo=document.getElementById('tipo').value
    distancia=parseFloat(document.getElementById('distancia').value)
    hora=parseInt(document.getElementById('hora').value)
    dia=(document.getElementById('dia').value)
    precokm=0
    if (tipo == "comum") {
        precokm = 2.5;
    } else if (tipo == "premium") {
        precokm = 4.5;
    } else if (tipo== "vip") {
        precokm = 7.8;
    }
    valortotal = precokm * distancia;
    if (hora >= 0 && hora < 6) {
        valortotal = valortotal * 1.2; 
    } else if ((hora >= 6 && hora < 10) || (hora >= 17 && hora < 20)) {
        if (dia !== "sabado" && dia !== "domingo") {
            valortotal = valortotal * 1.15; 
        }
    } else if (dia == "domingo" && hora >= 15 && hora < 17) {
        valortotal = valortotal * 0.9; 
    }
    if (distancia > 100) {
        valortotal = valortotal + 50;
    }
    document.getElementById('res').innerHTML=`o valor total é ${valortotal.toFixed(2)}`
}
 
 