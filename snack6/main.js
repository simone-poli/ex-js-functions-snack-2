function creaContatoreAutomatico(ms) {
    let contatore = 0;



    setInterval(() => {
        contatore++;
        console.log(contatore)
    },ms)
}


creaContatoreAutomatico(1500)