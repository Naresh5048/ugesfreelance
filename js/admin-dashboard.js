import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getFirestore, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, collection, query, where, orderBy, onSnapshot, limit } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";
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

// State
let currentAdmin = null;
let currentView = 'main';
let activityState = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    checkAdminAuth();
    setupEventListeners();
    startLiveOrderFeed();
    refreshMetrics(); 
    updateLastActive();
});

function checkAdminAuth() {
    const adminId = localStorage.getItem('uges_admin_id');
    
    // 1. Immediate ID check
    if (!adminId) {
        console.warn("No administrative session detected. Access portal required.");
        return;
    }

    // Set a loading state for the profile
    const details = document.getElementById('adminDetails');
    if (details) details.innerHTML = '<p style="grid-column: 1/-1; text-align:center; padding: 2rem; color: #64748b;"><i class="fas fa-spinner fa-spin"></i> Synchronizing cloud records...</p>';

    // 2. High-Fidelity Profile Synchronization
    const syncProfile = async () => {
        try {
            console.log("Initiating Security Handshake...");
            
            // First attempt: By exact ID
            let profileSnap = await getDoc(doc(db, "admins", adminId));
            
            // Secondary Fallback: If ID fails, find by verified Email (Bulletproof)
            if (!profileSnap.exists()) {
                console.warn(`ID ${adminId} not found. Attempting Email-based verification...`);
                const user = auth.currentUser;
                if (user && user.email) {
                    const q = query(collection(db, "admins"), where("email", "==", user.email));
                    const qSnap = await getDocs(q);
                    if (!qSnap.empty) {
                        profileSnap = qSnap.docs[0];
                        // Correct the local ID if it was mismatched
                        const correctedId = qSnap.docs[0].id;
                        localStorage.setItem('uges_admin_id', correctedId);
                        console.info("Identity corrected and verified by email.");
                    }
                }
            }

            if (profileSnap && profileSnap.exists()) {
                currentAdmin = profileSnap.data();
                // Ensure the data has an ID for consistency
                if (!currentAdmin.id) currentAdmin.id = profileSnap.id;
                
                renderPersonnelProfile(currentAdmin);
                updateLastActive();
                console.info("Strategic Identity Confirmed:", currentAdmin.name);
            } else {
                console.error("Critical Failure: Identity token exists locally but no record matches in Cloud Registry.");
                if (details) details.innerHTML = `
                    <p style="grid-column: 1/-1; text-align:center; padding: 2rem; color: var(--danger);">
                        <i class="fas fa-exclamation-triangle"></i> Administrative record not found.<br>
                        <span style="font-size:0.8rem; opacity:0.8;">Your Personnel ID (${adminId}) does not match our verified registry.</span>
                    </p>`;
            }
        } catch (err) {
            console.error("Operational Link Error (Profile Sync):", err.message);
            if (details) details.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding: 2rem; color: var(--danger);"><i class="fas fa-wifi"></i> Sync Interrupted: ${err.message}</p>`;
        }
    };

    syncProfile();

    // 3. Silent Security Monitor
    onAuthStateChanged(auth, (user) => {
        if (!user) {
            console.log("Auth Session: Running in persistent autonomous mode.");
        }
    });
}

