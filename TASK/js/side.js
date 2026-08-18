<<<<<<< HEAD
// let fullname = window.prompt("fullname: ");
// let [surname, firstname, lastname, alias] = fullname.trim().replace(/\s+/g, ' ').split(" ");

// console.log(`surname: ${surname}\nfirstname: ${firstname}\nlastname: ${lastname}\nAlias: ${alias}`);



// Mock DB of laptops
// window.products = [
//     {
//         id: 'lpt-001',
//         name: 'DAVION Book Pro 16"',
//         description: 'M3 Max chip, 64GB RAM, 2TB SSD, Liquid Retina XDR display. Ultimate machine for heavy workflows.',
//         price: 3499,
//         category: 'creator',
//         image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80'
//     },
//     {
//         id: 'lpt-002',
//         name: 'Blade X15 Gaming',
//         description: 'RTX 4090, Intel i9 14th Gen, 32GB RAM, 240Hz OLED Display. Desktop replacement.',
//         price: 2999,
//         category: 'gaming',
//         image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&q=80'
//     },
//     {
//         id: 'lpt-003',
//         name: 'AirLite 13"',
//         description: 'Ultra thin, 1.2kg, 20-hour battery life, 16GB RAM. Perfect for on-the-go professionals.',
//         price: 1299,
//         category: 'ultrabook',
//         image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=500&q=80'
//     },
//     {
//         id: 'lpt-004',
//         name: 'Studio Master 14"',
//         description: 'GeForce RTX Studio, 32GB RAM, Color-calibrated 4K touch display with stylus support.',
//         price: 1999,
//         category: 'creator',
//         image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500&q=80'
//     },
//     {
//         id: 'lpt-005',
//         name: 'CodeMachine Dev Edition',
//         description: 'Linux pre-installed, mechanical keyboard switches, 64GB RAM, 2TB NVMe.',
//         price: 2499,
//         category: 'professional',
//         image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500&q=80'
//     },
//     {
//         id: 'lpt-006',
//         name: 'DAVION Book Base 15"',
//         description: 'Perfect balance of price and performance. 16GB RAM, 512GB SSD, great everyday laptop.',
//         price: 999,
//         category: 'ultrabook',
//         image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80'
//     }
// ];

// // Helper to generate HTML for a product card
// window.createProductHTML = (product) => {
//     return `
//         <div class="product-card">
//             <img src="${product.image}" alt="${product.name}" class="product-img" style="object-fit: cover;">
//             <h3 class="product-title">${product.name}</h3>
//             <p class="product-desc">${product.description}</p>
//             <div class="product-footer">
//                 <span class="product-price">₦${product.price.toLocaleString()}</span>
//                 <button class="btn" onclick="window.addToCart('${product.id}')">Add to Cart</button>
//             </div>
//         </div>
//     `;
// };

// // Cart Logic
// window.getCart = () => {
//     const cart = localStorage.getItem('DAVION_cart');
//     return cart ? JSON.parse(cart) : [];
// };

// window.saveCart = (cart) => {
//     localStorage.setItem('DAVION_cart', JSON.stringify(cart));
//     window.updateCartCount();
// };

// window.addToCart = (productId) => {
//     let cart = window.getCart();
//     const product = window.products.find(p => p.id === productId);
    
//     if (product) {
//         // Check if item already exists
//         const existingItem = cart.find(item => item.id === productId);
//         if (existingItem) {
//             existingItem.quantity += 1;
//         } else {
//             cart.push({ ...product, quantity: 1 });
//         }
//         window.saveCart(cart);
        
//         // Quick visual feedback (optional)
//         alert(`${product.name} added to cart!`);
//     }
// };

// window.updateCartCount = () => {
//     const cart = window.getCart();
//     const count = cart.reduce((total, item) => total + item.quantity, 0);
//     const counterEl = document.getElementById('cart-counter');
//     if (counterEl) {
//         counterEl.textContent = count;
//     }
// };
=======
// let fullname = window.prompt("fullname: ");
// let [surname, firstname, lastname, alias] = fullname.trim().replace(/\s+/g, ' ').split(" ");

