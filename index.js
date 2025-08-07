// Generate a random RGB color
function randomRGB() {
  const r = Math.floor(Math.random() *256);
  const g= Math.floor(Math.random() *256);
  const b = Math.floor(Math.random() *256);
  return `rgb(${r}, ${g}, ${b})`
  
}

// Convert RGB to Hex
function convertRgbToHex() {
    const input = document.getElementById('rgbInput').value;
    const match = input.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    if(!match) {
        document.getElementById('hexResult').textContent = 'Invalid RGB format';
        return;
    }
    let hex = '#';
for(let i = 1; i <= 3; i++) {
    let part = parseInt(match[i]).toString(16)
    if(part.length === 1 ) part = '0' + part;
    hex += part;
}
document.getElementById('hexResult').textContent = hex; 
};



//Convert Hex to RGB
function convertHexToRgb() {
    const hex = document.getElementById('hexInput').value.replace('#', '');
    if(hex.length !== 6) {
        document.getElementById('rgbResult').textContent = 'Invalid Hex';
        return;
    }
    const r = parseInt(hex.slice(0, 2), 16) //#ff8800
    const g = parseInt(hex.slice(2, 4), 16)
    const b = parseInt(hex.slice(4, 6), 16)
    document.getElementById('rgbResult').textContent = `rgb(${r}, ${g}, ${b})`;

}

// Generate 7 unique random RGB colors and display them
function generateRandomColors() {
    const  colors = [];
    while((colors.length < 6)){
        const newColor = randomRGB();
        if(!colors.includes(newColor)) {
            colors.push(newColor)
        }
    }
    const display = document.getElementById('colorDisplay');
    display.innerHTML = '';
    for(let i = 0; i < colors.length; i++) {
        const div = document.createElement('div');
        div.className = 'color-box';
        div.style.background = colors[i];
       div.textContent = colors[i];
        display.append(div)
    }


};

function updateClock() {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const seconds = now.getSeconds().toString().padStart(2, '0');

  const currentTime = `${hours}:${minutes}:${seconds}`;
  document.getElementById('liveClock').textContent = currentTime;
}

setInterval(updateClock, 1000);
updateClock(); // Initialize immediately