function renderPersonnelProfile(data) {
    if (!data) return;
    
    // Top-level Dashboard Identity binding
    const uiName = document.getElementById('adminName');
    const uiRole = document.getElementById('adminRole');
    const uiPhoto = document.getElementById('adminPhoto');
    const navPhoto = document.getElementById('navAdminPhoto');
    
    // UI Avatars fallback
    const fallback = `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name || 'Admin')}&background=FF2E63&color=fff&bold=true`;
    
    if (uiName) uiName.textContent = data.name || "Personnel Identity";
    if (uiRole) uiRole.textContent = (data.roleContext || 'Strategic Admin').toUpperCase();
    if (uiPhoto) uiPhoto.src = data.photo || fallback;
    if (navPhoto) navPhoto.src = data.photo || fallback;

    // Injection into Detail Grid
    const details = document.getElementById('adminDetails');
    if (details) {
        details.innerHTML = `
            <div class="detail-item" style="background:#f8fafc; padding:15px; border-radius:12px; border:1px solid #e2e8f0;">
                <p style="font-size:0.7rem; color: #64748b; margin-bottom:5px; text-transform:uppercase; letter-spacing:1px;">Personnel ID</p>
                <p style="font-weight:800; color: #1e293b; font-size:1.1rem;">${data.id || '---'}</p>
            </div>
            <div class="detail-item" style="background:#f8fafc; padding:15px; border-radius:12px; border:1px solid #e2e8f0;">
                <p style="font-size:0.7rem; color: #64748b; margin-bottom:5px; text-transform:uppercase; letter-spacing:1px;">Communication</p>
                <p style="font-weight:800; color: #1e293b;">${data.mobile || data.phone || 'N/A'}</p>
            </div>
            <div class="detail-item" style="background:#f8fafc; padding:15px; border-radius:12px; border:1px solid #e2e8f0;">
                <p style="font-size:0.7rem; color: #64748b; margin-bottom:5px; text-transform:uppercase; letter-spacing:1px;">Email Network</p>
                <p style="font-weight:800; color: #1e293b; font-size:0.9rem; word-break:break-all;">${data.email || 'N/A'}</p>
            </div>
            <div class="detail-item" style="background:#f8fafc; padding:15px; border-radius:12px; border:1px solid #e2e8f0;">
                <p style="font-size:0.7rem; color: #64748b; margin-bottom:5px; text-transform:uppercase; letter-spacing:1px;">Strategic Rank</p>
                <p style="font-weight:800; color: #FF2E63;">${data.roleContext || 'OFFICER'}</p>
            </div>
        `;

        // Verification Card Button - Inline Refresh
        const actionArea = details.parentElement;
        let idBtn = document.getElementById('viewStrategicIdBtn');
        if (!idBtn) {
            idBtn = document.createElement('button');
            idBtn.id = 'viewStrategicIdBtn';
            idBtn.className = 'btn-explore';
            idBtn.style.marginTop = '20px';
            idBtn.style.width = '100%';
            idBtn.innerHTML = '<i class="fas fa-id-card"></i> Open Personnel ID Card';
            actionArea.appendChild(idBtn);
        }
        
        idBtn.onclick = () => {
            document.getElementById('adminIdPhotoPreview').src = data.photo || fallback;
            document.getElementById('adminIdNamePreview').textContent = data.name;
            document.getElementById('adminIdRolePreview').textContent = (data.roleContext || 'ADMIN').toUpperCase();
            document.getElementById('adminIdNumPreview').textContent = `ID: ${data.id}`;
            document.getElementById('adminIdModalOverlay').style.display = 'flex';
        };
    }
}

function setupEventListeners() {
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

    // Dropdown items
    document.getElementById('profileBtn').onclick = () => document.getElementById('profileOverlay').style.display = 'flex';
    document.getElementById('settingsBtn').onclick = () => document.getElementById('settingsOverlay').style.display = 'flex';
    document.getElementById('logoutBtn').onclick = handleLogout;

    // Filter - Now triggers refresh for both main and list views
    document.getElementById('activityFilter').onchange = (e) => {
        activityState = e.target.value;
        if(currentView === 'main') {
            refreshMetrics(); 
        } else {
            loadData(currentView);
        }
    };

    // Navigation events
    window.addEventListener('nav-view', (e) => {
        currentView = e.detail;
        if(currentView !== 'main') {
            loadData(currentView);
        }
    });

    // Theme/Lang
    window.addEventListener('set-theme', (e) => applyTheme(e.detail));
    window.addEventListener('set-lang', (e) => applyLanguage(e.detail));
}

