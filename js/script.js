let cart = [];
let total = 0;

function addToCart(name,price){

    let existing =
        cart.find(item => item.name === name);

    if(existing){

        existing.qty++;

    }else{

        cart.push({
            name:name,
            price:price,
            qty:1
        });
    }

    document.getElementById("cartCount")
        .innerText = cart.length;

    updateCart();
    saveCart();
    }
function updateCart(){

     total = 0;
    let cartItems =
        document.getElementById("cartItems");

    cartItems.innerHTML = "";

    total = 0;

    cart.forEach((item,index)=>{

        total += item.price * item.qty;

        let li =
            document.createElement("li");

        li.innerHTML = `
            ${item.name}
            <br>
            ₹${item.price} × ${item.qty}

            <button onclick="increaseQty(${index})">
                +
            </button>

            <button onclick="decreaseQty(${index})">
                -
            </button>

            <button onclick="removeItem(${index})">
                ❌
            </button>
        `;

        cartItems.appendChild(li);
    });

    document.getElementById("totalPrice")
        .innerText = total;
}

function toggleCart(){

    let panel =
        document.getElementById("cartPanel");

    if(panel.style.display === "block")
        panel.style.display = "none";
    else
        panel.style.display = "block";
}

function generateBill(){

    let name =
        document.getElementById("customerName").value;

    let mobile =
        document.getElementById("customerMobile").value;

    let address =
        document.getElementById("customerAddress").value;

    let date =
        new Date().toLocaleString();

        let orderId =
    "JMK-" + Math.floor(1000 + Math.random() * 9000);

    let bill = `
JAI MAA KIRANA STORE

Order ID: ${orderId}

Date: ${date}

Customer: ${name}
Mobile: ${mobile}

Address:
${address}

--------------------------------
`;

    cart.forEach(item => {

        bill +=
            `${item.name}
Qty: ${item.qty}
₹${item.price * item.qty}

`;
    });

    bill += `
--------------------------------
TOTAL = ₹${total}
`;

    let printWindow =
        window.open('', '', 'width=600,height=600');

    printWindow.document.write(
        "<pre>" + bill + "</pre>"
    );

    printWindow.print();
}
function searchProducts(){

    let input =
        document.getElementById("search")
        .value.toLowerCase();

    let cards =
        document.querySelectorAll(".product-card");

    cards.forEach(card=>{

        let title =
            card.querySelector("h3")
            .innerText.toLowerCase();

        if(title.includes(input))
            card.style.display = "block";
        else
            card.style.display = "none";

    });
}

function increaseQty(index){

    cart[index].qty++;

    updateCart();
    saveCart();
}

function decreaseQty(index){

    if(cart[index].qty > 1){

        cart[index].qty--;

    }else{

        cart.splice(index,1);
    }

    document.getElementById("cartCount")
        .innerText = cart.length;

    updateCart();
    saveCart();
}

function removeItem(index){

    cart.splice(index,1);

    document.getElementById("cartCount")
        .innerText = cart.length;

    updateCart();
    saveCart();
}

function sendWhatsAppOrder(){

    let name =
        document.getElementById("customerName").value;

    let mobile =
        document.getElementById("customerMobile").value;

    let address =
        document.getElementById("customerAddress").value;

    if(cart.length === 0){

        alert("Cart is Empty!");
        return;
    }

    let date =
        new Date().toLocaleString();

   let orderId =
    "JMK-" +
    new Date().getDate() +
    Math.floor(1000 + Math.random() * 9000);

    let message =
`🛒 JAI MAA KIRANA STORE ORDER
    🆔 Order ID: ${orderId}
📅 ${date}

👤 Name: ${name}
📞 Mobile: ${mobile}

📍 Address:
${address}

--------------------
`;

    cart.forEach(item => {

        message +=
`${item.name}
Qty: ${item.qty}
Amount: ₹${item.price * item.qty}

`;
    });

    message +=
`--------------------
💰 Total: ₹${total}`;

    let phone =
        "918962660881";

    window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
        "_blank"
    );

setTimeout(() => {
    localStorage.removeItem("cart");

    cart = [];
    window.location.href =
        "order-success.html";

}, 1000);
}

function filterProducts(category){

    let products =
        document.querySelectorAll(".product-card");

    products.forEach(product=>{

        if(category === "all"){

            product.style.display = "block";

        }else{

            if(product.dataset.category === category){

                product.style.display = "block";

            }else{

                product.style.display = "none";
            }
        }
    });
}

function addReview(){

    let name =
        document.getElementById("reviewName").value;

    let review =
        document.getElementById("reviewText").value;

    let rating =
        document.getElementById("reviewRating").value;

    if(name === "" || review === ""){

        alert("Please fill all fields");
        return;
    }

    let container =
        document.getElementById("reviewsContainer");

    let card =
        document.createElement("div");

    card.className = "review-card";

    card.innerHTML = `
        ${rating}
        <p>${review}</p>
        <h4>- ${name}</h4>
    `;

    container.prepend(card);

saveReviews();

document.getElementById("reviewName").value = "";
document.getElementById("reviewText").value = "";

alert("Review Submitted Successfully!");
}

function saveReviews(){

    localStorage.setItem(
        "reviews",
        document.getElementById("reviewsContainer").innerHTML
    );
}

function loadReviews(){

    let reviews =
        localStorage.getItem("reviews");

    if(reviews){

        document.getElementById("reviewsContainer")
            .innerHTML = reviews;
    }
}
loadReviews();

function saveCart(){

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
}

function loadCart(){

    let savedCart =
        localStorage.getItem("cart");

    if(savedCart){

        cart = JSON.parse(savedCart);

        updateCart();

        document.getElementById("cartCount")
            .innerText = cart.length;
    }
}
loadCart();