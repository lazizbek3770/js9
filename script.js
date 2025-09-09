let tanlanganRang = "white";
let tanlanganShakl = "kvadrat";


document.querySelectorAll('.rang').forEach(btn => {
  btn.addEventListener('click', () => {
    tanlanganRang = btn.dataset.rang;
    document.querySelectorAll('.element').forEach(element => {
      element.style.backgroundColor = tanlanganRang;
    });
  });
});


document.querySelectorAll('.shakl').forEach(btn => {
  btn.addEventListener('click', () => {
    tanlanganShakl = btn.dataset.shakl;
  
    document.querySelectorAll('.element').forEach(element => {
      element.className = 'element'; 
      element.classList.add(tanlanganShakl + '-shakl');
      element.style.backgroundColor = tanlanganRang;
    });
  });
});

document.querySelectorAll('.element').forEach(element => {
  element.classList.add('kvadrat-shakl');
});