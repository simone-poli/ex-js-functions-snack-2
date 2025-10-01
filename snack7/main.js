function eseguiEferma(messaggio,avvio,stop) {




    const interval = setInterval(() => {
        console.log(messaggio)
    }, avvio)





    setTimeout(() => {
        clearInterval(interval)
        console.log("Stop stampa")
    },stop)

}


eseguiEferma("Stampa messaggio",1000,10000)