// console.log(`surname: ${surname}\nfirstname: ${firstname}\nlastname: ${lastname}\nAlias: ${alias}`);



// Mock DB of laptops
// window.products = [
//     {
//         id: 'lpt-001',
//         name: 'DAVION Book Pro 16"',
//         description: 'M3 Max chip, 64GB RAM, 2TB SSD, Liquid Retina XDR display. Ultimate machine for heavy workflows.',
//         price: 3499,
//         category: 'creator',
//         image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80'
//     },
//     {
//         id: 'lpt-002',
//         name: 'Blade X15 Gaming',
//         description: 'RTX 4090, Intel i9 14th Gen, 32GB RAM, 240Hz OLED Display. Desktop replacement.',
//         price: 2999,
//         category: 'gaming',
//         image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&q=80'
//     },
//     {
//         id: 'lpt-003',
//         name: 'AirLite 13"',
//         description: 'Ultra thin, 1.2kg, 20-hour battery life, 16GB RAM. Perfect for on-the-go professionals.',
//         price: 1299,
//         category: 'ultrabook',
//         image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=500&q=80'
//     },
//     {
//         id: 'lpt-004',
//         name: 'Studio Master 14"',
//         description: 'GeForce RTX Studio, 32GB RAM, Color-calibrated 4K touch display with stylus support.',
//         price: 1999,
//         category: 'creator',
//         image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=500&q=80'
//     },
//     {
//         id: 'lpt-005',
//         name: 'CodeMachine Dev Edition',
//         description: 'Linux pre-installed, mechanical keyboard switches, 64GB RAM, 2TB NVMe.',
//         price: 2499,
//         category: 'professional',
//         image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500&q=80'
//     },
//     {
//         id: 'lpt-006',
//         name: 'DAVION Book Base 15"',
//         description: 'Perfect balance of price and performance. 16GB RAM, 512GB SSD, great everyday laptop.',
//         price: 999,
//         category: 'ultrabook',
//         image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80'
//     }
// ];

// // Helper to generate HTML for a product card
// window.createProductHTML = (product) => {
//     return `
//         <div class="product-card">
//             <img src="${product.image}" alt="${product.name}" class="product-img" style="object-fit: cover;">
//             <h3 class="product-title">${product.name}</h3>
//             <p class="product-desc">${product.description}</p>
//             <div class="product-footer">
//                 <span class="product-price">₦${product.price.toLocaleString()}</span>
//                 <button class="btn" onclick="window.addToCart('${product.id}')">Add to Cart</button>
//             </div>
//         </div>
//     `;
// };

// // Cart Logic
// window.getCart = () => {
//     const cart = localStorage.getItem('DAVION_cart');
//     return cart ? JSON.parse(cart) : [];
// };

// window.saveCart = (cart) => {
//     localStorage.setItem('DAVION_cart', JSON.stringify(cart));
//     window.updateCartCount();
// };

// window.addToCart = (productId) => {
//     let cart = window.getCart();
//     const product = window.products.find(p => p.id === productId);
    
//     if (product) {
//         // Check if item already exists
//         const existingItem = cart.find(item => item.id === productId);
//         if (existingItem) {
//             existingItem.quantity += 1;
//         } else {
//             cart.push({ ...product, quantity: 1 });
//         }
//         window.saveCart(cart);
        
//         // Quick visual feedback (optional)
//         alert(`${product.name} added to cart!`);
//     }
// };

// window.updateCartCount = () => {
//     const cart = window.getCart();
//     const count = cart.reduce((total, item) => total + item.quantity, 0);
//     const counterEl = document.getElementById('cart-counter');
//     if (counterEl) {
//         counterEl.textContent = count;
//     }
// };
>>>>>>> fd1b7801fb06605736548e6b0b69b4c32ad8df1f
