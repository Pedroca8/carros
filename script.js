let prevButton = document.getElementById('prev')
let nextButton = document.getElementById('next')
let container = document.querySelector('.container')
let itens = container.querySelectorAll('.lista .itens')
let indicadores = document.querySelector('.indicadores')
let dots = indicadores.querySelectorAll('ul li')

let active = 0 
let firstPosition = 0
let lastPosition = itens.length - 1 

nextButton.onclick = () => {
    let itemOld = container.querySelector('.lista .itens.active')
    itemOld.classList.remove('active')

    active = active + 1 > lastPosition ? 0 : active + 1
    itens[active].classList.add('active')
}

prevButton.onclick = () => {
    let itemOld = container.querySelector('.lista .itens.active')
    itemOld.classList.remove('active')

    active = active - 1 < firstPosition ? lastPosition : active - 1
    itens[active].classList.add('active')
}