// Added Dynamic Metric Refresh
// Improved Multi-Role Real-Time Metrics Engine
async function refreshMetrics() {
    try {
        const [custS, engS, partS, staffS] = await Promise.all([
            getDocs(collection(db, "customers")),
            getDocs(collection(db, "engineers")),
            getDocs(collection(db, "suppliers")),
            getDocs(collection(db, "admins"))
        ]);

        const counts = {
            customers: custS.docs,
            engineers: engS.docs,
            partners: partS.docs,
            coworkers: staffS.docs
        };

        const now = Date.now();

        const getActiveCount = (docs) => {
            if (activityState === 'all') return docs.length;
            
            return docs.filter(d => {
                const data = d.data();
                const lastSeen = data.lastActive || data.timestamp || 0;
                const isOnline = (now - lastSeen) < 300000; // 5 mins
                return activityState === 'active' ? isOnline : !isOnline;
            }).length;
        };

        const suffix = activityState === 'all' ? 'Registered' : (activityState === 'active' ? 'Active NOW' : 'Offline');

        document.getElementById('statCustSub').textContent = `${getActiveCount(counts.customers)} Members ${suffix}`;
        document.getElementById('statEngSub').textContent = `${getActiveCount(counts.engineers)} Specialists ${suffix}`;
        document.getElementById('statPartSub').textContent = `${getActiveCount(counts.partners)} Channels ${suffix}`;
        document.getElementById('statStaffSub').textContent = `${getActiveCount(counts.coworkers)} Team Members ${suffix}`;
        
        console.group("Syncing Dashboard Pulse...");
        console.info(`Filter: ${activityState}`);
        console.groupEnd();

    } catch(e) {
        console.warn("Real-time metric sync failed.", e);
    }
}

async function handleLogout() {
    try {
        await signOut(auth);
        localStorage.clear();
        sessionStorage.clear();
        window.location.href = 'main-login.html';
    } catch (err) {
        console.error(err);
    }
}

