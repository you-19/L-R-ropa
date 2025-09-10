alert("Hola Mundo desde JS externo");
console.log("Hola Mundo desde JS externo en la consola");
document.addEventListener("DOMContentLoaded",() =>{
    const headerTitle= document.querySelector("header h1");
    if(headerTitle){
        headerTitle.textContent="TITULO WEB";
    }
    function cambiarTitulo(nuevoTitulo) {
        document.title=nuevoTitulo;
    }
    cambiarTitulo("YOU");
const btnCambiarFondo=document.getElementById("btnCambiarFondo");
    if(btnCambiarFondo){
        btnCambiarFondo.addEventListener("click",() =>{
            document.body.style.backgroundColor="#e1ede0";
        })
    }
const btnCambiarFondo1=document.getElementById("btnCambiarFondo1");
    let colorOriginal1=document.body.style.backgroundColor= "#FFF";
    let alternativo="#88b682";
    let alternado=false;
    
    if (btnCambiarFondo1){
        btnCambiarFondo1.addEventListener("click",() =>{
            if (alternado) {
                Document.body.style.backgroundColor=colorOriginal1;
             } else {
                Document.body.style.backgroundColor=alternativo;
             }
             alternado=!alternado;
        });
    }
const btnCambiarFondo2=document.getElementById("btnCambiarFondo2");
    
    function colorAleatorio() {
        return `#${Math.floor(Math.random()*16777215).toString(16).padStart(6,'0')}`;
    }
    if (btnCambiarFondo2){
        btnCambiarFondo2.addEventListener("click",() => {
            document.body.style.backgroundColor=colorAleatorio();
        });
    }
});