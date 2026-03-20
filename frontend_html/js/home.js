// home.js - Home page logic

const categories = [
    { id: 1, name: 'Pizza', icon: '🍕', count: 45 },
    { id: 2, name: 'Burger', icon: '🍔', count: 32 },
    { id: 3, name: 'Chinese', icon: '🥡', count: 28 },
    { id: 4, name: 'South Indian', icon: '🍛', count: 56 },
    { id: 5, name: 'North Indian', icon: '🍛', count: 67 },
    { id: 6, name: 'Biryani', icon: '🍚', count: 39 },
    { id: 7, name: 'Desserts', icon: '🍨', count: 24 },
    { id: 8, name: 'Healthy', icon: '🥗', count: 18 },
];

const restaurants = [
    {
        id: 1,
        name: 'Dominos Pizza',
        cuisine: ['Pizza', 'Italian', 'Fast Food'],
        rating: 4.2,
        deliveryTime: '30',
        costForTwo: 400,
        imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
        isPromoted: true,
        offer: '40% OFF up to ₹80',
        avgRating: 4.2,
        city: 'Bangalore',
        lat: 12.9716, lng: 77.5946
    },
    {
        id: 2,
        name: 'Burger King',
        cuisine: ['Burgers', 'American', 'Fast Food'],
        rating: 4.1,
        deliveryTime: '25',
        costForTwo: 350,
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
        isPromoted: false,
        offer: 'Buy 1 Get 1 Free',
        avgRating: 4.1,
        city: 'Mumbai',
        lat: 19.0760, lng: 72.8777
    },
    {
        id: 3,
        name: 'Haldirams',
        cuisine: ['North Indian', 'Sweets', 'Street Food'],
        rating: 4.5,
        deliveryTime: '35',
        costForTwo: 500,
        imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=300&fit=crop',
        isPromoted: true,
        offer: '20% OFF on all items',
        avgRating: 4.5,
        city: 'Delhi',
        lat: 28.6139, lng: 77.2090
    },
    {
        id: 4,
        name: 'China Town',
        cuisine: ['Chinese', 'Asian', 'Noodles'],
        rating: 4.0,
        deliveryTime: '40',
        costForTwo: 450,
        imageUrl: 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=400&h=300&fit=crop',
        isPromoted: false,
        offer: 'Free delivery',
        avgRating: 4.0,
        city: 'Hyderabad',
        lat: 17.3850, lng: 78.4867
    },
    {
        id: 5,
        name: 'Cream Stone',
        cuisine: ['Ice Cream', 'Desserts', 'Cafe'],
        rating: 4.3,
        deliveryTime: '20',
        costForTwo: 600,
        imageUrl: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&h=300&fit=crop',
        isPromoted: true,
        offer: 'Buy 2 Get 1 Free',
        avgRating: 4.3,
        city: 'Bangalore',
        lat: 12.9352, lng: 77.6245
    },
    {
        id: 6,
        name: 'Subway',
        cuisine: ['Healthy', 'Sandwiches', 'Salads'],
        rating: 4.2,
        deliveryTime: '30',
        costForTwo: 300,
        imageUrl: 'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=400&h=300&fit=crop',
        isPromoted: false,
        offer: '15% OFF',
        avgRating: 4.2,
        city: 'Mumbai',
        lat: 19.1136, lng: 72.8697
    },
    {
        id: 7,
        name: 'Sagar Ratna',
        cuisine: ['South Indian', 'North Indian'],
        rating: 4.4,
        deliveryTime: '25',
        costForTwo: 500,
        imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=300&fit=crop',
        isPromoted: true,
        offer: 'FREE Dessert on ₹499+',
        avgRating: 4.4,
        city: 'Delhi',
        lat: 28.5355, lng: 77.3910
    },
    {
        id: 8,
        name: 'Paradise Biryani',
        cuisine: ['Biryani', 'Hyderabadi', 'Mughlai'],
        rating: 4.6,
        deliveryTime: '40',
        costForTwo: 600,
        imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?w=400&h=300&fit=crop',
        isPromoted: false,
        offer: 'Extra ₹50 OFF',
        avgRating: 4.6,
        city: 'Hyderabad',
        lat: 17.4483, lng: 78.3915
    },
    {
        id: 9,
        name: 'A2B - Adyar Ananda Bhavan',
        cuisine: ['South Indian', 'Sweets'],
        rating: 4.4,
        deliveryTime: '25',
        costForTwo: 300,
        imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=300&fit=crop',
        avgRating: 4.4,
        city: 'Chennai',
        lat: 13.0827, lng: 80.2707
    },
    {
        id: 10,
        name: 'Vohuman Cafe',
        cuisine: ['Cafe', 'Irani', 'Breakfast'],
        rating: 4.5,
        deliveryTime: '20',
        costForTwo: 250,
        imageUrl: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&h=300&fit=crop',
        avgRating: 4.5,
        city: 'Pune',
        lat: 18.5204, lng: 73.8567
    },
    {
        id: 11,
        name: '6 Ballygunge Place',
        cuisine: ['Bengali', 'Seafood'],
        rating: 4.6,
        deliveryTime: '45',
        costForTwo: 1000,
        imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=300&fit=crop',
        avgRating: 4.6,
        city: 'Kolkata',
        lat: 22.5726, lng: 88.3639
    },
    {
        id: 12,
        name: 'Agashiye',
        cuisine: ['Gujarati', 'Thali'],
        rating: 4.7,
        deliveryTime: '50',
        costForTwo: 1200,
        imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=300&fit=crop',
        avgRating: 4.7,
        city: 'Ahmedabad',
        lat: 23.0225, lng: 72.5714
    }
];

