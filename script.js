const body = document.getElementById('body')

const clickMe = document.getElementById('click-me');
clickMe.textContent = 'Click Me!'

function moveButton() {
    const xAxis = window.innerWidth - clickMe.offsetWidth;
    const yAxis = window.innerHeight - clickMe.offsetHeight;
    const xRandom = Math.floor(Math.random() * xAxis);
    const yRandom = Math.floor(Math.random() * yAxis);
    clickMe.style.left = xRandom + 'px';
    clickMe.style.top = yRandom + 'px';
}

function clicked() {
    clickMe.style.scale = 0;
    body.style.backgroundColor = `#000000`;
}

clickMe.addEventListener('mouseover', moveButton);
clickMe.addEventListener('click', clicked)

moveButton();