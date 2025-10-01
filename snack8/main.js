function contoAllaRovescia(numero) {

   const count = setInterval(() => {
        console.log(numero)
       if (numero === 0){
           console.log("Tempo scaduto")
        clearInterval (count)
       }
       numero --;
    },1000)
   
}


contoAllaRovescia(3)