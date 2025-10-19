const body = document.body;
const colorCode = document.getElementById('colorCode');
const changeColorBtn = document.getElementById('changeColor');

function getRandomColor() {
    const characters = '0123456789ABCDEF'
    let color = '#'
    for (let i = 0; i < 6; i++) {
        color += characters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function changeColor() {
  const newColor = getRandomColor();
  body.style.backgroundColor = newColor;
  colorCode.textContent = newColor;
  colorCode.style.color = newColor;
}

changeColorBtn.addEventListener('click', changeColor);

body.style.backgroundColor = '#000000ff'
colorCode.style.color = '#000000ff'
