let jugadors = []

function inicio (){

    let player = document.getElementById("jugador").value;
    jugadors.push(player)
    
    
    let output = document.getElementById("lista");
    output.innerHTML= "";
    
    for (let i= 0;i<jugadors.length;i++) {
        output.innerHTML+= `${jugadors[i]} <br> `;
    }
    
}

function final (){
    document.getElementById("arajuga").innerHTML = jugadors [0];

    let jugadorseliminat = jugadors.shift();

    jugadors.push(jugadorseliminat);

    let output = document.getElementById("lista");

    output.innerHTML = "";
    
    for (let i= 0;i<jugadors.length;i++) {
        output.innerHTML+= `${jugadors[i]} <br> `;
    }
    
}





  
    



