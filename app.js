const d = document.querySelector('#day');
const h = document.querySelector('#hour');
const m = document.querySelector('#minute');
const s = document.querySelector('#second');
function getTime () {
    const now = new Date();
    const nextYear = new Date(now.getFullYear()+1,0,1,0,0,0);
    const farq = nextYear - now;
    let sec = Math.floor((farq / 1000) % 60);
    let min = Math.floor((farq / 1000 / 60) % 60);
    let hour = Math.floor((farq / (1000 * 60 * 60)) % 24);
    let day = Math.floor(farq / (1000 * 60 * 60 * 24));
    d.textContent = day;
    h.textContent = hour;
    m.textContent = min;
    s.textContent = sec;
}
setInterval(() => {
    getTime();
}, 1000)