let filteredRestaurants = [...restaurants];
let selectedCategory = 'all';

document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderRestaurants();
});

window.addEventListener('locationDetected', (e) => {
    console.log("Location detected in home.js:", e.detail.city);
    renderRestaurants();
});

function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
        Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

function renderCategories() {
    const container = document.getElementById('categories-container');
    if (!container) return;

    container.innerHTML = categories.map(category => `
        <div class="food-category ${selectedCategory === category.name.toLowerCase() ? 'active' : ''}" 
             onclick="filterByCategory('${category.name.toLowerCase()}')">
            <span class="category-icon">${category.icon}</span>
            <span class="category-name">${category.name}</span>
        </div>
    `).join('');
}

function renderRestaurants() {
    const grid = document.getElementById('restaurants-grid');
    const noResults = document.getElementById('no-results');
    if (!grid) return;

    const userLat = localStorage.getItem('userLat');
    const userLng = localStorage.getItem('userLng');
    const DISTANCE_THRESHOLD = 20; // 20 km

    if (filteredRestaurants.length === 0) {
        grid.style.display = 'none';
        noResults.style.display = 'block';
    } else {
        grid.style.display = 'grid';
        noResults.style.display = 'none';
        grid.innerHTML = filteredRestaurants.map(restaurant => {
            let distance = -1;
            if (userLat && userLng) {
                distance = calculateDistance(userLat, userLng, restaurant.lat, restaurant.lng);
            }

            const isOutOfReach = distance > DISTANCE_THRESHOLD || distance === -1;
            const clickAction = isOutOfReach ? '' : `onclick="window.location.href='restaurant.html?id=${restaurant.id}'"`;
            const opacity = isOutOfReach ? 'style="opacity: 0.6; filter: grayscale(1); cursor: not-allowed;"' : '';

            return `
                <div class="restaurant-card" ${clickAction} ${opacity}>
                    <div class="restaurant-image">
                        <img src="${restaurant.imageUrl}" alt="${restaurant.name}">
                        ${restaurant.offer ? `<div class="restaurant-offer">${restaurant.offer}</div>` : ''}
                        ${isOutOfReach ? `<div class="out-of-reach-overlay" style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); color: white; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1.2rem;">OUT OF REACH</div>` : ''}
                    </div>
                    <div class="restaurant-info">
                        <h3>${restaurant.name}</h3>
                        <div class="restaurant-rating">
                            <i class="fas fa-star"></i>
                            <span>${restaurant.avgRating} • ${restaurant.deliveryTime} mins</span>
                        </div>
                        <p class="restaurant-cuisine">${restaurant.cuisine.join(', ')}</p>
                        <p class="restaurant-cost">₹${restaurant.costForTwo} for two</p>
                        <p style="font-size: 0.8rem; color: #888; margin-top: 0.5rem;">
                            <i class="fas fa-map-marker-alt"></i> ${restaurant.city} 
                            ${distance !== -1 ? `(${distance.toFixed(1)} km away)` : ''}
                        </p>
                    </div>
                </div>
            `;
        }).join('');
    }
}

function filterByCategory(category) {
    selectedCategory = category;
    if (category === 'all') {
        filteredRestaurants = [...restaurants];
    } else {
        filteredRestaurants = restaurants.filter(restaurant => 
            restaurant.cuisine.some(c => 
                c.toLowerCase().includes(category.toLowerCase())
            )
        );
    }
    renderCategories();
    renderRestaurants();
}

function sortByRating() {
    filteredRestaurants.sort((a, b) => b.avgRating - a.avgRating);
    renderRestaurants();
}

function sortByDeliveryTime() {
    filteredRestaurants.sort((a, b) => a.deliveryTime - b.deliveryTime);
    renderRestaurants();
}

function sortByCost() {
    filteredRestaurants.sort((a, b) => a.costForTwo - b.costForTwo);
    renderRestaurants();
}
