const converter = document.querySelector(".converter")
const selectmoeda = document.querySelector(".selectmoeda")

function convertValues(){
    const inputCurrency = document.querySelector(".value").value
    const valortoconvert = document.querySelector(".baixo")
    const valorconvertido = document.querySelector(".baixo2")
    const selectmoeda = document.querySelector(".selectmoeda")

    const dolarToday = 5.16
    const euroToday = 5.90
 
    if (selectmoeda.value == "dolar"){
    valorconvertido.innerHTML = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
    }).format(inputCurrency / dolarToday)
}

if (selectmoeda.value == "euro"){
    valorconvertido.innerHTML = new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR'
    }).format(inputCurrency / euroToday)
}

valortoconvert.innerHTML = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
}).format(inputCurrency)
}


function trocarnome(){
    const namechange = document.querySelector(".cima2")
    const imgchange = document.querySelector(".imgchange")

    if (selectmoeda.value == "dolar"){
        namechange.innerHTML = "Dólar"
        imgchange.src = "./assets/estados-unidos (1) 1.png"
    }

    if (selectmoeda.value == "euro"){
        namechange.innerHTML = "Euro"
        imgchange.src = "./assets/euro.png.png"
    }

    convertValues()

}

selectmoeda.addEventListener("change", trocarnome)
converter.addEventListener("click", convertValues)