function abrirPopup() {

    let popup = document.querySelector(".pop-up")
    let overlay = document.querySelector("#overlay")

    if (popup) {
        popup.style.display = "flex";
        overlay.style.display = "flex";
    }
}

function fecharPopup(){

    let popup = document.querySelector(".pop-up")
    let overlay = document.querySelector("#overlay")

    if (popup) {
        popup.style.display = "none";
        overlay.style.display = "none";
    }
}