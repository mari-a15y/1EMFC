function converterUnidade() {
    quantidade = parseFloat(document.getElementById("quantidade").value);
    origem = parseFloat(document.getElementById("origem").value);
    destino = parseFloat(document.getElementById("destino").value);
    resultado = 0;

 if (origem == 1) { 
if (destino == 1) {
resultado = quantidade;
document.getElementById("resultadoConversao").innerHTML = `${quantidade} cm = ${resultado} cm`;
} else {
if (destino == 2) {
resultado = quantidade / 100; 
 document.getElementById("resultadoConversao").innerHTML = `${quantidade} cm = ${resultado} m`;
 } else {
if (destino == 3) {
resultado = quantidade / 100000; 
document.getElementById("resultadoConversao").innerHTML = `${quantidade} cm = ${resultado} km`;
 } else {
document.getElementById("resultadoConversao").innerHTML = "Unidade inválida";
}}}
 } else {
if (origem == 2) { 
 if (destino == 1) {
 resultado = quantidade * 100; 
 document.getElementById("resultadoConversao").innerHTML = `${quantidade} m = ${resultado} cm`;
 } else {
 if (destino == 2) {
 resultado = quantidade;
document.getElementById("resultadoConversao").innerHTML = `${quantidade} m = ${resultado} m`;
} else {
if (destino == 3) {
 resultado = quantidade / 1000;
 document.getElementById("resultadoConversao").innerHTML = `${quantidade} m = ${resultado} km`;
 } else {
document.getElementById("resultadoConversao").innerHTML = "Unidade inválida";
}}}
 } else {
 if (origem == 3) { 
if (destino == 1) {
resultado = quantidade * 100000;
 document.getElementById("resultadoConversao").innerHTML = `${quantidade} km = ${resultado} cm`;
} else {
if (destino == 2) {
resultado = quantidade * 1000; 
document.getElementById("resultadoConversao").innerHTML = `${quantidade} km = ${resultado} m`;
} else {
 if (destino == 3) {
 resultado = quantidade;
 document.getElementById("resultadoConversao").innerHTML = `${quantidade} km = ${resultado} km`;
} else {
document.getElementById("resultadoConversao").innerHTML = "Unidade inválida";
}}}} else {
 document.getElementById("resultadoConversao").innerHTML = "Unidade inválida";
}}}}