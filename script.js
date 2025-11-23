document.addEventListener('DOMContentLoaded', () => {
    // --- WEB STORAGE & CART ---
    let cart = JSON.parse(sessionStorage.getItem('shoppingCart')) || [];

    const updateCartCount = () => {
        const cartCount = document.getElementById('cart-count');
        if (cartCount) {
            cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
        }
    };

    const saveCart = () => {
        sessionStorage.setItem('shoppingCart', JSON.stringify(cart));
        updateCartCount();
    };

    const addToCart = (name, price) => {
        const existingItem = cart.find(item => item.name === name);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ name, price, quantity: 1 });
        }
        saveCart();
        alert(`${name} has been added to your cart.`);
    };

    const removeFromCart = (name) => {
        cart = cart.filter(item => item.name !== name);
        saveCart();
        displayCart(); // Refresh the cart display
    };

    // "Add to Cart" button functionality
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const name = e.target.dataset.name;
            const price = parseFloat(e.target.dataset.price);
            addToCart(name, price);
        });
    });

    // --- SHOPPING CART MODAL ---
    const cartModal = document.getElementById('cart-modal');
    const viewCartLink = document.getElementById('view-cart-link');
    const modalContent = cartModal.querySelector('.modal-content');

    const displayCart = () => {
        modalContent.innerHTML = ''; // Clear previous content
        const closeButton = document.createElement('span');
        closeButton.classList.add('close-button');
        closeButton.innerHTML = '&times;';
        closeButton.onclick = () => cartModal.style.display = 'none';
        
        const title = document.createElement('h2');
        title.textContent = 'Your Shopping Cart';
        modalContent.append(closeButton, title);

        if (cart.length === 0) {
            modalContent.insertAdjacentHTML('beforeend', '<p>Your cart is empty.</p>');
            return;
        }

        let total = 0;
        const cartTable = document.createElement('table');
        cartTable.innerHTML = `
            <thead>
                <tr>
                    <th>Item</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody></tbody>
        `;
        const tbody = cartTable.querySelector('tbody');
        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.name}</td>
                <td>$${item.price.toFixed(2)}</td>
                <td>${item.quantity}</td>
                <td>$${itemTotal.toFixed(2)}</td>
                <td><button class="remove-from-cart-btn" data-name="${item.name}">Remove</button></td>
            `;
            tbody.appendChild(row);
        });

        modalContent.appendChild(cartTable);
        modalContent.querySelectorAll('.remove-from-cart-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                removeFromCart(e.target.dataset.name);
            });
        });

        const totalEl = document.createElement('h3');
        totalEl.textContent = `Grand Total: $${total.toFixed(2)}`;
        modalContent.appendChild(totalEl);

        // Add Checkout Button
        const checkoutButton = document.createElement('button');
        checkoutButton.textContent = 'Proceed to Checkout';
        checkoutButton.style.marginTop = '1rem';
        checkoutButton.onclick = () => {
            if (cart.length > 0) {
                alert('Thank you for your purchase! Your checkout is complete.');
                cart = []; // Clear the cart array
                saveCart(); // Update storage and UI
                cartModal.style.display = 'none'; // Close the modal
            }
        };
        modalContent.appendChild(checkoutButton);
        cartModal.style.display = 'block';
    };

    if (viewCartLink) {
        viewCartLink.addEventListener('click', (e) => {
            e.preventDefault();
            displayCart();
        });
    }

    // Close modal if clicked outside of the content
    window.onclick = (event) => {
        if (event.target == cartModal) {
            cartModal.style.display = "none";
        }
    }

    // --- NEWSLETTER SUBSCRIPTION ---
    const subscribeForm = document.getElementById('subscribe-form');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('email-input');
            const email = emailInput.value;
            const subscribeMessage = document.getElementById('subscribe-message');

            if (email) {
                // Using localStorage to remember the subscription
                localStorage.setItem('newsletterSubscribed', 'true');
                localStorage.setItem('subscribedEmail', email);
                subscribeMessage.textContent = `Thank you for subscribing, ${email}!`;
                subscribeMessage.style.color = 'green';
                emailInput.value = '';
            }
        });
    }

    // --- CUSTOMER FEEDBACK FORM ---
    const feedbackForm = document.getElementById('feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('feedback-name').value;
            const message = document.getElementById('feedback-message').value;
            const responseEl = document.getElementById('feedback-response');

            // Store feedback in localStorage
            const feedback = { name, message, date: new Date().toISOString() };
            let feedbacks = JSON.parse(localStorage.getItem('feedbacks')) || [];
            feedbacks.push(feedback);
            localStorage.setItem('feedbacks', JSON.stringify(feedbacks));

            responseEl.textContent = `Thank you for your feedback, ${name}!`;
            responseEl.style.color = 'green';
            feedbackForm.reset();
        });
    }

    // --- CUSTOM ORDER FORM ---
    const orderForm = document.getElementById('custom-order-form');
    if (orderForm) {
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('order-name').value;
            const email = document.getElementById('order-email').value;
            const details = document.getElementById('order-details').value;
            const responseEl = document.getElementById('order-response');

            // Store order request in localStorage
            const orderRequest = { name, email, details, date: new Date().toISOString() };
            let orders = JSON.parse(localStorage.getItem('customOrders')) || [];
            orders.push(orderRequest);
            localStorage.setItem('customOrders', JSON.stringify(orders));

            responseEl.textContent = `Thank you, ${name}! Your request has been submitted. We will contact you at ${email}.`;
            responseEl.style.color = 'green';
            orderForm.reset();
        });
    }

    // --- INITIALIZE ---
    updateCartCount();

    // --- HAMBURGER MENU ---
    const hamburger = document.getElementById('hamburger-menu');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', navLinks.classList.contains('active'));
        });
    }
});