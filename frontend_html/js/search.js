// search.js - Search page logic

// Full list of restaurants (normally fetched from API)
const restaurantsData = [
    {
        id: 1,
        name: 'Dominos Pizza',
        cuisine: ['Pizza', 'Italian', 'Fast Food'],
        deliveryTime: '30',
        imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
        avgRating: 4.2,
        city: 'Bangalore'
    },
    {
        id: 2,
        name: 'Burger King',
        cuisine: ['Burgers', 'American', 'Fast Food'],
        deliveryTime: '25',
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
        avgRating: 4.1,
        city: 'Bangalore'
    },
    {
        id: 3,
        name: 'Haldirams',
        cuisine: ['North Indian', 'Sweets', 'Street Food'],
        deliveryTime: '35',
        imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=300&fit=crop',
        avgRating: 4.5,
        city: 'Delhi'
    },
    {
        id: 4,
        name: 'China Town',
        cuisine: ['Chinese', 'Asian', 'Noodles'],
        deliveryTime: '40',
        imageUrl: 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=400&h=300&fit=crop',
        avgRating: 4.0,
        city: 'Kolkata'
    },
    {
        id: 5,
        name: 'Cream Stone',
        cuisine: ['Ice Cream', 'Desserts', 'Cafe'],
        deliveryTime: '20',
        imageUrl: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&h=300&fit=crop',
        avgRating: 4.3,
        city: 'Hyderabad'
    },
    {
        id: 6,
        name: 'Subway',
        cuisine: ['Healthy', 'Sandwiches', 'Salads'],
        deliveryTime: '30',
        imageUrl: 'https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?w=400&h=300&fit=crop',
        avgRating: 4.2,
        city: 'Bangalore'
    },
    {
        id: 7,
        name: 'Sagar Ratna',
        cuisine: ['South Indian', 'North Indian'],
        deliveryTime: '25',
        imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=300&fit=crop',
        avgRating: 4.4,
        city: 'Noida'
    },
    {
        id: 8,
        name: 'Paradise Biryani',
        cuisine: ['Biryani', 'Hyderabadi', 'Mughlai'],
        deliveryTime: '40',
        imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?w=400&h=300&fit=crop',
        avgRating: 4.6,
        city: 'Hyderabad'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-page-input');
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');

    if (query) {
        searchInput.value = query;
        performSearch(query);
    }

    searchInput.focus();

    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
        const value = e.target.value.trim();
        clearTimeout(debounceTimer);
        
        if (value.length > 0) {
            debounceTimer = setTimeout(() => {
                performSearch(value);
            }, 300);
        } else {
            clearSearch();
        }
    });
});

window.addEventListener('locationDetected', (e) => {
    const searchInput = document.getElementById('search-page-input');
    if (searchInput && searchInput.value.trim()) {
        performSearch(searchInput.value.trim());
    }
});

function performSearch(query) {
    const resultsGrid = document.getElementById('search-restaurants-grid');
    const noResults = document.getElementById('no-search-results');
    const popularCuisines = document.getElementById('popular-cuisines');
    const resultsInfo = document.getElementById('results-info');

    if (!resultsGrid || !noResults || !popularCuisines || !resultsInfo) return;

    // Update URL without reloading
    const newUrl = `${window.location.pathname}?q=${encodeURIComponent(query)}`;
    window.history.replaceState({ path: newUrl }, '', newUrl);

    const userCity = localStorage.getItem('userCity') || '';

    const filtered = restaurantsData.filter(restaurant => 
        restaurant.name.toLowerCase().includes(query.toLowerCase()) ||
        restaurant.cuisine.some(c => c.toLowerCase().includes(query.toLowerCase()))
    );

    if (filtered.length > 0) {
        resultsGrid.innerHTML = filtered.map(restaurant => {
            const isOutOfReach = userCity && restaurant.city.toLowerCase() !== userCity.toLowerCase();
            const clickAction = isOutOfReach ? '' : `onclick="window.location.href='restaurant.html?id=${restaurant.id}'"`;
            const opacity = isOutOfReach ? 'style="opacity: 0.6; filter: grayscale(1); cursor: not-allowed;"' : '';

            return `
                <div class="restaurant-card" ${clickAction} ${opacity}>
                    <div class="restaurant-image">
                        <img src="${restaurant.imageUrl}" alt="${restaurant.name}">
                        ${isOutOfReach ? `<div class="out-of-reach-overlay" style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); color: white; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1.2rem; text-align: center;">OUT OF REACH<br><span style="font-size: 0.7rem;">NOT IN ${userCity.toUpperCase()}</span></div>` : ''}
                    </div>
                    <div class="restaurant-info">
                        <h3>${restaurant.name}</h3>
                        <div class="restaurant-rating">
                            <i class="fas fa-star" style="color: #60b246; margin-right: 4px;"></i>
                            <span>${restaurant.avgRating} • ${restaurant.deliveryTime} mins</span>
                        </div>
                        <p class="restaurant-cuisine">${restaurant.cuisine.join(', ')}</p>
                        <p style="font-size: 0.8rem; color: #888; margin-top: 0.5rem;"><i class="fas fa-map-marker-alt"></i> ${restaurant.city}</p>
                    </div>
                </div>
            `;
        }).join('');
        
        resultsGrid.style.display = 'grid';
        noResults.style.display = 'none';
        popularCuisines.style.display = 'none';
        resultsInfo.style.display = 'block';
        resultsInfo.textContent = `Showing results for "${query}"`;
    } else {
        resultsGrid.style.display = 'none';
        noResults.style.display = 'block';
        popularCuisines.style.display = 'none';
        resultsInfo.style.display = 'block';
        resultsInfo.textContent = `No results found for "${query}"`;
    }
}

function clearSearch() {
    const resultsGrid = document.getElementById('search-restaurants-grid');
    const noResults = document.getElementById('no-search-results');
    const popularCuisines = document.getElementById('popular-cuisines');
    const resultsInfo = document.getElementById('results-info');

    if (resultsGrid) resultsGrid.style.display = 'none';
    if (noResults) noResults.style.display = 'none';
    if (popularCuisines) popularCuisines.style.display = 'block';
    if (resultsInfo) resultsInfo.style.display = 'none';
    
    // Clear URL query param
    const newUrl = window.location.pathname;
    window.history.replaceState({ path: newUrl }, '', newUrl);
}

// Attach performSearch to window for global access (from cuisine click)
window.performSearch = performSearch;
