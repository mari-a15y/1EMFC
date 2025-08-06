function Awhile() {
    let num = document.getElementById('numPrimo').value * 1;
    let i = 2;
    let primo = true;

    while (i < num && primo) {
        if (num % i == 0) {
            primo = false;
        }
        i++;
    }

    if (primo) {
        document.getElementById('resultado').innerHTML = num + " é primo";
    } else {
        document.getElementById('resultado').innerHTML = num + " não é primo";
    }
}

function Ado() {
    let num = document.getElementById('numPrimo').value * 1;
    let i = 2;
    let primo = true;

    do {
        if (num % i == 0) {
            primo = false;
        }
        i++;
    } while (i < num && primo);

    if (primo) {
        document.getElementById('resultado').innerHTML = num + " é primo";
    } else {
        document.getElementById('resultado').innerHTML = num + " não é primo";
    }
}

function Afor() {
    let num = document.getElementById('numPrimo').value * 1;
    let primo = true;

    for (let i = 2; i < num && primo; i++) {
        if (num % i == 0) {
            primo = false;
        }
    }

    if (primo) {
        document.getElementById('resultado').innerHTML = num + " é primo";
    } else {
        document.getElementById('resultado').innerHTML = num + " não é primo";
    }
}

