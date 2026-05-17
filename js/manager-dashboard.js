import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getFirestore, doc, getDoc, getDocs, collection, query, where, orderBy, onSnapshot } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBz_Sw2rxsJHE82wwyMinmsLxaLsf8_eik",
    authDomain: "uges-bc814.firebaseapp.com",
    projectId: "uges-bc814",
    storageBucket: "uges-bc814.firebasestorage.app",
    messagingSenderId: "257287676579",
    appId: "1:257287676579:web:99647b04bcaacd49a81516"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// Dashboard State
let currentManager = null;
let charts = { pie: null, bar: null, trend: null };

// Start
document.addEventListener('DOMContentLoaded', () => {
    checkManagerAuth();
    setupEventListeners();
    refreshDashboard();
});

function checkManagerAuth() {
    onAuthStateChanged(auth, async (user) => {
        if (!user) {
            window.location.href = 'main-login.html';
            return;
        }
        const adminId = localStorage.getItem('uges_admin_id');
        const snap = await getDoc(doc(db, "admins", adminId));
        if (snap.exists() && snap.data().roleContext === 'Manager') {
            currentManager = snap.data();
            renderProfile();
        } else {
            console.warn("Unauthorized Role Access");
            window.location.href = 'main-login.html';
        }
    });
}

function renderProfile() {
    if(!currentManager) return;
    document.getElementById('adminName').textContent = currentManager.name;
    document.getElementById('adminPhoto').src = currentManager.photo || 'https://via.placeholder.com/150';
    
    document.getElementById('profileContent').innerHTML = `
        <div class="profile-header-bg"></div>
        <div class="profile-pic-stack">
            <img src="${currentManager.photo || 'https://via.placeholder.com/150'}" alt="${currentManager.name}">
        </div>
        <div style="padding: 0 2rem 2rem; text-align: center;">
            <h2 style="margin-bottom: 0.5rem; font-weight: 800;">${currentManager.name}</h2>
            <p style="color: #FF2E63; font-weight: 700; text-transform: uppercase; font-size: 0.8rem; letter-spacing: 1px; margin-bottom: 2rem;">${currentManager.roleContext || 'Manager'}</p>
            
            <div style="text-align: left; background: #f8fafc; padding: 1.5rem; border-radius: 16px; border: 1px solid #e2e8f0;">
                <div style="margin-bottom: 1rem;">
                    <p style="font-size: 0.7rem; color: #64748b; text-transform: uppercase; font-weight: 700;">Email Address</p>
                    <p style="font-weight: 600; color: var(--primary);">${currentManager.email}</p>
                </div>
                <div style="margin-bottom: 1rem;">
                    <p style="font-size: 0.7rem; color: #64748b; text-transform: uppercase; font-weight: 700;">Contact Number</p>
                    <p style="font-weight: 600; color: var(--primary);">${currentManager.mobile || currentManager.phone || 'N/A'}</p>
                </div>
                <div>
                    <p style="font-size: 0.7rem; color: #64748b; text-transform: uppercase; font-weight: 700;">Service Since</p>
                    <p style="font-weight: 600; color: var(--primary);">${new Date(currentManager.timestamp || Date.now()).toLocaleDateString()}</p>
                </div>
            </div>
            
            <button class="btn-explore" onclick="document.getElementById('profileOverlay').style.display='none'" style="margin-top: 2rem; width: 100%; height: 50px; border-radius: 12px;">Close Profile View</button>
        </div>
    `;
}

function setupEventListeners() {
    document.getElementById('reportScope').onchange = refreshDashboard;
    document.getElementById('timeFilter').onchange = refreshDashboard;
    // Dropdown Toggle (Click support for touch/mobile)
    const dropBtn = document.querySelector('.dropbtn');
    const dropContent = document.querySelector('.dropdown-content');
    if (dropBtn) {
        dropBtn.onclick = (e) => {
            e.stopPropagation();
            dropContent.classList.toggle('active');
        };
    }
    window.onclick = () => { if(dropContent) dropContent.classList.remove('active'); };

    document.getElementById('profileBtn').onclick = () => {
        if(dropContent) dropContent.classList.remove('active');
        document.getElementById('profileOverlay').style.display = 'flex';
    };
    document.getElementById('settingsBtn').onclick = () => {
        if(dropContent) dropContent.classList.remove('active');
        document.getElementById('settingsOverlay').style.display = 'flex';
    };
    document.getElementById('logoutBtn').onclick = async () => {
        localStorage.clear();
        await signOut(auth);
        window.location.href = 'main-login.html';
    };

    // Global Events
    window.addEventListener('set-theme', (e) => applyTheme(e.detail));
    window.addEventListener('set-lang', (e) => applyLanguage(e.detail));
}

async function refreshDashboard() {
    const scope = document.getElementById('reportScope').value;
    const period = document.getElementById('timeFilter').value;

    const orders = await fetchOrders(period);
    processAndRender(orders, scope, period);
}

async function fetchOrders(period) {
    const ordersRef = collection(db, "orders");
    const now = new Date();
    let startTime;

    switch(period) {
        case 'day': 
            startTime = new Date(now.setHours(0,0,0,0)).getTime(); 
            break;
        case 'week': 
            startTime = now.getTime() - (7 * 24 * 60 * 60 * 1000); 
            break;
        case 'month': 
            startTime = now.getTime() - (30 * 24 * 60 * 60 * 1000); 
            break;
        case 'year': 
            startTime = now.getTime() - (365 * 24 * 60 * 60 * 1000); 
            break;
        default: startTime = 0;
    }

    const q = query(ordersRef, where("timestamp", ">=", startTime), orderBy("timestamp", "asc"));
    const snap = await getDocs(q);
    return snap.docs.map(doc => doc.data());
}

