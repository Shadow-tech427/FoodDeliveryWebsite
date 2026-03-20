// restaurant.js - Menu page logic

const restaurantsData = {
    1: {
        id: 1,
        name: 'Dominos Pizza',
        cuisine: ['Pizza', 'Italian', 'Fast Food'],
        rating: 4.2,
        deliveryTime: '30',
        costForTwo: 400,
        imageUrl: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&h=400&fit=crop',
        address: '123 MG Road, Bangalore, Karnataka',
        city: 'Bangalore',
        totalRatings: '1.2K',
        menu: [
            { id: 'p1', name: 'Margherita Pizza', description: 'Classic delight with 100% real mozzarella cheese', price: 299, image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?w=200&h=200&fit=crop', isVeg: true },
            { id: 'p2', name: 'Pepperoni Pizza', description: 'Loaded with pepperoni and extra cheese', price: 399, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=200&h=200&fit=crop', isVeg: false },
            { id: 's1', name: 'Garlic Bread', description: 'Freshly baked garlic breadsticks', price: 149, image: 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=200&h=200&fit=crop', isVeg: true }
        ]
    },
    2: {
        id: 2,
        name: 'Burger King',
        cuisine: ['Burgers', 'American', 'Fast Food'],
        rating: 4.1,
        deliveryTime: '25',
        costForTwo: 350,
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=400&fit=crop',
        address: 'Indiranagar, Bangalore',
        city: 'Bangalore',
        totalRatings: '2.1K',
        menu: [
            { id: 'bk1', name: 'Whopper Jr Veg', description: 'Our signature Whopper Jr with a veg patty', price: 149, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop', isVeg: true },
            { id: 'bk2', name: 'Crispy Veg Burger', description: 'Crispy veg patty with onion and classic mayo', price: 99, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop', isVeg: true },
            { id: 'bk3', name: 'Chicken Whopper', description: 'Flame-grilled chicken patty Whopper', price: 199, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop', isVeg: false },
            { id: 'bk4', name: 'French Fries', description: 'Perfectly salted crispy fries', price: 89, image: 'https://images.unsplash.com/photo-1573015613731-ffdf1ef3d5bb?w=200&h=200&fit=crop', isVeg: true }
        ]
    },
    3: {
        id: 3,
        name: 'Haldirams',
        cuisine: ['North Indian', 'Sweets', 'Street Food'],
        rating: 4.5,
        deliveryTime: '35',
        costForTwo: 500,
        imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&h=400&fit=crop',
        address: 'Connaught Place, Delhi',
        city: 'Delhi',
        totalRatings: '4.5K',
        menu: [
            { id: 'hi1', name: 'Paneer Butter Masala', description: 'Soft cottage cheese cubes in rich tomato gravy', price: 280, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&h=200&fit=crop', isVeg: true },
            { id: 'hi2', name: 'Dal Makhani', description: 'Black lentils cooked overnight with cream and butter', price: 240, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=200&h=200&fit=crop', isVeg: true },
            { id: 'hi3', name: 'Butter Naan', description: 'Leavened bread cooked in tandoor with butter', price: 40, image: 'https://images.unsplash.com/photo-1601050690597-df056fb1d745?w=200&h=200&fit=crop', isVeg: true },
            { id: 'hi4', name: 'Chole Bhature', description: 'Spicy chickpeas served with deep fried puffed bread', price: 180, image: 'https://images.unsplash.com/photo-1626132646529-54150877983d?w=200&h=200&fit=crop', isVeg: true }
        ]
    },
    4: {
        id: 4,
        name: 'China Town',
        cuisine: ['Chinese', 'Asian', 'Noodles'],
        rating: 4.0,
        deliveryTime: '40',
        costForTwo: 450,
        imageUrl: 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=800&h=400&fit=crop',
        address: 'Park Street, Kolkata',
        city: 'Kolkata',
        totalRatings: '850',
        menu: [
            { id: 'ct1', name: 'Veg Hakka Noodles', description: 'Classic stir-fried noodles with seasonal vegetables', price: 190, image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=200&h=200&fit=crop', isVeg: true },
            { id: 'ct2', name: 'Chicken Manchurian', description: 'Crispy chicken balls in spicy soy-based gravy', price: 250, image: 'https://images.unsplash.com/photo-1623341214825-9f4f963727da?w=200&h=200&fit=crop', isVeg: false },
            { id: 'ct3', name: 'Honey Chilli Potato', description: 'Crispy potatoes tossed in honey and chilli sauce', price: 160, image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=200&h=200&fit=crop', isVeg: true },
            { id: 'ct4', name: 'Veg Fried Rice', description: 'Aromatic basmati rice tossed with veggies', price: 170, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200&h=200&fit=crop', isVeg: true }
        ]
    },
    5: {
        id: 5,
        name: 'Cream Stone',
        cuisine: ['Ice Cream', 'Desserts', 'Cafe'],
        rating: 4.3,
        deliveryTime: '20',
        costForTwo: 600,
        imageUrl: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=800&h=400&fit=crop',
        address: 'Banjara Hills, Hyderabad',
        city: 'Hyderabad',
        totalRatings: '1.5K',
        menu: [
            { id: 'cs1', name: 'Willy Wonka', description: 'Double chocolate ice cream with chocolate chips and fudge', price: 220, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=200&h=200&fit=crop', isVeg: true },
            { id: 'cs2', name: 'Fruit Overload', description: 'Fresh fruits mixed with vanilla ice cream', price: 250, image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&h=200&fit=crop', isVeg: true },
            { id: 'cs3', name: 'Choco Lava Cake', description: 'Warm cake with a gooey chocolate center', price: 150, image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=200&h=200&fit=crop', isVeg: true },
            { id: 'cs4', name: 'Brownie with Ice Cream', description: 'Fudgy brownie served with vanilla scoop', price: 180, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=200&h=200&fit=crop', isVeg: true }
        ]
    },
    7: {
        id: 7,
        name: 'Sagar Ratna',
        cuisine: ['South Indian', 'North Indian'],
        rating: 4.4,
        deliveryTime: '25',
        costForTwo: 500,
        imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&h=400&fit=crop',
        address: 'Sector 18, Noida, Uttar Pradesh',
        city: 'Noida',
        totalRatings: '2.5K',
        menu: [
            { id: 'si1', name: 'Masala Dosa', description: 'Crispy rice crepe filled with spiced potato mash', price: 180, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200&h=200&fit=crop', isVeg: true },
            { id: 'si2', name: 'Idli Sambar', description: 'Steamed rice cakes served with lentil soup and chutney', price: 120, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200&h=200&fit=crop', isVeg: true },
            { id: 'si3', name: 'Vada Sambar', description: 'Deep fried lentil donuts served with sambar', price: 110, image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=200&h=200&fit=crop', isVeg: true },
            { id: 'si4', name: 'Rava Onion Dosa', description: 'Semolina crepe with onions and green chillies', price: 210, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200&h=200&fit=crop', isVeg: true }
        ]
    },
    8: {
        id: 8,
        name: 'Paradise Biryani',
        cuisine: ['Biryani', 'Hyderabadi', 'Mughlai'],
        rating: 4.6,
        deliveryTime: '40',
        costForTwo: 600,
        imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?w=800&h=400&fit=crop',
        address: 'Hitech City, Hyderabad, Telangana',
        city: 'Hyderabad',
        lat: 17.4483, lng: 78.3915,
        totalRatings: '5K+',
        menu: [
            { id: 'b1', name: 'Hyderabadi Chicken Biryani', description: 'Authentic dum biryani with succulent chicken pieces', price: 350, image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?w=200&h=200&fit=crop', isVeg: false },
            { id: 'b2', name: 'Mutton Biryani', description: 'Flavorful rice cooked with tender mutton and spices', price: 450, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200&h=200&fit=crop', isVeg: false },
            { id: 'b3', name: 'Egg Biryani', description: 'Spiced rice served with boiled eggs', price: 280, image: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?w=200&h=200&fit=crop', isVeg: false },
            { id: 'b4', name: 'Chicken 65', description: 'Spicy deep-fried chicken appetizer', price: 250, image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=200&h=200&fit=crop', isVeg: false }
        ]
    },
    9: {
        id: 9,
        name: 'Adyar Ananda Bhavan',
        cuisine: ['South Indian', 'Sweets'],
        rating: 4.4,
        deliveryTime: '25',
        costForTwo: 300,
        imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&h=400&fit=crop',
        address: 'Adyar, Chennai, Tamil Nadu',
        city: 'Chennai',
        lat: 13.0827, lng: 80.2707,
        totalRatings: '3.2K',
        menu: [
            { id: 'a2b1', name: 'Mini Ghee Sambar Idli', description: 'Small idlis dipped in hot sambar with ghee', price: 120, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200&h=200&fit=crop', isVeg: true },
            { id: 'a2b2', name: 'Special Filter Coffee', description: 'Traditional South Indian filter coffee', price: 60, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=200&h=200&fit=crop', isVeg: true }
        ]
    },
    10: {
        id: 10,
        name: 'Vohuman Cafe',
        cuisine: ['Cafe', 'Irani', 'Breakfast'],
        rating: 4.5,
        deliveryTime: '20',
        costForTwo: 250,
        imageUrl: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=800&h=400&fit=crop',
        address: 'DP Road, Pune, Maharashtra',
        city: 'Pune',
        lat: 18.5204, lng: 73.8567,
        totalRatings: '1.8K',
        menu: [
            { id: 'vc1', name: 'Bun Maska', description: 'Freshly baked bun with dollops of butter', price: 50, image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=200&h=200&fit=crop', isVeg: true },
            { id: 'vc2', name: 'Irani Chai', description: 'Slow-cooked milky tea', price: 30, image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=200&h=200&fit=crop', isVeg: true }
        ]
    },
    11: {
        id: 11,
        name: '6 Ballygunge Place',
        cuisine: ['Bengali', 'Seafood'],
        rating: 4.6,
        deliveryTime: '45',
        costForTwo: 1000,
        imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&h=400&fit=crop',
        address: 'Ballygunge, Kolkata, West Bengal',
        city: 'Kolkata',
        lat: 22.5726, lng: 88.3639,
        totalRatings: '2.1K',
        menu: [
            { id: 'bp1', name: 'Kosha Mangsho', description: 'Slow-cooked spicy mutton curry', price: 450, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200&h=200&fit=crop', isVeg: false },
            { id: 'bp2', name: 'Luchi', description: 'Deep-fried puffed flour bread', price: 80, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200&h=200&fit=crop', isVeg: true }
        ]
    },
    12: {
        id: 12,
        name: 'Agashiye',
        cuisine: ['Gujarati', 'Thali'],
        rating: 4.7,
        deliveryTime: '50',
        costForTwo: 1200,
        imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&h=400&fit=crop',
        address: 'Lal Darwaja, Ahmedabad, Gujarat',
        city: 'Ahmedabad',
        lat: 23.0225, lng: 72.5714,
        totalRatings: '900',
        menu: [
            { id: 'ag1', name: 'Full Gujarati Thali', description: 'Complete traditional Gujarati meal experience', price: 950, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200&h=200&fit=crop', isVeg: true }
        ]
    }
};

let currentRestaurant = null;
let cart = JSON.parse(localStorage.getItem('cart')) || { items: [], totalItems: 0, restaurantId: null };

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id') || 1;
    currentRestaurant = restaurantsData[id] || restaurantsData[1];

    renderRestaurantHeader();
    renderMenu();
    updateFloatingCart();
});

window.addEventListener('locationDetected', (e) => {
    renderRestaurantHeader();
    renderMenu();
});

function renderRestaurantHeader() {
    const container = document.getElementById('restaurant-header-container');
    if (!container) return;

    const userCity = localStorage.getItem('userCity') || '';
    const isOutOfReach = userCity && currentRestaurant.city.toLowerCase() !== userCity.toLowerCase();

    container.innerHTML = `
        <div class="restaurant-header-info" ${isOutOfReach ? 'style="opacity: 0.7; filter: grayscale(0.5);"' : ''}>
            <img src="${currentRestaurant.imageUrl}" alt="${currentRestaurant.name}" class="restaurant-header-image">
            <div class="restaurant-header-details">
                <h1>${currentRestaurant.name}</h1>
                ${isOutOfReach ? '<div style="background: #e74c3c; color: white; display: inline-block; padding: 5px 15px; border-radius: 4px; font-weight: bold; margin-bottom: 10px;">OUT OF REACH - NOT DELIVERING TO YOUR CITY</div>' : ''}
                <p class="restaurant-cuisine">${currentRestaurant.cuisine.join(', ')}</p>
                <div class="restaurant-meta">
                    <div class="restaurant-rating">
                        <i class="fas fa-star"></i>
                        <span>${currentRestaurant.rating}</span>
                        <span class="rating-count">(${currentRestaurant.totalRatings} ratings)</span>
                    </div>
                    <div class="restaurant-delivery">
                        <i class="fas fa-clock"></i>
                        <span>${currentRestaurant.deliveryTime} mins</span>
                    </div>
                    <div class="restaurant-cost">
                        <i class="fas fa-rupee-sign"></i>
                        <span>${currentRestaurant.costForTwo} for two</span>
                    </div>
                </div>
                <p class="restaurant-address"><i class="fas fa-map-marker-alt"></i> ${currentRestaurant.city}: ${currentRestaurant.address}</p>
            </div>
        </div>
    `;
}

function renderMenu() {
    const container = document.getElementById('menu-items');
    if (!container) return;

    const userCity = localStorage.getItem('userCity') || '';
    const isOutOfReach = userCity && currentRestaurant.city.toLowerCase() !== userCity.toLowerCase();

    if (isOutOfReach) {
        container.innerHTML = `
            <div style="text-align: center; padding: 50px; background: #fff; border-radius: 12px; margin-top: 20px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <i class="fas fa-exclamation-triangle" style="font-size: 3rem; color: #f39c12; margin-bottom: 20px;"></i>
                <h2>Menu Unavailable</h2>
                <p style="color: #666; margin-top: 10px;">Sorry, this restaurant is currently out of reach for your location and does not offer delivery in <b>${userCity}</b>.</p>
                <button onclick="window.location.href='index.html'" style="background: #fc8019; color: white; border: none; padding: 12px 25px; border-radius: 6px; font-weight: bold; margin-top: 20px; cursor: pointer;">EXPLORE RESTAURANTS NEAR YOU</button>
            </div>
        `;
        return;
    }

    container.innerHTML = currentRestaurant.menu.map(item => {
        const quantity = getItemQuantity(item.id);
        return `
            <div class="menu-item">
                <div class="item-info">
                    <div class="${item.isVeg ? 'veg-icon' : 'non-veg-icon'}"></div>
                    <div class="item-details">
                        <h4 class="item-name">${item.name}</h4>
                        <p class="item-price">₹${item.price}</p>
                        <p class="item-description">${item.description}</p>
                    </div>
                </div>
                <div class="item-actions">
                    <img src="${item.image}" alt="${item.name}" class="item-image">
                    ${quantity === 0 ? `
                        <button class="add-to-cart-btn" onclick="addToCart('${item.id}')">ADD</button>
                    ` : `
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${quantity - 1})"><i class="fas fa-minus"></i></button>
                            <span class="quantity-display">${quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity('${item.id}', ${quantity + 1})"><i class="fas fa-plus"></i></button>
                        </div>
                    `}
                </div>
            </div>
        `;
    }).join('');
}

function getItemQuantity(itemId) {
    const item = cart.items.find(i => i.id === itemId);
    return item ? item.quantity : 0;
}

function addToCart(itemId) {
    const item = currentRestaurant.menu.find(i => i.id === itemId);
    if (!item) return;

    if (cart.restaurantId && cart.restaurantId != currentRestaurant.id) {
        if (!confirm('Clearing cart from another restaurant. Continue?')) return;
        cart = { items: [], totalItems: 0, restaurantId: currentRestaurant.id };
    }

    cart.restaurantId = currentRestaurant.id;
    cart.items.push({ ...item, quantity: 1 });
    cart.totalItems += 1;
    saveCart();
    renderMenu();
    updateFloatingCart();
    if (window.updateCartDisplay) window.updateCartDisplay();
}

function updateQuantity(itemId, newQuantity) {
    const index = cart.items.findIndex(i => i.id === itemId);
    if (index === -1) return;

    if (newQuantity <= 0) {
        cart.totalItems -= cart.items[index].quantity;
        cart.items.splice(index, 1);
    } else {
        const diff = newQuantity - cart.items[index].quantity;
        cart.items[index].quantity = newQuantity;
        cart.totalItems += diff;
    }

    if (cart.items.length === 0) cart.restaurantId = null;

    saveCart();
    renderMenu();
    updateFloatingCart();
    if (window.updateCartDisplay) window.updateCartDisplay();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateFloatingCart() {
    const floatingCart = document.getElementById('floating-cart');
    if (!floatingCart) return;

    if (cart.totalItems > 0) {
        floatingCart.style.display = 'flex';
        document.getElementById('floating-cart-count').textContent = `${cart.totalItems} items`;
        const total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        document.getElementById('floating-cart-total').textContent = `₹${total}`;
    } else {
        floatingCart.style.display = 'none';
    }
}