// Data Loading Logic
async function loadData(type) {
    const tableHead = document.getElementById('tableHead');
    const tableBody = document.getElementById('tableBody');
    const listTitle = document.getElementById('listTitle');
    
    tableBody.innerHTML = '<tr><td colspan="10" style="text-align:center; padding: 3rem;">Loading records...</td></tr>';
    
    let collectionName = '';
    let headers = '';
    
    switch(type) {
        case 'customers':
            collectionName = 'customers';
            listTitle.textContent = 'Registered Customers';
            headers = `<tr><th>Profile</th><th>Email</th><th>Phone</th><th>Joined</th><th>Actions</th></tr>`;
            break;
        case 'engineers':
            collectionName = 'engineers';
            listTitle.textContent = 'Engineers Directory';
            headers = `<tr><th>Engineer</th><th>ID</th><th>Domain</th><th>Email</th><th>Phone</th><th>Status</th><th>Actions</th></tr>`;
            break;
        case 'partners':
            collectionName = 'suppliers';
            listTitle.textContent = 'Business Partners';
            headers = `<tr><th>Partner</th><th>ID</th><th>Category</th><th>Email</th><th>Phone</th><th>Actions</th></tr>`;
            break;
        case 'coworkers':
            collectionName = 'admins';
            listTitle.textContent = 'Team Members (Co-workers)';
            headers = `<tr><th>Member</th><th>Role</th><th>ID</th><th>Last Active</th><th>Actions</th></tr>`;
            break;
    }
    
    tableHead.innerHTML = headers;
    
    try {
        // More robust query: handle instances where 'timestamp' might be 'createdAt'
        const q = query(collection(db, collectionName));
        const snapshot = await getDocs(q);
        tableBody.innerHTML = '';
        
        if(snapshot.empty) {
            tableBody.innerHTML = '<tr><td colspan="10" style="text-align:center; padding: 3rem;">No records found.</td></tr>';
            return;
        }

        const now = Date.now();

        snapshot.forEach(docSnap => {
            const data = docSnap.data();
            const id = docSnap.id;
            
            // Filter by activity if selected
            if (activityState === 'active') {
                const lastSeen = data.lastActive || 0;
                if (now - lastSeen > 300000) return; // Not active in last 5 mins
            } else if (activityState === 'inactive') {
                const lastSeen = data.lastActive || 0;
                if (now - lastSeen <= 300000) return; 
            }

            const row = document.createElement('tr');
            
            if(type === 'customers') {
                row.innerHTML = `
                    <td>
                        <div class="user-profile">
                            <img class="user-avatar" src="https://ui-avatars.com/api/?name=${data.name}&background=random" />
                            <div style="font-weight:700;">${data.name}</div>
                        </div>
                    </td>
                    <td>${data.email}</td>
                    <td>${data.phone}</td>
                    <td>${data.createdAt ? new Date(data.createdAt).toLocaleDateString() : '-'}</td>
                    <td>
                        <div class="action-btns">
                            <a href="https://wa.me/${data.phone}" target="_blank" class="btn-whatsapp"><i class="fab fa-whatsapp"></i></a>
                            <button class="btn-block" onclick="blockUser('customers', '${id}', '${data.email}', '${data.phone}', '${data.whatsapp || ''}')">BLOCK</button>
                        </div>
                    </td>
                `;
            } else if(type === 'engineers') {
                const isActive = (now - (data.lastActive || 0)) < 300000;
                row.innerHTML = `
                    <td>
                        <div class="user-profile">
                            <img class="user-avatar" src="${data.photo || 'https://via.placeholder.com/40'}" />
                            <div style="font-weight:700;">${data.name}</div>
                        </div>
                    </td>
                    <td>${data.id}</td>
                    <td style="text-transform:capitalize;">${data.domain}</td>
                    <td>${data.email}</td>
                    <td>${data.phone}</td>
                    <td><span class="order-status" style="background:${isActive?'#ecfdf5':'#f1f5f9'}; color:${isActive?'#065f46':'#94a3b8'};">${isActive?'ACTIVE':'OFFLINE'}</span></td>
                    <td>
                        <div class="action-btns">
                            <a href="https://wa.me/${data.phone || data.whatsapp}" target="_blank" class="btn-whatsapp"><i class="fab fa-whatsapp"></i></a>
                            <button class="btn-block" onclick="blockUser('engineers', '${id}', '${data.email}', '${data.phone || ''}', '${data.whatsapp || ''}')">BLOCK</button>
                        </div>
                    </td>
                `;
            } else if(type === 'partners') {
                row.innerHTML = `
                    <td>
                        <div class="user-profile">
                            <img class="user-avatar" src="${data.photo || 'https://via.placeholder.com/40'}" />
                            <div style="font-weight:700;">${data.name}</div>
                        </div>
                    </td>
                    <td>${data.id}</td>
                    <td style="text-transform:uppercase;">${data.role}</td>
                    <td>${data.email || '-'}</td>
                    <td>${data.phone}</td>
                    <td>
                        <div class="action-btns">
                            <a href="https://wa.me/${data.phone}" target="_blank" class="btn-whatsapp"><i class="fab fa-whatsapp"></i></a>
                            <button class="btn-block" onclick="blockUser('suppliers', '${id}', '${data.email || ''}', '${data.phone}', '${data.whatsapp || ''}')">BLOCK</button>
                        </div>
                    </td>
                `;
            } else if(type === 'coworkers') {
                const lastActiveText = data.lastActive ? new Date(data.lastActive).toLocaleString() : 'Never';
                const isOnline = (now - (data.lastActive || 0)) < 300000;
                row.innerHTML = `
                    <td>
                        <div class="user-profile">
                            <img class="user-avatar" src="${data.photo || 'https://via.placeholder.com/40'}" />
                            <div style="font-weight:700;">${data.name} ${isOnline ? '<i class="fas fa-circle" style="color:var(--success); font-size: 8px;"></i>' : ''}</div>
                        </div>
                    </td>
                    <td>${data.roleContext}</td>
                    <td>${data.id}</td>
                    <td style="font-size:0.85rem; color:var(--text-light);">${lastActiveText}</td>
                    <td>
                        <div class="action-btns">
                            <a href="https://wa.me/${data.mobile || data.whatsapp || data.phone}" target="_blank" class="btn-whatsapp"><i class="fab fa-whatsapp"></i></a>
                            <button class="btn-block" onclick="blockUser('admins', '${id}', '${data.email}', '${data.mobile || data.phone}', '${data.whatsapp || ''}')">BLOCK</button>
                        </div>
                    </td>
                `;
            }
            
            tableBody.appendChild(row);
        });
        
    } catch (err) {
        console.error(err);
        tableBody.innerHTML = '<tr><td colspan="10" style="text-align:center; color: var(--danger); padding: 3rem;">Error fetching data. Check console.</td></tr>';
    }
}

