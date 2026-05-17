if (window.UGES_LANDING_LOADED) {
    console.log("UGES Landing Logic already active.");
} else {
    window.UGES_LANDING_LOADED = true;
    console.log("UGES Landing Logic v1.4.2 (Safe-Recovery) Activated");

    // Helper to get FA fallback for Icons8 IDs
    window.getFAFromID = function(id) {
        const fallbackMap = {
            'home': 'fas fa-home',
            'building': 'fas fa-building',
            'heart-with-pulse': 'fas fa-briefcase-medical',
            'electricity': 'fas fa-bolt',
            'microchip': 'fas fa-microchip',
            'plumbing': 'fas fa-faucet',
            'engineering': 'fas fa-hard-hat',
            'couch': 'fas fa-couch',
            'cleaning-service': 'fas fa-broom',
            'plug': 'fas fa-plug',
            'toggle-off': 'fas fa-toggle-on',
            'light-bulb': 'fas fa-lightbulb',
            'ceiling-fan': 'fas fa-fan',
            'water-heater': 'fas fa-temperature-high',
            'circuit': 'fas fa-bolt-lightning',
            'rechargeable-battery': 'fas fa-battery-full',
            'water-pump': 'fas fa-gears',
            'air-conditioner': 'fas fa-snowflake',
            'plug': 'fas fa-plug',
            'security-configuration': 'fas fa-shield-halved',
            'wi-fi': 'fas fa-wifi',
            'washing-machine': 'fas fa-soap',
            'cctv-camera': 'fas fa-video',
            'tv': 'fas fa-tv',
            'laptop': 'fas fa-laptop',
            'microwave': 'fas fa-utensils',
            'home-automation': 'fas fa-house-laptop',
            'shaving-razor': 'fas fa-user-slash',
            'water-pipe': 'fas fa-faucet',
            'tap': 'fas fa-faucet-drip',
            'shower': 'fas fa-shower',
            'sink': 'fas fa-sink',
            'plunger': 'fas fa-soap',
            'water-tank': 'fas fa-droplet',
            'gas-pipe': 'fas fa-fire',
            'brick-wall': 'fas fa-fill-drip',
            'ceiling': 'fas fa-house',
            'floor-tile': 'fas fa-border-all',
            'stairs': 'fas fa-stairs',
            'umbrella': 'fas fa-umbrella',
            'paint-roller': 'fas fa-paint-roller',
            'blueprint': 'fas fa-file-signature',
            'tile': 'fas fa-th-large',
            'door': 'fas fa-door-open',
            'door-closed': 'fas fa-door-closed',
            'window': 'fas fa-window-maximize',
            'kitchen': 'fas fa-kitchen-set',
            'closet': 'fas fa-door-closed',
            'curtains': 'fas fa-scroll',
            'wallpaper': 'fas fa-panorama',
            'chandelier': 'fas fa-lightbulb',
            'glass': 'fas fa-gem',
            'staircase': 'fas fa-stairs',
            'desk': 'fas fa-desktop',
            'storage': 'fas fa-boxes-stacked',
            'brush': 'fas fa-paintbrush',
            'mop': 'fas fa-broom',
            'vacuum-cleaner': 'fas fa-wind',
            'cleaning-spray': 'fas fa-spray-can',
            'toilet': 'fas fa-toilet',
            'hand-sparkles': 'fas fa-hand-sparkles',
            'window-cleaner': 'fas fa-window-maximize',
            'leaf': 'fas fa-leaf',
            'transmission-tower': 'fas fa-tower-broadcast',
            'office': 'fas fa-briefcase',
            'skyscraper': 'fas fa-building',
            'factory': 'fas fa-industry',
            'automatic': 'fas fa-robot',
            'tower-cranes': 'fas fa-trowel-bricks',
            'heart-monitoring': 'fas fa-heart-pulse',
            'bowl-with-food': 'fas fa-utensils',
            'restaurant': 'fas fa-utensils',
            'soap': 'fas fa-hand-holding-droplet',
            'truck-fast': 'fas fa-truck-fast',
            'delivery': 'fas fa-box',
            'brain-tip': 'fas fa-brain',
            'handshake-heart': 'fas fa-hand-holding-heart',
            'home-office': 'fas fa-house-user',
            'home-care': 'fas fa-house-medical',
            'medical-symbol': 'fas fa-star-of-life',
            'sanitizer': 'fas fa-hand-sparkles'
        };
        return fallbackMap[id] || 'fas fa-screwdriver-wrench';
    };

    window.getIconHTML = function(iconStr, extraClass = '') {
        if (!iconStr) return '<i class="fas fa-tools"></i>';
        if (iconStr.startsWith('fa')) {
            return `<i class="${iconStr} ${extraClass}"></i>`;
        }
        const faFallback = window.getFAFromID(iconStr);
        return `
            <img src="https://img.icons8.com/fluency/96/${iconStr}.png" 
                 class="icons8-img ${extraClass}" 
                 alt="" 
                 onerror="this.style.setProperty('display', 'none', 'important'); this.nextElementSibling.style.setProperty('display', 'inline-block', 'important')">
            <i class="${faFallback} ${extraClass} fa-backup" style="display:none;"></i>
        `;
    };

    document.addEventListener('DOMContentLoaded', () => {
        // Build flat list for search safely
        if (window.servicesData) {
            window.searchIndex = [];
            for (const [topKey, topVal] of Object.entries(window.servicesData)) {
                if (topVal.categories) {
                    topVal.categories.forEach(cat => {
                        if (cat.subcategories) {
                            cat.subcategories.forEach(sub => {
                                if (sub.items) {
                                    sub.items.forEach(item => {
                                        window.searchIndex.push({
                                            itemName: item,
                                            subName: sub.name,
                                            catName: cat.name,
                                            topTitle: topVal.title,
                                            topId: topKey,
                                            catId: cat.id,
                                            subIcon: sub.icon // Store icon for search results
                                        });
                                    });
                                }
                            });
                        }
                    });
                }
            }
        }

        function setupSearch(inputId, dropdownId) {
            const searchInput = document.getElementById(inputId);
            const searchDropdown = document.getElementById(dropdownId);

            if (searchInput && searchDropdown) {
                searchInput.addEventListener('input', (e) => {
                    const val = e.target.value.toLowerCase();
                    searchDropdown.innerHTML = '';
                    if (!val) {
                        searchDropdown.classList.remove('active');
                        return;
                    }

                    if (!window.searchIndex) return;

                    const matches = window.searchIndex.filter(item => 
                        item.itemName.toLowerCase().includes(val) || 
                        item.subName.toLowerCase().includes(val) || 
                        item.catName.toLowerCase().includes(val)
                    ).slice(0, 8); // top 8 results

                    if (matches.length > 0) {
                        matches.forEach(match => {
                            const asset = getServiceItemAsset(match.itemName, match.catId);
                            const div = document.createElement('div');
                            div.className = 'search-result-item';
                            div.innerHTML = `
                                <div class="search-item-icon">${getIconHTML(match.subIcon)}</div>
                                <div class="search-item-info">
                                    <div class="search-item-title">${match.itemName}</div>
                                    <div class="search-item-context">${match.topTitle} > ${match.catName}</div>
                                </div>
                            `;
                            div.onclick = () => {
                                searchInput.value = '';
                                searchDropdown.classList.remove('active');
                                const mobileDropdown = document.getElementById('mobileDropdown');
                                if(mobileDropdown) mobileDropdown.classList.remove('active');
                                const mobileSearchOverlay = document.getElementById('mobileSearchBar');
                                if(mobileSearchOverlay) mobileSearchOverlay.classList.remove('active');
                                openCategoryView(match.topId);
                                setTimeout(() => openSubcategoryView(match.topId, match.catId), 100);
                            };
                            searchDropdown.appendChild(div);
                        });
                        searchDropdown.classList.add('active');
                    } else {
                        searchDropdown.innerHTML = `<div class="search-no-results">No services found for "${e.target.value}"</div>`;
                        searchDropdown.classList.add('active');
                    }
                });

                document.addEventListener('click', (e) => {
                    if (!e.target.closest('.search-container')) {
                        searchDropdown.classList.remove('active');
                    }
                });
            }
        }

        setupSearch('globalSearch', 'searchResultsDropdown');
        setupSearch('globalSearchMobile', 'searchResultsDropdownMobile');

        // Intersection Observer for Section Dividers
        const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
        const dividerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('divider-active');
                }
            });
        }, observerOptions);

        const divider = document.querySelector('.minimal-divider-container');
        if (divider) dividerObserver.observe(divider);
    });

    window.isUserLoggedIn = function() {
        return localStorage.getItem('uges_auth_token') !== null;
    }

    window.getServiceItemAsset = function(itemName, catId = '') {
        const name = itemName.toLowerCase();
        const masterMap = {
            'wiring': 'plug',
            'wire': 'plug',
            'cable': 'plug',
            'earthing': 'ground',
            'ground': 'ground',
            'switch': 'toggle-off',
            'board': 'toggle-off',
            'socket': 'power-socket',
            'plug': 'plug',
            'point': 'power-socket',
            'mcb': 'circuit',
            'breaker': 'circuit',
            'flashing': 'light-bulb',
            'light': 'light-bulb',
            'bulb': 'light-bulb',
            'tube': 'light-bulb',
            'led': 'light-bulb',
            'fan': 'ceiling-fan',
            'regulator': 'ceiling-fan',
            'motor': 'gears',
            'ac': 'air-conditioner',
            'air conditioner': 'air-conditioner',
            'chiller': 'air-conditioner',
            'heater': 'water-heater',
            'geyser': 'water-heater',
            'pvc': 'wire',
            'pipe': 'water-supply',
            'supply': 'water-supply',
            'pump': 'water-pump',
            'borewell': 'water-pump',
            'submersible': 'water-pump',
            'leakage': 'water-pipe',
            'leak': 'water-pipe',
            'blockage': 'plunger',
            'drain': 'plunger',
            'choke': 'plunger',
            'tap': 'tap',
            'faucet': 'tap',
            'wash': 'tap',
            'basin': 'tap',
            'shower': 'shower',
            'flush': 'toilet',
            'toilet': 'toilet',
            'urinal': 'toilet',
            'tank': 'water-tank',
            'water': 'water-pipe',
            'gas': 'gas-pipe',
            'fire': 'fire-extinguisher',
            'sprinkler': 'fire-extinguisher',
            'cctv': 'cctv-camera',
            'camera': 'cctv-camera',
            'video': 'cctv-camera',
            'security': 'security-configuration',
            'alarm': 'security-configuration',
            'access': 'checked-user-male',
            'wall': 'wall',
            'plaster': 'wall',
            'crack': 'wall',
            'damp': 'umbrella',
            'tile': 'floor-tile',
            'marble': 'floor-tile',
            'floor': 'floor-tile',
            'painting': 'paint-roller',
            'putty': 'paint-roller',
            'color': 'paint-roller',
            'ceiling': 'ceiling',
            'roof': 'house',
            'terrace': 'house',
            'mobility': 'wheelchair',
            'cleaning': 'mop',
            'mop': 'mop',
            'clean': 'mop',
            'sweep': 'broom',
            'scrub': 'mop',
            'glass': 'glass',
            'window': 'window',
            'facade': 'window',
            'door': 'door',
            'frame': 'door',
            'lock': 'key',
            'furniture': 'chair',
            'sofa': 'couch',
            'couch': 'couch',
            'table': 'desk',
            'desk': 'desk',
            'chair': 'chair',
            'tv': 'tv',
            'television': 'tv',
            'audio': 'speakers',
            'sound': 'speakers',
            'wifi': 'wi-fi',
            'internet': 'wi-fi',
            'network': 'wi-fi',
            'router': 'wi-fi',
            'computer': 'laptop',
            'laptop': 'laptop',
            'pc': 'laptop',
            'desktop': 'laptop',
            'modem': 'wi-fi',
            'washing': 'washing-machine',
            'refrigerator': 'fridge',
            'fridge': 'fridge',
            'inverter': 'rechargeable-battery',
            'battery': 'rechargeable-battery',
            'ups': 'rechargeable-battery',
            'generator': 'engine',
            'dg': 'engine',
            'stair': 'stairs',
            'staircase': 'stairs',
            'railing': 'stairs',
            'kitchen': 'kitchen',
            'modular': 'kitchen',
            'cabinet': 'closet',
            'drawer': 'closet',
            'shelf': 'closet',
            'wardrobe': 'closet',
            'closet': 'closet',
            'curtain': 'curtains',
            'blinds': 'curtains',
            'sanitization': 'sanitizer',
            'disinfection': 'sanitizer',
            'medical': 'medical-symbol',
            'medicine': 'medical-symbol',
            'doctor': 'stethoscope',
            'care': 'heart-monitoring',
            'vital': 'heart-monitoring',
            'health': 'heart-monitoring',
            'meal': 'restaurant',
            'food': 'restaurant',
            'cooking': 'restaurant',
            'clothing': 'laundry',
            'iron': 'iron',
            'laundry': 'laundry',
            'shirt': 'shirt',
            'grooming': 'shaving-razor',
            'hair': 'shaving-razor'
        };
        let match = null;
        for (let key in masterMap) { if (name.includes(key)) { match = masterMap[key]; break; } }
        return { 
            icon: match || 'fas fa-screwdriver-wrench', 
            desc: 'Elite technical execution performed by specialists.' 
        };
    }

    window.openCategoryView = function(topId) {
        document.getElementById('homeView').style.display = 'none';
        document.getElementById('categoryView').style.display = 'block';
        document.getElementById('subcategoryView').style.display = 'none';
        const aboutView = document.getElementById('aboutView');
        if(aboutView) aboutView.style.display = 'none';
        const data = window.servicesData[topId];
        document.getElementById('categoryView').innerHTML = `
            <div class="breadcrumbs-container">
                <div class="breadcrumbs">
                    <a href="#" onclick="showHomeView(event)"><i class="fas fa-home"></i> Home</a> <span class="separator">/</span> ${getIconHTML(data.icon)} <span class="current">${data.title}</span>
                </div>
            </div>
            <div class="section-header">
                <h2>${getIconHTML(data.icon)} ${data.title}</h2>
                <p>${data.description}</p>
            </div>
            <div class="category-grid">
                ${data.categories.map(cat => `
                    <div class="category-card" onclick="openSubcategoryView('${topId}', '${cat.id}')">
                        <div class="cat-icon">${getIconHTML(cat.icon)}</div>
                        <h3>${cat.name}</h3>
                        <p class="cat-explore">Explore Category <i class="fas fa-chevron-right"></i></p>
                    </div>
                `).join('')}
            </div>
        `;
        window.scrollTo(0, 0);
        if (window.applyGlobalLang) window.applyGlobalLang();
    }

    window.openSubcategoryView = function(topId, catId) {
        document.getElementById('homeView').style.display = 'none';
        document.getElementById('categoryView').style.display = 'none';
        document.getElementById('subcategoryView').style.display = 'block';
        const aboutView = document.getElementById('aboutView');
        if(aboutView) aboutView.style.display = 'none';
        const data = window.servicesData[topId];
        const cat = data.categories.find(c => c.id === catId);
        document.getElementById('subcategoryView').innerHTML = `
            <div class="breadcrumbs-container">
                <div class="breadcrumbs">
                    <a href="#" onclick="showHomeView(event)"><i class="fas fa-home"></i> Home</a> <span class="separator">/</span> <a href="#" onclick="openCategoryView('${topId}')">${getIconHTML(data.icon)} ${data.title}</a> <span class="separator">/</span> ${getIconHTML(cat.icon)} <span class="current">${cat.name}</span>
                </div>
            </div>
            <div class="section-header">
                <h2>${getIconHTML(cat.icon)} ${cat.name}</h2>
                <p>Direct technical specialist booking available.</p>
            </div>
            <div class="service-list-grid">
                ${cat.subcategories.map(sub => `
                    <div class="service-group-card">
                        <div class="card-top">
                            <div class="group-icon-circle">${getIconHTML(sub.icon)}</div>
                            <h4>${sub.name}</h4>
                            <ul class="service-ul">
                                ${sub.items.slice(0, 3).map(i => `
                                    <li data-lang="${i.toLowerCase().replace(/\s/g, '_')}"><i class="fas fa-check-circle" style="color: #FF2E63; font-size: 0.85rem;"></i> ${i}</li>
                                `).join('')}
                            </ul>
                        </div>
                        <button class="btn-explore-service" onclick="openServiceModal('${topId}', '${catId}', '${sub.name.replace(/'/g, "\\'")}')">
                            Explore & Book <i class="fas fa-arrow-right-to-bracket"></i>
                        </button>
                    </div>
                `).join('')}
            </div>
        `;
        window.scrollTo(0, 0);
        if (window.applyGlobalLang) window.applyGlobalLang();
    }

    window.openServiceModal = function(topId, catId, subName) {
        const data = window.servicesData[topId];
        const cat = data.categories.find(c => c.id === catId);
        const sub = cat.subcategories.find(s => s.name === subName);
        const modalContent = document.querySelector('#serviceDetailModal .modal-content');
        const dict = window.uges_translations[localStorage.getItem('uges_lang') || 'en'] || window.uges_translations.en;
        
        modalContent.innerHTML = `
            <div class="modal-header-branding"><img src="assets/logo.png" alt="Logo" class="modal-logo-legend"></div>
            <button class="modal-close" onclick="closeServiceModal()"><i class="fas fa-times"></i></button>
            <div class="modal-body">
                <h2>${sub.name}</h2>
                <div class="modal-sub-service-list">
                    ${sub.items.map(item => {
                        const asset = getServiceItemAsset(item, catId);
                        return `
                        <div class="sub-service-item animated fadeInUp">
                            <div class="sub-item-icon">${getIconHTML(asset.icon)}</div>
                            <div class="sub-item-info"><h4>${item}</h4><p>${asset.desc}</p></div>
                            <button class="btn-book-now-small" onclick="proceedToBooking('${item.replace(/'/g, "\\'")}')">${dict.book_now}</button>
                        </div>`;
                    }).join('')}
                </div>
            </div>
        `;
        document.getElementById('serviceDetailModal').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    window.closeServiceModal = function() {
        document.getElementById('serviceDetailModal').classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    window.openServiceByName = function(itemName, event) {
        if (event) event.preventDefault();
        if (!window.searchIndex) return false;
        const item = window.searchIndex.find(i => i.itemName.toLowerCase() === itemName.toLowerCase());
        if (item) openServiceModal(item.topId, item.catId, item.subName);
        return false;
    }

    window.proceedToBooking = function(itemName) {
        if (!localStorage.getItem('uges_auth_token')) {
            sessionStorage.setItem('pending_booking_item', itemName);
            window.location.href = 'main-login.html';
        } else {
            window.location.href = 'booking-execution.html?service=' + encodeURIComponent(itemName);
        }
    }

    window.showHomeView = function(event) {
        if(event) event.preventDefault();
        document.getElementById('homeView').style.display = 'block';
        document.getElementById('categoryView').style.display = 'none';
        document.getElementById('subcategoryView').style.display = 'none';
        const aboutView = document.getElementById('aboutView');
        if(aboutView) aboutView.style.display = 'none';
        window.scrollTo(0, 0);
    }

    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-common-book') || e.target.closest('.btn-book-now-small');
        if (btn) {
            const clickAttr = btn.getAttribute('onclick');
            if (!clickAttr) { // Backup handling
                const serviceName = btn.getAttribute('data-service');
                if (serviceName) openServiceByName(serviceName);
            }
        }
    }, true);
}
