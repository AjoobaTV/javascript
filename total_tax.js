const itemprice=499;
const quantity=3;
const taxrate=0.18;


const subtotal=itemprice*quantity;
const taxAmout=subtotal*taxrate;
const finalTotal=subtotal+taxAmout;

console.log({subtotal, taxAmout, finalTotal});