// Global scope block function for table rows
window.blockUser = async (coll, docId, email, phone, whatsapp) => {
    if(!confirm("Are you sure you want to BLOCK and DELETE this user? This action is irreversible.")) return;
    
    try {
        // 1. Add to blocked_data
        const blockId = email || phone;
        if(blockId) {
            await setDoc(doc(db, "blocked_data", blockId), {
                email: email || '',
                phone: phone || '',
                whatsapp: whatsapp || '',
                blockedAt: Date.now(),
                reason: 'Admin blocked'
            });
        }
        
        // 2. Delete Profile
        await deleteDoc(doc(db, coll, docId));
        
        showNotification("User has been blocked and profile deleted successfully.", "success");
        loadData(currentView); // Refresh list
    } catch (err) {
        console.error(err);
        showNotification("Failed to block user: " + err.message, "error");
    }
};

// Live Order Feed
function startLiveOrderFeed() {
    const feed = document.getElementById('orderFeed');
    const q = query(collection(db, "orders"), orderBy("timestamp", "desc"), limit(10));
    
    onSnapshot(q, (snapshot) => {
        if(snapshot.empty) {
            feed.innerHTML = '<div style="text-align:center; padding: 2rem; color: var(--text-light);">No recent orders found.</div>';
            return;
        }
        
        feed.innerHTML = '';
        snapshot.forEach(docSnap => {
            const order = docSnap.data();
            const row = document.createElement('div');
            row.className = 'order-row';
            
            row.innerHTML = `
                <div class="order-info">
                    <h4>${order.customer_name}</h4>
                    <p>${(order.services || []).join(', ')} • ${order.village || 'Unknown Location'}</p>
                </div>
                <div style="text-align: right;">
                    <div class="order-status status-${order.status || 'pending'}">${(order.status || 'pending').toUpperCase()}</div>
                    <div style="font-size: 0.7rem; color: var(--text-light); margin-top: 5px;">${new Date(order.timestamp).toLocaleTimeString()}</div>
                </div>
            `;
            feed.appendChild(row);
        });
    });
}

// Utility
function updateLastActive() {
    const adminId = localStorage.getItem('uges_admin_id');
    if(!adminId) return;
    // Update every minute while session is active
    setInterval(async () => {
        try {
            await updateDoc(doc(db, "admins", adminId), {
                lastActive: Date.now()
            });
        } catch(e) {}
    }, 60000);
    // Immediate update
    updateDoc(doc(db, "admins", adminId), { lastActive: Date.now() });
}

function showNotification(msg, type) {
    const area = document.getElementById('notificationArea');
    const toast = document.createElement('div');
    toast.style.cssText = `
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white; padding: 12px 25px; border-radius: 12px; margin-top: 10px;
        box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); font-weight: 600;
        animation: slideIn 0.3s ease forwards;
    `;
    toast.textContent = msg;
    area.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// Settings
function applyTheme(theme) {
    const body = document.getElementById('adminBody');
    if(theme === 'dark') {
        body.classList.remove('white-theme');
        body.classList.add('dark-theme');
        localStorage.setItem('admin_theme', 'dark');
    } else if(theme === 'white') {
        body.classList.remove('dark-theme');
        body.classList.add('white-theme');
        localStorage.setItem('admin_theme', 'white');
    } else {
        // Default based on system
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            applyTheme('dark');
        } else {
            applyTheme('white');
        }
    }
}

function applyLanguage(lang) {
    localStorage.setItem('uges_lang', lang);
    if(window.applyGlobalLang) window.applyGlobalLang();
    showNotification(`Language set to ${lang.toUpperCase()}`, "success");
}

// Load saved theme
const savedTheme = localStorage.getItem('admin_theme');
if(savedTheme) applyTheme(savedTheme);
const savedLang = localStorage.getItem('admin_lang');
if(savedLang) applyLanguage(savedLang);
