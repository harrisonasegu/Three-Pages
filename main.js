let count = 0;

const value = document.getElementById('value');
const increaseBtn = document.getElementById('increase');
const decreaseBtn = document.getElementById('decrease');
const resetBtn = document.getElementById('reset');

increaseBtn.addEventListener('click', () => {
    count++;
    value.textContent = count;
});

decreaseBtn.addEventListener('click', () => {
    count--;
    value.textContent = count;
});

resetBtn.addEventListener('click', () => {
    count = 0;
    value.textContent = count;
})