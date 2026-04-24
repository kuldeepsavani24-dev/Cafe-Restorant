// .....................Menu-bar..................................................
const toggleBtn = document.querySelector ('.toggle-menu button') ;
const navMenu = document.querySelector ('.nav-menu ul') ;

toggleBtn.addEventListener('click', function(){
    navMenu.classList.toggle('show');
});

// .....................Toggle-light and dark.....................................

const darkmodetoggle = document.querySelector('.dark-mode-toggle');
const body = document.querySelector('body');

darkmodetoggle.addEventListener('click', ()=>{
    body.classList.toggle('dark-mode');
    updateDarkmodeicon();
});

function updateDarkmodeicon () {
    const darkmodeicon=darkmodetoggle.querySelector('i')
    if (body.classList.contains('dark-mode')) {
        darkmodeicon.classList.remove('fa-moon');
        darkmodeicon.classList.add('fa-sun');
    } else {
        darkmodeicon.classList.add('fa-moon');
        darkmodeicon.classList.remove('fa-sun');
    }
} 

// ..............................Add to Cart.........................................

document.addEventListener('DOMContentLoaded', ()=>{
    const carticons = document.querySelectorAll('.section-3 .slide .images a');
    const cartcount = document.querySelector('.nav-icons .sp');
    const totalamount = document.querySelector('.nav-icons .total .total-amount');
    const orderbutton = document.querySelector('.nav-icons .Order-btn');


    carticons.forEach(icon => {
        icon.addEventListener('click',(event)=>{
            event.preventDefault(); // Prevent Default action of the anchor tag
            let count = parseInt(cartcount.textContent);
            count++;
            cartcount.textContent = count ;
            
            //Update total amount 
            const price=parseFloat(icon .closest('.images').dataset.price);
            let total=parseFloat(totalamount.textContent);
            total+=price 
            totalamount.textContent=total.toFixed(2);
        });
    });

    orderbutton.addEventListener('click', ()=>{
        // Reset the cart count and total amount
        cartcount.textContent='0';
        totalamount.textContent='0.00';
        //Display thank you msg
        alert('Thank you for your order ! Have a good day !')
    });
});
// ...........................star-rating system...............................

document.addEventListener('DOMContentLoaded',function(){
    const stars = document.querySelectorAll('.rating i');
    const modal = document.getElementById('thankyoumodal');
    const messageElement = document.getElementById('thankyoumessage');
    const closemodal = document.querySelector('.close');

    stars.forEach(star => {
        star.addEventListener('click', function () {
            const rating = this.getAttribute('data-rating');
            const parent = this.parentNode;

            parent.setAttribute('data-rating' , rating);

            updatestars(parent, rating);
            displaythankyou(rating);

        });
    });

    function updatestars(parent,rating) {
        const stars = parent.querySelectorAll('i');

        stars.forEach(star => {
            if (star.getAttribute('data-rating') <= rating) {
                star.classList.remove('fa-regular');
                star.classList.add('fa-solid');

            } else {
                star.classList.add('fa-regular');
                star.classList.remove('fa-solid');
                
            }
        })
    }
    function displaythankyou(rating){
        let message=' ';

        switch (rating) {
            case '5':
                message = 'Thanks for giving us a 5-star rating'
                break;
            case '4':
                message = 'Thanks for giving us a 4-star rating'
                break;
            case '3':
                message = 'Thanks for giving us a 3-star rating'
                break;
            case '2':
                message = 'Thanks for giving us a 2-star rating'
                break;
            case '1':
                message = 'Thanks for giving us a 1-star rating'
                break;
            default:
                message=''
                
        }
        messageElement.textContent = message;
        modal.style.display = 'block';
    }
    closemodal.addEventListener('click', function () {
        modal.style.display = "none";
    })

});

