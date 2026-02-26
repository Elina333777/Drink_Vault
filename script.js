let cart = [];
let cartCount = 0;


function addToCart(button) {

    
    let product = button.closest(".product");

   
    let name = product.querySelector("h3").innerText;
    let price = product.querySelector("p").innerText;

    
    cart.push({ name: name, price: price });

    
    cartCount++;
    document.getElementById("cartCount").innerText = cartCount;

   
    button.innerText = "Added ✓";
    setTimeout(() => {
        button.innerText = "Add to Basket";
    }, 1000);
}



function filterSelection(category) {
    let products = document.getElementsByClassName("product");

    for (let i = 0; i < products.length; i++) {
        if (category === "all") {
            products[i].style.display = "block";
        } else {
            if (products[i].classList.contains(category)) {
                products[i].style.display = "block";
            } else {
                products[i].style.display = "none";
            }
        }
    }
}


function enterSite() {
    document.getElementById("ageModal").style.display = "none";
    document.getElementById("mainContent").classList.remove("blur");
}

function exitSite() {
    alert("You must be over 18 to access this site.");
    window.location.href = "https://www.google.com";
}
function scrollToCatalogue() {
    const catalogue = document.getElementById("catalogue");
    if(catalogue) catalogue.scrollIntoView({ behavior: "smooth" });
}
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault(); // prevent actual submission
    alert("Thank you for contacting Drink Vault! We will get back to you shortly.");
    contactForm.reset();
});