function processAndRender(data, scope, period) {
    // 1. Mini Stats
    const totalRev = data.reduce((sum, o) => sum + (parseFloat(o.total_amount || o.total || 0)), 0);
    const totalOrders = data.length;
    document.getElementById('statRevenue').textContent = `₹${totalRev.toLocaleString()}`;
    document.getElementById('statOrders').textContent = totalOrders;
    document.getElementById('statAvg').textContent = `₹${(totalOrders ? (totalRev / totalOrders).toFixed(0) : 0).toLocaleString()}`;
    
    // 2. Pie Chart (Service Distribution)
    const serviceCounts = {};
    data.forEach(o => {
        const cat = (o.services && o.services[0]) ? o.services[0] : 'General';
        serviceCounts[cat] = (serviceCounts[cat] || 0) + 1;
    });
    renderPie(serviceCounts);

    // 3. Bar & Trend Chart (Time Segments)
    const segments = groupDataByTime(data, period, scope);
    renderBar(segments, scope, period);
    renderTrend(segments, scope, period);
}

function groupDataByTime(data, period, scope) {
    const labels = [];
    const values = [];
    const now = new Date();

    if (period === 'day') {
        const hours = 24;
        for (let i = 0; i < hours; i++) {
            labels.push(`${i}:00`);
            const val = data.filter(d => new Date(d.timestamp).getHours() === i)
                           .reduce((sum, d) => sum + (scope === 'orders' ? 1 : (parseFloat(d.total_amount || d.total || 0))), 0);
            values.push(val);
        }
    } else if (period === 'week') {
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        days.forEach((day, idx) => {
            labels.push(day);
            const val = data.filter(d => new Date(d.timestamp).getDay() === idx)
                           .reduce((sum, d) => sum + (scope === 'orders' ? 1 : (parseFloat(d.total_amount || d.total || 0))), 0);
            values.push(val);
        });
    } else if (period === 'month') {
        for (let i = 1; i <= 31; i++) {
            labels.push(`Day ${i}`);
            const val = data.filter(d => new Date(d.timestamp).getDate() === i)
                           .reduce((sum, d) => sum + (scope === 'orders' ? 1 : (parseFloat(d.total_amount || d.total || 0))), 0);
            values.push(val);
        }
    } else if (period === 'year') {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        months.forEach((m, idx) => {
            labels.push(m);
            const val = data.filter(d => new Date(d.timestamp).getMonth() === idx)
                           .reduce((sum, d) => sum + (scope === 'orders' ? 1 : (parseFloat(d.total_amount || d.total || 0))), 0);
            values.push(val);
        });
    }

    return { labels, values };
}

function renderPie(counts) {
    const ctx = document.getElementById('pieChart').getContext('2d');
    if (charts.pie) charts.pie.destroy();
    
    charts.pie = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(counts),
            datasets: [{
                data: Object.values(counts),
                backgroundColor: ['#FF2E63', '#3498db', '#FFB347', '#22c55e', '#a855f7', '#64748b']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } }
        }
    });
}

function renderBar(segments, scope, period) {
    const ctx = document.getElementById('barChart').getContext('2d');
    document.getElementById('barTitle').textContent = scope === 'orders' ? 'Order Volume' : 'Revenue Streams';
    
    if (charts.bar) charts.bar.destroy();
    
    charts.bar = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: segments.labels,
            datasets: [{
                label: scope === 'orders' ? 'Orders' : 'Turnover (₹)',
                data: segments.values,
                backgroundColor: scope === 'orders' ? '#3498db' : '#FF2E63',
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { y: { beginAtZero: true } }
        }
    });
}

function renderTrend(segments, scope, period) {
    const ctx = document.getElementById('trendChart').getContext('2d');
    document.getElementById('trendTitle').textContent = `${period.toUpperCase()} Growth Velocity`;
    
    if (charts.trend) charts.trend.destroy();
    
    // Accumulative
    let acc = 0;
    const accData = segments.values.map(v => acc += v);

    charts.trend = new Chart(ctx, {
        type: 'line',
        data: {
            labels: segments.labels,
            datasets: [{
                label: 'Cumulative Growth',
                data: accData,
                borderColor: '#FF2E63',
                backgroundColor: 'rgba(255, 46, 99, 0.1)',
                fill: true,
                tension: 0.4,
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { subtitle: { display: true, text: 'Accumulative performance' } }
        }
    });
}

function applyTheme(theme) {
    const body = document.getElementById('adminBody');
    body.classList.remove('white-theme', 'dark-theme');
    if(theme === 'dark') body.classList.add('dark-theme');
    else if(theme === 'white') body.classList.add('white-theme');
    else if(window.matchMedia('(prefers-color-scheme: dark)').matches) body.classList.add('dark-theme');
    
    localStorage.setItem('uges_theme', theme);
}

function applyLanguage(lang) {
    localStorage.setItem('uges_lang', lang);
    if(window.applyGlobalLang) window.applyGlobalLang();
}

window.refreshDashboard = refreshDashboard;
