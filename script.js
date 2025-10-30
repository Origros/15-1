
let timeoutId = null;

const colorDiv = document.getElementById('colorDiv');
const changeColorBtn = document.getElementById('changeColorBtn');
const cancelBtn = document.getElementById('cancelBtn');
const statusText = document.getElementById('statusText');

function changeColor() {
    changeColorBtn.disabled = true;
    statusText.textContent = 'ממתין 2 שניות לשינוי הצבע...';

    timeoutId = setTimeout(() => {
        colorDiv.style.backgroundColor = 'blue';
        changeColorBtn.disabled = false;
        statusText.textContent = 'הצבע שונה לכחול!';
        timeoutId = null;
    }, 2000);
}
function cancelColorChange() {

    if (timeoutId !== null) {
        clearTimeout(timeoutId);
        changeColorBtn.disabled = false;
        statusText.textContent = 'שינוי הצבע בוטל!';
        timeoutId = null;
    } else {
        statusText.textContent = 'אין פעולה לביטול';
    }
}

changeColorBtn.addEventListener('click', changeColor);
cancelBtn.addEventListener('click', cancelColorChange);
