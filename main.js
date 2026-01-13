
const carts = document.querySelectorAll('.card-body');
const totalPriceEl = document.querySelector('.total');


function updateTotal() {
  let total = 0;

  carts.forEach(cart => {
    const price = parseFloat(cart.querySelector('.unit-price').textContent);
    const quantity = parseInt(cart.querySelector('.quantity').textContent);
    total += price * quantity;
  });

  totalPriceEl.textContent = total + ' $';
}


carts.forEach(cart => {
  const plusBtn = cart.querySelector('.fa-plus-circle');
  const minusBtn = cart.querySelector('.fa-minus-circle');
  const quantityEl = cart.querySelector('.quantity');
  const trashBtn = cart.querySelector('.fa-trash-alt');
  const heartBtn = cart.querySelector('.fa-heart');


  plusBtn.addEventListener('click', () => {
    quantityEl.textContent = parseInt(quantityEl.textContent) + 1;
    updateTotal();
  });

  minusBtn.addEventListener('click', () => {
    let qty = parseInt(quantityEl.textContent);
    if (qty > 0) {
      quantityEl.textContent = qty - 1;
      updateTotal();
    }
  });


  trashBtn.addEventListener('click', () => {
    cart.parentElement.remove(); 
    updateTotal();
  });


  heartBtn.addEventListener('click', () => {
    heartBtn.classList.toggle('liked');
    
    if (heartBtn.classList.contains('liked')) {
      heartBtn.style.color = 'red';
    } else {
      heartBtn.style.color = 'black';
    }
  });
});

updateTotal();
