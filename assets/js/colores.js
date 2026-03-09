const boxes = document.querySelectorAll('.box-container .color-box');

const pintarNegro = (e) => {
    e.target.style.backgroundColor = 'black';
    e.target.style.color = 'white';
};

boxes.forEach(box => {
    box.addEventListener('click', pintarNegro);
});

let currentColor = '';
const keyDiv = document.getElementById('key');
const dynamicContainer = document.getElementById('dinamyc-box-container');

document.addEventListener('keydown', function (event) {
    if (event.key === 'a' || event.key === 'A') {
        currentColor = 'pink';
        keyDiv.style.backgroundColor = currentColor;
        keyDiv.style.color = 'black';
    } else if (event.key === 's' || event.key === 'S') {
        currentColor = 'orange';
        keyDiv.style.backgroundColor = currentColor;
        keyDiv.style.color = 'white';
    } else if (event.key === 'd' || event.key === 'D') {
        currentColor = 'skyblue';
        keyDiv.style.backgroundColor = currentColor;
        keyDiv.style.color = 'black';
    }
    else if (event.key === 'q' || event.key === 'Q') {
        crearNuevaCaja('purple');
    } else if (event.key === 'w' || event.key === 'W') {
        crearNuevaCaja('gray');
    } else if (event.key === 'e' || event.key === 'E') {
        crearNuevaCaja('brown');
    }
});

function crearNuevaCaja(color) {
    const nuevaCaja = document.createElement('div');
    nuevaCaja.classList.add('color-box', 'generated-box');
    nuevaCaja.style.backgroundColor = color;
    dynamicContainer.appendChild(nuevaCaja);
}
