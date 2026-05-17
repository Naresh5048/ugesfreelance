# UGES Pages Source Code

## Accountant Dashboard (accountant-dashboard.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Financial Ledger | Accountant Dashboard | UGES</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root { --blue: #1e293b; --green: #22c55e; --pink: #FF2E63; --border: #e2e8f0; }
        body { font-family: 'Outfit', sans-serif; margin: 0; background: #f1f5f9; }
        
        .header { background: var(--blue); color: #fff; padding: 2rem; border-bottom: 5px solid var(--pink); box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
        .container { padding: 3rem; }

        .table-card { background: #fff; padding: 2rem; border-radius: 20px; box-shadow: 0 5x 25px rgba(0,0,0,0.05); overflow-x: auto; }
        table { width: 100%; border-collapse: collapse; min-width: 1000px; }
        th { text-align: left; padding: 1.2rem; background: #f8fafc; color: #64748b; font-size: 0.9rem; letter-spacing: 1px; }
        td { padding: 1.2rem; border-bottom: 1px solid var(--border); vertical-align: middle; }
        
        .badge { padding: 4px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: 700; text-transform: uppercase; }
        .badge.cash { background: rgba(34, 197, 94, 0.1); color: var(--green); }
        .badge.digital { background: rgba(59, 130, 246, 0.1); color: #3b82f6; }
        
        .amount { font-weight: 800; color: var(--blue); font-size: 1.1rem; }
    </style>
</head>
<body>

    <header class="header">
        <div style="max-width: 1400px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between;">
            <div>
                <h1 style="margin: 0;">Financial Oversight Dashboard</h1>
                <p style="margin: 5px 0 0 0; opacity: 0.7;">Real-time settlement & ledger monitoring</p>
            </div>
            <div style="font-weight: 700; background: rgba(255,255,255,0.1); padding: 10px 20px; border-radius: 12px;">ACCOUNTANT PORTAL</div>
        </div>
    </header>

    <div class="container" style="max-width: 1400px; margin: 0 auto;">
        <div class="table-card">
            <h2 style="margin-bottom: 2rem;"><i class="fas fa-file-invoice-dollar" style="color:var(--pink)"></i> Recent Settlements</h2>
            <table>
                <thead>
                    <tr>
                        <th>SERVICE #</th>
                        <th>CUSTOMER & CONTACT</th>
                        <th>SERVICES ORDERED</th>
                        <th>ENGINEER IN-CHARGE</th>
                        <th>PAYMENT METHOD</th>
                        <th>FINAL AMOUNT</th>
                        <th>TIMESTAMP</th>
                    </tr>
                </thead>
                <tbody id="ledgerTable">
                    <!-- Rows injected here -->
                </tbody>
            </table>
        </div>
    </div>

    <!-- Firebase -->
    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
        import { getFirestore, doc, getDoc, collection, query, orderBy, onSnapshot } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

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

        const table = document.getElementById('ledgerTable');

        // Firestore Listener for Accountant Logs
        const q = query(collection(db, "accountant_dashboard"), orderBy("timestamp", "desc"));
        
        onSnapshot(q, async (snapshot) => {
            if(snapshot.empty) {
                table.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 4rem; color: #64748b;">No financial logs available in Firestore.</td></tr>`;
                return;
            }

            table.innerHTML = '';
            
            for (const docSnapshot of snapshot.docs) {
                const log = docSnapshot.data();
                
                // Fetch Engineer Name from Firestore
                const eSnap = await getDoc(doc(db, "engineers", log.engineer_id));
                const engName = eSnap.exists() ? eSnap.data().name : 'Unknown Engineer';
                const engPhone = eSnap.exists() ? eSnap.data().phone || eSnap.data().personalContact : '';

                const row = document.createElement('tr');
                const isCash = log.method === 'cash';
                
                row.innerHTML = `
                    <td><code>${(log.orderId || '').substring(0, 8)}...</code></td>
                    <td>
                        <div style="font-weight: 700; color: var(--blue);">${log.customer_name}</div>
                        <div style="font-size: 0.85rem; color: #64748b;">${log.customer_phone || ''}</div>
                    </td>
                    <td><div style="max-width: 250px; font-size: 0.9rem;">${(log.services || []).join(', ')}</div></td>
                    <td>
                        <div style="font-weight: 700;">${engName}</div>
                        <div style="font-size: 0.85rem; color: #64748b;">${engPhone}</div>
                    </td>
                    <td><span class="badge ${isCash ? 'cash' : 'digital'}">${(log.method || '').toUpperCase()}</span></td>
                    <td class="amount">₹${log.amount}</td>
                    <td style="font-size: 0.85rem; color: #64748b;">${log.timestamp ? new Date(log.timestamp).toLocaleString() : '-'}</td>
                `;
                table.appendChild(row);
            }
        });
    </script>
</body>
</html>

```

## Admin Dashboard (admin-dashboard.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Master Oversight Control Panel | UGES Admin</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <link rel="stylesheet" href="css/admin.css">
    <style>
        /* Small fixes not in main css */
        .hidden { display: none !important; }
        .view-section { animation: fadeIn 0.4s ease; }
        .theme-white { --bg: #f8fafc; --white: #ffffff; --text: #334155; }
        .theme-dark { --bg: #0f172a; --white: #1e293b; --text: #f8fafc; }
    </style>
</head>
<body id="adminBody" class="white-theme">

    <!-- Premium Navbar -->
    <nav class="admin-nav">
        <div class="nav-left">
            <img src="assets/logo.png" alt="UGES">
            <h1 id="navTitle" data-lang="admin_title">UGES ADMINISTRATION</h1>
        </div>
        <div class="nav-right">
            <div class="dropdown">
                <button class="dropbtn" style="padding: 5px; display: flex; align-items: center; gap: 10px;">
                    <img id="navAdminPhoto" src="https://via.placeholder.com/35" alt="U" style="width:35px; height:35px; border-radius:50%; object-fit:cover; border:2px solid var(--accent);">
                    <i class="fas fa-chevron-down" style="font-size: 0.8rem;"></i>
                </button>
                <div class="dropdown-content">
                    <div id="profileBtn"><i class="fas fa-user-circle"></i> <span data-lang="nav_profile">Profile</span></div>
                    <div id="settingsBtn"><i class="fas fa-cog"></i> <span data-lang="nav_settings">Settings</span></div>
                    <div id="logoutBtn" style="color: var(--danger); border-top: 1px solid #f1f5f9;"><i class="fas fa-sign-out-alt"></i> <span data-lang="nav_logout">Logout</span></div>
                </div>
            </div>
        </div>
    </nav>

    <!-- Main Dashboard View -->
    <main id="mainView" class="dashboard-container view-section">
        
        <!-- Grid of 4 Containers -->
        <div class="stat-grid">
            <!-- Customers Container -->
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-users"></i></div>
                <h3 id="statCustTitle" data-lang="admin_cust">Customers</h3>
                <p id="statCustSub" data-lang="admin_cust_sub">Registered site users</p>
                <button class="btn-explore" data-lang="admin_explore" onclick="showView('customers')">Explore Customers</button>
            </div>

            <!-- Engineers Container -->
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-tools"></i></div>
                <h3 id="statEngTitle" data-lang="admin_eng">Engineers</h3>
                <p id="statEngSub" data-lang="admin_eng_sub">Verified service providers</p>
                <button class="btn-explore" data-lang="admin_explore" onclick="showView('engineers')">Explore Engineers</button>
            </div>

            <!-- Partners Container -->
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-handshake"></i></div>
                <h3 id="statPartTitle" data-lang="admin_part">Business Partners</h3>
                <p id="statPartSub" data-lang="admin_part_sub">Suppliers & Dealers</p>
                <button class="btn-explore" data-lang="admin_explore" onclick="showView('partners')">Explore Partners</button>
            </div>

            <!-- Co-workers Container -->
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-user-tie"></i></div>
                <h3 id="statStaffTitle" data-lang="admin_staff">Co-workers</h3>
                <p id="statStaffSub" data-lang="admin_staff_sub">Admins, Managers, Accountants</p>
                <button class="btn-explore" data-lang="admin_explore" onclick="showView('coworkers')">Explore Co-workers</button>
            </div>
        </div>

        <!-- Filter Section -->
        <div class="filter-section">
            <div style="font-weight: 700; font-size: 1.1rem;"><i class="fas fa-filter" style="color: var(--accent);"></i> <span data-lang="admin_activity">Activity Insight</span></div>
            <div class="filter-controls">
                <select id="activityFilter" class="filter-select">
                    <option value="all" data-lang="all">All Personnel</option>
                    <option value="active" data-lang="admin_active_filter">Active Persons</option>
                    <option value="inactive" data-lang="admin_inactive_filter">Non-Active Persons</option>
                </select>
            </div>
        </div>

        <!-- Active Orders Floater -->
        <div class="orders-float">
            <div class="orders-header">
                <h2 style="font-weight: 800; color: var(--primary);"><i class="fas fa-shopping-cart" style="color: var(--accent);"></i> <span data-lang="admin_live_feed">Live Order Feed</span></h2>
                <div class="live-badge">REAL-TIME MONITORING</div>
            </div>
            <div id="orderFeed" class="order-items">
                <!-- Orders will update every second via JS -->
                <div style="text-align:center; padding: 2rem; color: var(--text-light);">Connecting to live order stream...</div>
            </div>
        </div>

    </main>

    <!-- Detailed List View (Dynamic) -->
    <main id="listView" class="dashboard-container view-section hidden">
        <div style="margin-bottom: 2rem; display: flex; align-items: center; gap: 15px;">
            <button class="btn-explore" onclick="showView('main')" style="padding: 8px 20px; background: #e2e8f0; color: var(--primary);"><i class="fas fa-arrow-left"></i> Back</button>
            <h2 id="listTitle" style="font-weight: 800; font-size: 1.8rem; color: var(--primary);">User Directory</h2>
        </div>

        <div class="data-table-container">
            <table class="data-table">
                <thead id="tableHead">
                    <!-- Dynamic Headers -->
                </thead>
                <tbody id="tableBody">
                    <!-- Dynamic Content -->
                </tbody>
            </table>
        </div>
    </main>

    <!-- Modals -->
    <!-- Profile Modal -->
    <div id="profileOverlay" class="overlay">
        <div class="modal">
            <span class="close-modal" onclick="closeOverlay('profileOverlay')">&times;</span>
            <div style="display: flex; gap: 30px; align-items: start;">
                <img id="adminPhoto" src="https://via.placeholder.com/150" alt="Admin" style="width: 150px; height: 150px; border-radius: 20px; object-fit: cover;">
                <div>
                    <h2 id="adminName" style="font-size: 2rem; margin-bottom: 5px;">Admin Name</h2>
                    <p id="adminRole" style="color: var(--accent); font-weight: 700; margin-bottom: 20px;">SYSTEM ADMINISTRATOR</p>
                    <div id="adminDetails" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;">
                        <!-- Injected -->
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Settings Modal -->
    <div id="settingsOverlay" class="overlay">
        <div class="modal" style="max-width: 500px;">
            <span class="close-modal" onclick="closeOverlay('settingsOverlay')">&times;</span>
            <h2 style="margin-bottom: 1.5rem;"><i class="fas fa-sliders-h"></i> System Settings</h2>
            
            <div style="margin-bottom: 2rem;">
                <label style="display: block; font-weight: 700; margin-bottom: 10px;">Visual Theme</label>
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
                    <button class="filter-select" onclick="setTheme('white')">Light</button>
                    <button class="filter-select" onclick="setTheme('dark')">Dark</button>
                    <button class="filter-select" onclick="setTheme('default')">Default</button>
                </div>
            </div>

            <div style="margin-bottom: 2rem;">
                <label style="display: block; font-weight: 700; margin-bottom: 10px;">Language Preference</label>
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
                    <button class="filter-select" onclick="setLanguage('en')">English</button>
                    <button class="filter-select" onclick="setLanguage('hi')">Hindi</button>
                    <button class="filter-select" onclick="setLanguage('te')">Telugu</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Admin Footer -->
    <footer class="admin-footer">
        <div style="max-width: 1400px; margin: 0 auto;">
            <p>&copy; 2026 UJWAL GLOBAL ENGINEERING SERVICES (UGES). Strategic Management Dashboard.</p>
        </div>
    </footer>

    <div id="notificationArea" class="notification-container" style="position: fixed; bottom: 20px; right: 20px; z-index: 9999;"></div>

    <!-- Personnel ID Card Modal -->
    <div class="id-modal-overlay" id="adminIdModalOverlay" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.85); backdrop-filter:blur(10px); z-index:9999; justify-content:center; align-items:center;">
        <div class="id-card-container" style="background:white; width:340px; border-radius:16px; overflow:hidden; box-shadow:0 15px 40px rgba(0,0,0,0.4); text-align:center; position:relative;">
            <span class="close-modal" style="right:15px; top:10px; color:white; z-index:10; cursor:pointer;" onclick="document.getElementById('adminIdModalOverlay').style.display='none'">&times;</span>
            <div class="id-card-header" style="background:linear-gradient(135deg, #1e3799, #1e3799); color:white; padding:25px 15px 45px; text-transform:uppercase; font-size:0.9rem; font-weight:700; letter-spacing:1px; position:relative;">
                Ujwal Global Engineering Services
                <div class="id-card-logo-container" style="position:absolute; top:100%; left:50%; transform:translate(-50%, -50%); width:70px; height:70px; background:white; border-radius:50%; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 10px rgba(0,0,0,0.1); border:3px solid white;">
                    <img src="assets/logo.png" class="id-card-logo" alt="Logo" style="width:50px;">
                </div>
            </div>
            <div class="id-card-content-body" style="padding: 45px 20px 25px;">
                <img src="https://via.placeholder.com/150" class="id-card-photo" id="adminIdPhotoPreview" alt="Profile" style="width:110px; height:110px; object-fit:cover; border-radius:12px; margin: 0 auto 15px; display:block;">
                <div class="id-card-name" id="adminIdNamePreview" style="font-size:1.4rem; font-weight:700; color:#334155;">-</div>
                <div class="id-card-role" id="adminIdRolePreview" style="color:#FF2E63; font-weight:600; text-transform:uppercase; font-size:0.95rem; margin-bottom:15px;">-</div>
                <div class="id-card-id" id="adminIdNumPreview" style="background:#f1f5f9; padding:6px 15px; border-radius:8px; font-weight:600; letter-spacing:1px; color:#334155;">ID: 000000</div>
                <p style="font-size: 0.8rem; color:#94a3b8; margin-top: 10px;">Verified Command Personnel</p>
                <button class="btn-explore" style="margin-top:20px; width:100%;" onclick="document.getElementById('adminIdModalOverlay').style.display='none'">Close Card</button>
            </div>
        </div>
    </div>

    <!-- Scripts -->
    <script src="js/i18n.js"></script>
    <script type="module" src="js/admin-dashboard.js"></script>
    <script>
        // Simple View Toggling in Global Scope for inline onclick
        function showView(view) {
            const main = document.getElementById('mainView');
            const list = document.getElementById('listView');
            if(view === 'main') {
                list.classList.add('hidden');
                main.classList.remove('hidden');
            } else {
                main.classList.add('hidden');
                list.classList.remove('hidden');
            }
            // Trigger customized data load via CustomEvent for admin-dashboard.js
            window.dispatchEvent(new CustomEvent('nav-view', { detail: view }));
        }

        function closeOverlay(id) {
            document.getElementById(id).style.display = 'none';
        }

        // Expose functions for buttons
        window.setTheme = (t) => window.dispatchEvent(new CustomEvent('set-theme', { detail: t }));
        window.setLanguage = (l) => window.dispatchEvent(new CustomEvent('set-lang', { detail: l }));
    </script>
</body>
</html>

```

## Admin Forgot Password (admin-forgot-password.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UGES - Administration Forgot Password</title>
    <link rel="stylesheet" href="css/styles.css?v=1.0.1">
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        .dynamic-field { display: none; }
        .dynamic-field.active { display: block; animation: zoomIn 0.5s ease; }
    </style>
</head>
<body class="portal-body">
    <div class="main-wrapper">
        <section class="login-section">
            <div class="login-card">
                <div class="logo-container">
                    <img src="assets/logo.png" alt="UGES Logo" class="card-logo">
                </div>
                <h2>Administration Recovery</h2>
                
                <form id="adminForgotForm" novalidate>
                    <div class="input-group">
                        <label for="adminForgotRole">Select Role *</label>
                        <select id="adminForgotRole" required>
                            <option value="">-- Choose Role --</option>
                            <option value="Admin">Admin</option>
                            <option value="Manager">Manager</option>
                            <option value="Accountant">Accountant</option>
                            <option value="Assistant">Assistant</option>
                        </select>
                    </div>

                    <div id="adminPhoneSection" style="display:none; margin-top: 1.5rem;">
                        <p style="text-align: center; font-size: 0.85rem; color: #636e72; margin-bottom: 2rem;">
                            Verify your identity to receive a 6-digit access OTP.
                        </p>
                        
                        <!-- All Admin roles use their Registration ID for secure recovery -->
                        <div class="input-group">
                            <label for="adminForgotId">Personnel Registration ID</label>
                            <input type="text" id="adminForgotId" placeholder="e.g. 845920">
                            <span class="error-msg" id="adminForgotIdError"></span>
                        </div>

                        <div class="button-row">
                            <button type="submit" id="adminSendOtpBtn" class="btn btn-pink">Send OTP</button>
                        </div>
                    </div>

                    <div id="adminOtpSection" style="display: none; margin-top: 1.5rem;">
                        <div class="input-group">
                            <label for="adminOtpInput">Enter 6-Digit OTP</label>
                            <input type="text" id="adminOtpInput" placeholder="Enter Secure OTP" maxlength="6" required>
                        </div>
                        <div class="button-row">
                            <button type="button" id="adminVerifyOtpBtn" class="btn btn-pink">Verify OTP</button>
                        </div>
                    </div>

                    <div class="forgot-link" style="text-align: center; margin-top: 1.5rem;">
                        <a href="main-login.html">Back to Login</a>
                    </div>
                    <div style="margin-top: 1.5rem;">
                        <button type="button" class="btn btn-outline" style="width: 100%; border-radius: 10px;" onclick="window.location.href='index.html'">← Back to Portal</button>
                    </div>
                </form>
            </div>
        </section>

        <footer>
            <div class="footer-content">
                <div class="footer-info">
                    <p>&copy; 2026 Ujwal Global Engineering Services. Secure Portal.</p>
                </div>
            </div>
        </footer>

        <div id="notificationArea" class="notification-container"></div>
    </div>

    <script type="module" src="js/script.js"></script>
    <script>
        document.getElementById('adminForgotRole').addEventListener('change', function() {
            document.getElementById('adminOtpSection').style.display = 'none';
            
            const role = this.value;
            if (role) {
                document.getElementById('adminPhoneSection').style.display = 'block';
                document.getElementById('adminPhoneSection').style.opacity = '1';
                document.getElementById('adminSendOtpBtn').disabled = false;
            } else {
                document.getElementById('adminPhoneSection').style.display = 'none';
            }
        });
    </script>
</body>
</html>

```

## Admin Payment Status (admin-payment-status.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Payment Status Update | UGES Admin</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root { --primary: #FF2E63; --blue: #3498db; --green: #22c55e; --dark: #0f172a; --bg: #f8fafc; }
        body { font-family: 'Outfit', sans-serif; background: var(--bg); display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 20px; }
        .card { background: #fff; padding: 40px; border-radius: 35px; box-shadow: 0 30px 60px rgba(0,0,0,0.12); width: 100%; max-width: 480px; text-align: center; }
        #auth, #main { display: none; }
        h1 { font-size: 1.8rem; margin-bottom: 25px; color: var(--dark); font-weight: 800; }
        input[type="password"] { width: 100%; padding: 18px; border-radius: 18px; border: 1.5px solid #e2e8f0; margin-bottom: 20px; font-size: 1.1rem; box-sizing: border-box; outline: none; }
        input:focus { border-color: var(--primary); }
        .btn { width: 100%; padding: 18px; background: var(--primary); color: #fff; border: none; border-radius: 18px; font-weight: 800; cursor: pointer; transition: 0.3s; font-size: 1rem; }
        .btn:hover { transform: scale(1.02); filter: brightness(1.1); }
        
        .order-summary { background: #f1f5f9; padding: 25px; border-radius: 25px; text-align: left; margin-bottom: 30px; }
        .order-summary h2 { margin: 0 0 15px; color: var(--primary); font-size: 1.3rem; }
        .order-summary p { margin: 8px 0; color: #475569; font-size: 0.95rem; font-weight: 600; }
        
        .status-options { display: flex; flex-direction: column; gap: 15px; margin-bottom: 30px; }
        .option-card { display: flex; align-items: center; gap: 15px; padding: 20px; border: 2px solid #f1f5f9; border-radius: 20px; cursor: pointer; transition: 0.3s; position: relative; }
        .option-card:hover { border-color: var(--primary); }
        .option-card input { display: none; }
        .option-card.selected { border-color: var(--primary); background: rgba(255, 46, 99, 0.04); }
        .indicator { width: 20px; height: 20px; border: 2.5px solid #e2e8f0; border-radius: 50%; position: relative; }
        .selected .indicator { border-color: var(--primary); }
        .selected .indicator::after { content: ''; position: absolute; inset: 4px; background: var(--primary); border-radius: 50%; }
        .option-text h4 { margin: 0; font-size: 1.1rem; }
        .option-text p { margin: 3px 0 0; color: #64748b; font-size: 0.85rem; }

        #toast { position: fixed; top: 20px; padding: 15px 30px; border-radius: 15px; color: #fff; font-weight: 700; transform: translateY(-100px); transition: 0.5s; z-index: 2000; }
        #toast.visible { transform: translateY(0); }
    </style>
</head>
<body>
    <div id="toast">Update successful!</div>
    <div class="card">
        <div id="loader"><i class="fas fa-circle-notch fa-spin fa-3x" style="color:var(--primary)"></i></div>

        <div id="auth">
            <h1>Admin Verification</h1>
            <p style="color:#64748b; margin-bottom:20px;">Protecting UGES financial integrity</p>
            <input type="password" id="pass" placeholder="Administrative Code">
            <button class="btn" onclick="checkAuth()">Verify Security</button>
        </div>

        <div id="main">
            <h1>Payment Audit</h1>
            <div class="order-summary" id="summary">
                <h2 id="summaryItem">Item Name</h2>
                <p id="summaryCust">Customer: --</p>
                <p id="summaryPartner">Partner: --</p>
                <p id="summaryAmt" style="color:var(--primary); font-size: 1.2rem; margin-top: 15px;">Amount: ₹0</p>
            </div>

            <div class="status-options">
                <div class="option-card" id="optDone" onclick="selectStatus('completed')">
                    <div class="indicator"></div>
                    <div class="option-text">
                        <h4>Payment Completed</h4>
                        <p>Screenshot verified, funds confirmed.</p>
                    </div>
                    <input type="radio" name="paymentStatus" value="completed" id="radioDone">
                </div>
                <div class="option-card" id="optWait" onclick="selectStatus('pending')">
                    <div class="indicator"></div>
                    <div class="option-text">
                        <h4>Payment Pending</h4>
                        <p>Funds not received or screenshot missing.</p>
                    </div>
                    <input type="radio" name="paymentStatus" value="pending" id="radioWait">
                </div>
            </div>

            <button class="btn" id="submitBtn" onclick="updateStatus()">Submit Final Report</button>
        </div>
    </div>

    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
        import { getFirestore, doc, getDoc, updateDoc, collection, setDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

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

        const orderId = new URLSearchParams(window.location.search).get('orderId');
        let selectedStatus = '';
        let orderData = null;

        window.checkAuth = () => {
             if(document.getElementById('pass').value === 'uges@123') {
                document.getElementById('auth').style.display = 'none';
                document.getElementById('main').style.display = 'block';
             } else alert("Invalid Code");
        };

        window.selectStatus = (status) => {
            selectedStatus = status;
            const optDone = document.getElementById('optDone');
            const optWait = document.getElementById('optWait');
            optDone.classList.remove('selected');
            optWait.classList.remove('selected');
            if(status === 'completed') optDone.classList.add('selected');
            else optWait.classList.add('selected');
        }

        async function init() {
            if(!orderId) return;
            const snap = await getDoc(doc(db, "product_orders", orderId));
            if(snap.exists()) {
                orderData = snap.data();
                document.getElementById('summaryItem').textContent = orderData.itemName;
                document.getElementById('summaryCust').textContent = `Customer: ${orderData.customerName}`;
                document.getElementById('summaryPartner').textContent = `Partner: ${orderData.partnerName}`;
                document.getElementById('summaryAmt').textContent = `Amount: ₹${orderData.negotiated_amount}`;
                document.getElementById('loader').style.display = 'none';
                document.getElementById('auth').style.display = 'block';
            }
        }

        window.updateStatus = async () => {
            if(!selectedStatus) return alert("Select a status");
            const btn = document.getElementById('submitBtn');
            btn.disabled = true; btn.innerText = "Syncing Records...";

            try {
                // 1. Update global order
                const finalStatus = selectedStatus === 'completed' ? 'payment_completed' : 'payment_pending';
                await updateDoc(doc(db, "product_orders", orderId), { 
                    status: finalStatus,
                    payment_status: selectedStatus 
                });

                // 2. Update Customer History
                if(orderData.customerEmail) {
                    const custHistoryRef = doc(collection(db, "customers", orderData.customerEmail, "history"));
                    await setDoc(custHistoryRef, {
                        ...orderData,
                        status: finalStatus,
                        payment_status: selectedStatus,
                        finalized_at: Date.now()
                    });
                }

                // 3. Update Partner History
                const partnerHistoryRef = doc(collection(db, "suppliers", orderData.partnerId, "history"), orderId);
                await updateDoc(partnerHistoryRef, {
                    status: finalStatus,
                    payment_status: selectedStatus,
                    finalized_at: Date.now()
                });

                const t = document.getElementById('toast');
                t.style.background = (selectedStatus === 'completed' ? '#22c55e' : '#f59e0b');
                t.classList.add('visible');
                btn.innerText = "System Updated";
                
                setTimeout(() => window.close(), 2000);
            } catch(e) { 
                console.error(e);
                alert("Error updating records."); 
                btn.disabled = false;
            }
        };

        init();
    </script>
</body>
</html>

```

## Admin Product Quotation (admin-product-quotation.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Product Quotation | UGES Admin</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root { --primary: #FF2E63; --dark: #0f172a; --bg: #f8fafc; }
        body { font-family: 'Outfit', sans-serif; background: var(--bg); display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 20px; }
        .card { background: #fff; padding: 30px; border-radius: 30px; box-shadow: 0 20px 50px rgba(0,0,0,0.1); width: 100%; max-width: 450px; text-align: center; }
        #auth, #main { display: none; }
        h1 { font-size: 1.8rem; margin-bottom: 20px; color: var(--dark); }
        input { width: 100%; padding: 15px; border-radius: 15px; border: 1px solid #ddd; margin-bottom: 20px; font-size: 1rem; box-sizing: border-box; }
        button { width: 100%; padding: 15px; background: var(--primary); color: #fff; border: none; border-radius: 15px; font-weight: 700; cursor: pointer; transition: 0.3s; }
        button:hover { filter: brightness(1.1); }
        .item-info { background: #f1f5f9; padding: 20px; border-radius: 20px; text-align: left; margin-bottom: 25px; }
        .item-info h3 { margin: 0 0 10px; color: var(--primary); }
        .item-info p { margin: 5px 0; color: #475569; font-size: 0.9rem; }
    </style>
</head>
<body>
    <div class="card">
        <div id="loader"><i class="fas fa-spinner fa-spin fa-3x" style="color:var(--primary)"></i></div>

        <div id="auth">
            <h1>Admin Verification</h1>
            <p>Enter password to set product price</p>
            <input type="password" id="pass" placeholder="Password">
            <button onclick="checkAuth()">Verify</button>
        </div>

        <div id="main">
            <h1>Set Final Price</h1>
            <div class="item-info">
                <h3 id="itemName">Item Name</h3>
                <p id="partnerName">Partner: --</p>
                <p id="customerName">Customer: --</p>
            </div>
            <input type="number" id="finalPrice" placeholder="Enter Negotiated Amount (₹)">
            <button id="saveBtn" onclick="saveQuotation()">Submit Quotation</button>
        </div>
    </div>

    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
        import { getFirestore, doc, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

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

        const orderId = new URLSearchParams(window.location.search).get('orderId');

        window.checkAuth = () => {
            if(document.getElementById('pass').value === 'uges@123') {
                document.getElementById('auth').style.display = 'none';
                document.getElementById('main').style.display = 'block';
            } else alert("Invalid Password");
        };

        async function init() {
            if(!orderId) { alert("Missing Order ID"); return; }
            const snap = await getDoc(doc(db, "product_orders", orderId));
            if(snap.exists()) {
                const d = snap.data();
                document.getElementById('itemName').textContent = d.itemName;
                document.getElementById('partnerName').textContent = `Partner: ${d.partnerName}`;
                document.getElementById('customerName').textContent = `Customer: ${d.customerName}`;
                document.getElementById('loader').style.display = 'none';
                document.getElementById('auth').style.display = 'block';
            } else alert("Order not found");
        }

        window.saveQuotation = async () => {
            const price = parseFloat(document.getElementById('finalPrice').value);
            if(!price) return alert("Enter price");
            const btn = document.getElementById('saveBtn');
            btn.disabled = true; btn.innerText = "Saving...";
            try {
                await updateDoc(doc(db, "product_orders", orderId), {
                    negotiated_amount: price,
                    quotation_status: 'completed',
                    status: 'awaiting_payment'
                });
                btn.innerText = "Success!";
                setTimeout(() => window.close(), 1500);
            } catch(e) { alert("Error saving"); btn.disabled = false; }
        };
        init();
    </script>
</body>
</html>

```

## Admin Quotation (admin-quotation.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Quotation Entry | UGES</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root { 
            --primary: #FF2E63; 
            --dark: #1e293b; 
            --surface: #ffffff;
            --bg-light: #f8fafc;
            --secondary: #64748b;
        }

        body {
            font-family: 'Outfit', sans-serif;
            background: var(--bg-light);
            margin: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            padding: 20px;
            overflow: hidden;
            background: radial-gradient(circle at 10% 10%, rgba(255, 46, 99, 0.05) 0%, transparent 40%),
                        radial-gradient(circle at 90% 90%, rgba(30, 41, 59, 0.05) 0%, transparent 40%),
                        #f8fafc;
        }

        .glow-orb { position: absolute; width: 400px; height: 400px; background: rgba(255, 46, 99, 0.05); filter: blur(80px); border-radius: 50%; z-index: -1; }

        .container {
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            padding: 3rem;
            border-radius: 40px;
            box-shadow: 0 25px 80px rgba(0,0,0,0.07);
            max-width: 480px;
            width: 100%;
            text-align: center;
            border: 1px solid rgba(255, 255, 255, 0.5);
            animation: slideUp 0.6s cubic-bezier(0.165, 0.84, 0.44, 1);
        }

        @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }

        #authSection, #quoteSection {
            display: none;
        }

        .logo-box { margin-bottom: 2rem; }
        .logo-img { height: 60px; filter: drop-shadow(0 5px 15px rgba(255, 46, 99, 0.2)); }

        h1 { color: var(--dark); margin-bottom: 1rem; font-size: 2rem; font-weight: 800; letter-spacing: -0.5px; }
        p { color: var(--secondary); margin-bottom: 2.5rem; line-height: 1.6; }

        .input-group { text-align: left; margin-bottom: 1.5rem; }
        .input-label { display: block; font-size: 0.9rem; font-weight: 700; color: var(--dark); margin-bottom: 8px; margin-left: 5px; }

        input {
            width: 100%;
            padding: 18px 25px;
            border: 2px solid #edeff2;
            border-radius: 20px;
            font-size: 1.1rem;
            box-sizing: border-box;
            font-family: inherit;
            outline: none;
            transition: all 0.3s ease;
            background: #fff;
        }

        input:focus { border-color: var(--primary); box-shadow: 0 10px 20px rgba(255, 46, 99, 0.1); }

        button {
            width: 100%;
            padding: 18px;
            background: var(--primary);
            color: white;
            border: none;
            border-radius: 20px;
            font-size: 1.1rem;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            box-shadow: 0 10px 25px rgba(255, 46, 99, 0.2);
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        button:hover { transform: translateY(-5px); box-shadow: 0 15px 35px rgba(255, 46, 99, 0.3); filter: brightness(1.1); }
        button:disabled { background: #cbd5e1; cursor: not-allowed; transform: none; box-shadow: none; }

        .order-info {
            background: #f8fafc;
            padding: 25px;
            border-radius: 25px;
            text-align: left;
            margin-bottom: 2.5rem;
            border: 1px solid #edeff2;
        }

        .order-info h3 { margin-top: 0; color: var(--dark); font-size: 1.2rem; display: flex; align-items: center; gap: 10px; }
        .order-info h3 i { color: var(--primary); }
        
        .service-list { list-style: none; padding: 0; margin: 15px 0 0; display: flex; flex-wrap: wrap; gap: 8px; }
        .service-list li { background: #fff; padding: 6px 15px; border-radius: 10px; font-size: 0.85rem; color: #475569; font-weight: 600; border: 1px solid #edeff2; }

        #loading { display: flex; flex-direction: column; align-items: center; gap: 20px; }
        .spinner { width: 50px; height: 50px; border: 5px solid rgba(255, 46, 99, 0.1); border-top-color: var(--primary); border-radius: 50%; animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
    </style>
</head>
<body>
    <div class="glow-orb"></div>

    <div class="container">
        <div class="logo-box">
            <img src="assets/logo.png" alt="UGES" class="logo-img">
        </div>

        <div id="loading">
            <div class="spinner"></div>
            <p>Authenticating Session...</p>
        </div>

        <div id="authSection">
            <h1>Admin Shield</h1>
            <p>Accessing the quotation console requires administrative verification.</p>
            <div class="input-group">
                <span class="input-label">Security Password</span>
                <input type="password" id="adminPass" placeholder="••••••••">
            </div>
            <button onclick="verifyPassword()">Verify & Access</button>
        </div>

        <div id="quoteSection">
            <h1>Quotation Entry</h1>
            <p>Update the negotiated service amount for this client.</p>
            
            <div class="order-info">
                 <h3 id="custName"><i class="fas fa-user-circle"></i> Customer: --</h3>
                 <p id="orderIdDisplay" style="font-size: 0.8rem; margin: -5px 0 0; color: #94a3b8; font-weight: 600;">#ORDER-ID</p>
                 <ul class="service-list" id="servicesList">
                     <!-- Services here -->
                 </ul>
            </div>
            
            <div class="input-group">
                <span class="input-label">Negotiated Amount (₹)</span>
                <input type="number" id="quoteAmount" placeholder="Enter final amount">
            </div>
            
            <button id="submitBtn" onclick="submitQuotation()">Confirm & Update</button>
            <p id="statusMsg" style="margin-top: 20px; font-weight: 700; display: none;"></p>
        </div>
    </div>

    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
        import { getFirestore, doc, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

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

        const urlParams = new URLSearchParams(window.location.search);
        const orderId = urlParams.get('orderId');

        window.verifyPassword = () => {
            const pass = document.getElementById('adminPass').value;
            if(pass === 'uges@123') {
                document.getElementById('authSection').style.display = 'none';
                document.getElementById('quoteSection').style.display = 'block';
            } else {
                alert("Incorrect Password!");
            }
        };

        async function loadOrder() {
            if(!orderId) {
                document.getElementById('loading').innerHTML = '<p style="color:red">Error: No Order ID provided.</p>';
                return;
            }

            try {
                const snap = await getDoc(doc(db, "orders", orderId));
                if (snap.exists()) {
                    const data = snap.data();
                    document.getElementById('custName').innerText = `Customer: ${data.customer_name || 'Guest'}`;
                    document.getElementById('orderIdDisplay').innerText = `Order ID: ${orderId}`;
                    
                    const list = document.getElementById('servicesList');
                    list.innerHTML = (data.services || []).map(s => `<li><i class="fas fa-circle"></i> ${s}</li>`).join('');
                    
                    document.getElementById('loading').style.display = 'none';
                    document.getElementById('authSection').style.display = 'block';
                } else {
                    document.getElementById('loading').innerHTML = '<p style="color:red">Error: Order not found.</p>';
                }
            } catch (err) {
                console.error(err);
                document.getElementById('loading').innerHTML = '<p style="color:red">Error loading data.</p>';
            }
        }

        window.submitQuotation = async () => {
            const amount = parseFloat(document.getElementById('quoteAmount').value);
            if(!amount || amount <= 0) {
                alert("Please enter a valid amount");
                return;
            }

            const btn = document.getElementById('submitBtn');
            const msg = document.getElementById('statusMsg');
            btn.disabled = true;
            btn.innerText = "Updating...";

            try {
                await updateDoc(doc(db, "orders", orderId), {
                    negotiated_amount: amount,
                    quotation_status: 'completed'
                });
                msg.style.display = 'block';
                msg.style.color = '#22c55e';
                msg.innerText = "✓ Quotation updated successfully!";
                btn.innerText = "Updated";
                setTimeout(() => window.close(), 2000);
            } catch (err) {
                console.error(err);
                alert("Failed to update quotation.");
                btn.disabled = false;
                btn.innerText = "Update Quotation Amount";
            }
        };

        loadOrder();
    </script>
</body>
</html>

```

## Admin Reset Password (admin-reset-password.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UGES - Admin Reset Password</title>
    <link rel="stylesheet" href="css/styles.css?v=1.0.1">
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
</head>
<body class="portal-body">
    <div class="main-wrapper">
        <section class="login-section">
            <div class="login-card">
                <div class="logo-container">
                    <img src="assets/logo.png" alt="UGES Logo" class="card-logo">
                </div>
                <h2>Admin Role New Password</h2>
                <p style="text-align: center; font-size: 0.85rem; color: #636e72; margin-bottom: 2rem;">
                    Securely update your administration password access.
                </p>
                <form id="adminResetPasswordForm" novalidate>
                    <div class="input-group">
                        <label for="adminNewPassword">New Secure Password</label>
                        <input type="password" id="adminNewPassword" placeholder="Enter new password" required>
                        <span class="error-msg" id="adminNewPasswordError"></span>
                    </div>
                    <div class="input-group">
                        <label for="adminConfirmNewPassword">Verify Password</label>
                        <input type="password" id="adminConfirmNewPassword" placeholder="Confirm new password" required>
                        <span class="error-msg" id="adminConfirmNewPasswordError"></span>
                    </div>
                    <div class="button-row">
                        <button type="submit" class="btn btn-pink">Update Access Password</button>
                    </div>
                    <div style="margin-top: 1.5rem;">
                        <button type="button" class="btn btn-outline" style="width: 100%; border-radius: 10px;" onclick="window.location.href='index.html'">← Back to Portal</button>
                    </div>
                </form>
            </div>
        </section>

        <footer>
            <div class="footer-content">
                <div class="footer-info">
                    <p>&copy; 2026 Ujwal Global Engineering Services. Secure Portal.</p>
                </div>
            </div>
        </footer>

        <div id="notificationArea" class="notification-container"></div>
    </div>

    <script type="module" src="js/script.js"></script>
</body>
</html>

```

## Admin Signup (admin-signup.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UGES - Administration Signup</title>
    <link rel="stylesheet" href="css/styles.css?v=1.0.1">
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <style>
        .dynamic-section { display: none; }
        .dynamic-section.active { display: block; animation: zoomIn 0.5s ease; }

        /* Perfect ID Card Modal for Admin */
        .id-modal-overlay {
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.8);
            backdrop-filter: blur(10px);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 9999;
        }

        .id-card-container {
            background: #ffffff;
            width: 340px;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 15px 40px rgba(0,0,0,0.4);
            text-align: center;
            animation: zoomIn 0.4s ease-out;
            position: relative;
            border: 1px solid rgba(255,255,255,0.2);
        }

        .id-card-header {
            background: linear-gradient(135deg, var(--blue), #1e3799);
            color: #ffffff;
            padding: 25px 15px 45px;
            text-transform: uppercase;
            font-size: 0.95rem;
            font-weight: 700;
            letter-spacing: 1.5px;
            position: relative;
        }

        .id-card-logo-container {
            position: absolute;
            top: 100%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 70px;
            height: 70px;
            background: #ffffff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            border: 3px solid #ffffff;
            z-index: 2;
        }

        .id-card-logo {
            width: 50px;
            height: auto;
        }

        .id-card-content-body {
            padding: 45px 20px 25px;
            background: #ffffff;
            position: relative;
            z-index: 1;
        }

        .id-card-photo {
            width: 110px;
            height: 110px;
            object-fit: cover;
            border-radius: 12px;
            border: 2px solid #edeff2;
            margin: 0 auto 15px;
            display: block;
            box-shadow: 0 4px 10px rgba(0,0,0,0.05);
        }

        .id-card-name {
            font-size: 1.4rem;
            color: var(--text-dark);
            font-weight: 700;
            margin-bottom: 4px;
        }

        .id-card-role {
            color: var(--pink);
            font-weight: 600;
            font-size: 0.95rem;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 15px;
        }

        .id-card-id {
            background: #f8f9fa;
            color: var(--text-dark);
            border: 1px dashed #dcdde1;
            padding: 6px 15px;
            border-radius: 8px;
            display: inline-block;
            font-weight: 600;
            font-size: 1.1rem;
            letter-spacing: 2px;
            margin-bottom: 15px;
        }
    </style>
</head>
<body class="portal-body">
    <div class="main-wrapper">
        <section class="login-section">
            <div class="login-card" style="width: 100%; max-width: 550px; display: block;">
                <div class="logo-container">
                    <img src="assets/logo.png" alt="UGES Logo" class="card-logo">
                </div>
                <h2>Administration Registration</h2>
                <form id="adminSignupForm" novalidate>
                    
                    <!-- Role Selection -->
                    <div class="input-group">
                        <label for="adminRole">Select Administration Role *</label>
                        <select id="adminRole" required>
                            <option value="">-- Choose Role --</option>
                            <option value="Admin">Admin</option>
                            <option value="Manager">Manager</option>
                            <option value="Accountant">Accountant</option>
                            <option value="Assistant">Assistant</option>
                        </select>
                        <span class="error-msg" id="adminRoleError"></span>
                    </div>

                    <!-- Dynamic Form Sections Wrapper -->
                    <div id="adminDynamicFields" style="display: none;">
                        <h3 style="margin: 1.5rem 0 1rem; border-bottom: 2px solid #f0f0f0; padding-bottom: 0.5rem;" id="adminSectionTitle">Details</h3>
                        
                        <!-- Common Full Name -->
                        <div class="input-group" id="grpAdminName">
                            <label for="adminName">Full Name</label>
                            <input type="text" id="adminName" placeholder="Enter Full Name">
                            <span class="error-msg" id="adminNameError"></span>
                        </div>

                        <!-- Phone & Mobile Row -->
                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;" id="grpAdminPhones">
                            <div class="input-group" style="flex: 1; min-width: 200px;">
                                <label for="adminMobile">Mobile Number</label>
                                <input type="tel" id="adminMobile" placeholder="Primary Mobile">
                                <span class="error-msg" id="adminMobileError"></span>
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 200px;" id="grpAdminPhoneBox">
                                <label for="adminPhone">Phone Number (Optional)</label>
                                <input type="tel" id="adminPhone" placeholder="Secondary Phone">
                            </div>
                        </div>

                        <!-- WhatsApp & Email -->
                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;" id="grpAdminConnect">
                            <div class="input-group" style="flex: 1; min-width: 200px;" id="grpAdminWhatsappBox">
                                <label for="adminWhatsapp">WhatsApp Number</label>
                                <input type="tel" id="adminWhatsapp" placeholder="WhatsApp">
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 200px;">
                                <label for="adminEmail">Email Address</label>
                                <input type="email" id="adminEmail" placeholder="Official Email">
                                <span class="error-msg" id="adminEmailError"></span>
                            </div>
                        </div>

                        <!-- Identity Fields (Specifically for Accountant) -->
                        <div id="grpAdminIdentity" style="display: none;">
                            <h4 style="margin: 1rem 0 0.5rem;">Identity Proof (For Verification)</h4>
                            <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                                <div class="input-group" style="flex: 1; min-width: 150px;">
                                    <label for="adminIdType">ID Type</label>
                                    <select id="adminIdType" onchange="toggleAdminId()">
                                        <option value="">-- Select --</option>
                                        <option value="Aadhar Card">Aadhar Card</option>
                                        <option value="PAN Card">PAN Card</option>
                                        <option value="Voter ID">Voter ID</option>
                                    </select>
                                </div>
                                <div class="input-group" style="flex: 1; min-width: 200px; display: none;" id="adminIdNumGroup">
                                    <label for="adminIdNum" id="adminIdNumLabel">ID Number</label>
                                    <input type="text" id="adminIdNum" placeholder="Enter Number">
                                </div>
                            </div>
                            <div class="input-group" style="display: none;" id="adminIdUploadGroup">
                                <label for="adminIdFile">Upload ID Photo (JPG, PNG)</label>
                                <input type="file" id="adminIdFile" accept=".jpg, .jpeg, .png">
                            </div>
                        </div>

                        <!-- Common Passport Photo (For ID Card) -->
                        <div class="input-group" style="margin-top: 1rem;">
                            <label for="adminPassportPhoto">Passport Size Photo (For ID Card - JPG, PNG) *</label>
                            <input type="file" id="adminPassportPhoto" accept=".jpg, .jpeg, .png">
                            <span class="error-msg" id="adminPhotoError"></span>
                        </div>

                        <!-- Passwords -->
                        <div class="input-row" style="display: flex; gap: 1rem; margin-top: 1.5rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 200px;">
                                <label for="adminSignupPass">Create Password</label>
                                <input type="password" id="adminSignupPass" placeholder="Strong password">
                                <span class="error-msg" id="adminPassError"></span>
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 200px;">
                                <label for="adminConfirmPass">Confirm Password</label>
                                <input type="password" id="adminConfirmPass" placeholder="Confirm password">
                                <span class="error-msg" id="adminConfirmPassError"></span>
                            </div>
                        </div>

                        <!-- Action Buttons -->
                        <div class="button-row" style="margin-top: 1.5rem;">
                            <button type="submit" class="btn btn-pink">Register Professional</button>
                            <button type="button" class="btn btn-outline" onclick="window.location.href='main-login.html'">Login Instead</button>
                        </div>
                    </div>

                    <div style="margin-top: 1.5rem;">
                        <button type="button" class="btn btn-outline" style="width: 100%; border-radius: 10px;" onclick="window.location.href='index.html'">← Back to Portal</button>
                    </div>
                </form>
            </div>
        </section>

        <!-- Admin ID Card Layout -->
        <div class="id-modal-overlay" id="adminIdModalOverlay">
            <div class="id-card-container">
                <button class="modal-close" onclick="document.getElementById('adminIdModalOverlay').style.display='none'"><i class="fas fa-times"></i></button>
                <div class="id-card-header">
                    Ujwal Global Engineering Services
                    <div class="id-card-logo-container">
                        <img src="assets/logo.png" class="id-card-logo" alt="Logo">
                    </div>
                </div>
                <div class="id-card-content-body">
                    <img src="https://via.placeholder.com/150" class="id-card-photo" id="adminIdPhotoPreview" alt="Profile">
                    <div class="id-card-name" id="adminIdNamePreview">-</div>
                    <div class="id-card-role" id="adminIdRolePreview">-</div>
                    <div class="id-card-id" id="adminIdNumPreview">ID: 000000</div>
                    <p style="font-size: 0.8rem; color:#a4b0be; margin-top: 10px;">Official System Personnel</p>
                    <button type="button" class="btn btn-pink" style="margin-top: 20px; width: 100%; border-radius: 8px; font-weight: 500;" onclick="window.location.href='main-login.html'">Proceed to Login</button>
                </div>
            </div>
        </div>

        <footer style="margin-top: auto;">
            <div class="footer-content">
                <div class="footer-section footer-brand">
                    <div class="footer-logo-text">
                        <img src="assets/logo.png" alt="UGES">
                        <span>UGES</span>
                    </div>
                    <p>PRECISION. SCALABILITY. EXCELLENCE. Bridging the gap between users and engineering.</p>
                </div>
                
                <div class="footer-section footer-contact">
                    <h3>Contact Us</h3>
                    <p><i class="fas fa-envelope"></i> <a href="mailto:uges24.7customerssupport@gmail.com">uges24.7customerssupport@gmail.com</a></p>
                    <p><i class="fas fa-map-marker-alt"></i> 1-28, Keerthirayuni Gudem, Chandrala, Mylavaram, Krishna District – 521230, Andhra Pradesh, India</p>
                </div>
                
                <div class="footer-section footer-social">
                    <h3>Follow Us</h3>
                    <div class="social-links">
                        <a href="https://www.facebook.com/share/1bjsV27gtU/" target="_blank"><i class="fab fa-facebook-f"></i></a>
                        <a href="https://x.com/ujwal24883" target="_blank"><i class="fab fa-x-twitter"></i></a>
                        <a href="https://www.instagram.com/uges.2224?utm_source=qr&igsh=bXQybTF4bmMzMThs" target="_blank"><i class="fab fa-instagram"></i></a>
                        <a href="https://www.linkedin.com/in/ujwal-borra-257131317?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank"><i class="fab fa-linkedin-in"></i></a>
                        <a href="https://youtube.com/@uges.2224?si=MRIBSp_SHrb0wROQ" target="_blank" title="YouTube"><i class="fab fa-youtube"></i></a>
                        <a href="https://wa.me/919346686110" target="_blank" title="WhatsApp"><i class="fab fa-whatsapp"></i></a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 UJWAL GLOBAL ENGINEERING SERVICES. All rights reserved.</p>
            </div>
        </footer>

        <div id="notificationArea" class="notification-container"></div>
    </div>

    <script type="module" src="js/script.js"></script>
    <script>
        document.getElementById('adminRole').addEventListener('change', function() {
            const role = this.value;
            const container = document.getElementById('adminDynamicFields');
            const phoneBox = document.getElementById('grpAdminPhoneBox');
            const whatsappBox = document.getElementById('grpAdminWhatsappBox');
            const identityBox = document.getElementById('grpAdminIdentity');
            
            if (!role) {
                container.style.display = 'none';
                return;
            }
            
            container.style.display = 'block';
            document.getElementById('adminSectionTitle').innerText = role + ' Requirements';

            // Reset visibility
            phoneBox.style.display = 'block';
            whatsappBox.style.display = 'block';
            identityBox.style.display = 'none';

            if (role === 'Accountant') {
                phoneBox.style.display = 'none'; // Only mobile & whatsapp needed
                identityBox.style.display = 'block'; // Accountants need heavy identity proof
            } else if (role === 'Manager') {
                phoneBox.style.display = 'none'; // Only mobile & whatsapp needed
            } else if (role === 'Assistant') {
                whatsappBox.style.display = 'none'; // Only mobile & phone needed
            }
        });

        function toggleAdminId() {
            const type = document.getElementById('adminIdType').value;
            const numG = document.getElementById('adminIdNumGroup');
            const fileG = document.getElementById('adminIdUploadGroup');
            const label = document.getElementById('adminIdNumLabel');
            
            if (type) {
                numG.style.display = 'block';
                fileG.style.display = 'block';
                label.innerText = type + ' Number';
            } else {
                numG.style.display = 'none';
                fileG.style.display = 'none';
            }
        }
    </script>
</body>
</html>

```

## Admin Verify Payment (admin-verify-payment.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin - Subscription Verification | UGES</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <style>
        :root {
            --pink: #FF2E63;
            --blue: #0f172a;
            --green: #22c55e;
            --bg: #f8fafc;
        }

        body {
            font-family: 'Outfit', sans-serif;
            background: var(--bg);
            margin: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            padding: 20px;
        }

        .auth-card {
            background: white;
            padding: 2.5rem;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.08);
            max-width: 450px;
            width: 100%;
            text-align: center;
        }

        .logo {
            width: 80px;
            margin-bottom: 1.5rem;
        }

        h2 { margin: 0 0 1.5rem; color: var(--blue); }

        .input-group { text-align: left; margin-bottom: 1.5rem; }
        .input-group label { display: block; margin-bottom: 8px; font-weight: 600; color: #64748b; }
        .input-group input {
            width: 100%;
            padding: 12px 15px;
            border: 1px solid #e2e8f0;
            border-radius: 10px;
            font-size: 1rem;
            box-sizing: border-box;
        }

        .btn {
            width: 100%;
            padding: 12px;
            border: none;
            border-radius: 10px;
            font-weight: 700;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.3s;
        }

        .btn-pink { background: var(--pink); color: white; }
        .btn-green { background: var(--green); color: white; margin-top: 1rem; }

        .partner-info {
            background: #f1f5f9;
            padding: 15px;
            border-radius: 12px;
            text-align: left;
            margin-bottom: 1.5rem;
            font-size: 0.95rem;
        }

        .partner-info p { margin: 5px 0; }
        .partner-info b { color: var(--blue); }

        .status-options {
            display: flex;
            gap: 10px;
            margin-bottom: 1.5rem;
        }

        .opt-btn {
            flex: 1;
            padding: 15px;
            border: 2px solid #e2e8f0;
            border-radius: 12px;
            background: white;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.2s;
        }

        .opt-btn.active[data-val="completed"] {
            border-color: var(--green);
            background: #f0fdf4;
            color: #166534;
        }

        .opt-btn.active[data-val="pending"] {
            border-color: #f59e0b;
            background: #fffbeb;
            color: #92400e;
        }

        #verifyScreen, #mainScreen { display: none; }
        #verifyScreen.active, #mainScreen.active { display: block; }
    </style>
</head>
<body>

    <div class="auth-card">
        <img src="assets/logo.png" alt="UGES" class="logo">
        
        <!-- Auth Screen -->
        <div id="verifyScreen" class="active">
            <h2>Admin Verification</h2>
            <div class="input-group">
                <label for="adminPass">Enter Admin Password</label>
                <input type="password" id="adminPass" placeholder="••••••••">
            </div>
            <button class="btn btn-pink" onclick="checkAuth()">Proceed</button>
        </div>

        <!-- Main Screen -->
        <div id="mainScreen">
            <h2>Payment Verification</h2>
            
            <div id="partnerDetails" class="partner-info">
                <p>Loading partner details...</p>
            </div>

            <div class="status-options">
                <div class="opt-btn" data-val="completed" onclick="setStatus('completed')">
                    <i class="fas fa-check-circle"></i><br>Payment Completed
                </div>
                <div class="opt-btn" data-val="pending" onclick="setStatus('pending')">
                    <i class="fas fa-clock"></i><br>Payment Pending
                </div>
            </div>

            <button class="btn btn-green" id="submitBtn" onclick="updateStatus()">Submit Response</button>
        </div>
    </div>

    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
        import { getFirestore, doc, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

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

        let selectedStatus = '';
        let signupId = new URLSearchParams(window.location.search).get('sid');

        window.checkAuth = () => {
            const pass = document.getElementById('adminPass').value;
            if (pass === 'uges@123') {
                document.getElementById('verifyScreen').classList.remove('active');
                document.getElementById('mainScreen').classList.add('active');
                loadPartnerData();
            } else {
                alert("Incorrect password!");
            }
        };

        async function loadPartnerData() {
            if (!signupId) {
                document.getElementById('partnerDetails').innerHTML = "<p style='color:red;'>Invalid Signup ID!</p>";
                return;
            }

            const docSnap = await getDoc(doc(db, "pending_partner_payments", signupId));
            if (docSnap.exists()) {
                const data = docSnap.data();
                document.getElementById('partnerDetails').innerHTML = `
                    <p><b>Name:</b> ${data.name}</p>
                    <p><b>Email:</b> ${data.email}</p>
                    <p><b>Phone:</b> ${data.phone}</p>
                    <p><b>Role:</b> ${data.role}</p>
                    <p><b>Plan:</b> ₹${data.amount}</p>
                    <p><b>Current Status:</b> <span style="text-transform: uppercase; font-weight: bold;">${data.status}</span></p>
                `;
                selectedStatus = data.status;
                highlightStatus(selectedStatus);
            } else {
                document.getElementById('partnerDetails').innerHTML = "<p style='color:red;'>Data not found!</p>";
            }
        }

        window.setStatus = (s) => {
            selectedStatus = s;
            highlightStatus(s);
        };

        function highlightStatus(s) {
            document.querySelectorAll('.opt-btn').forEach(btn => {
                btn.classList.remove('active');
                if (btn.getAttribute('data-val') === s) btn.classList.add('active');
            });
        }

        window.updateStatus = async () => {
            if (!selectedStatus) return alert("Select a status first!");
            if (!signupId) return;

            const btn = document.getElementById('submitBtn');
            btn.disabled = true;
            btn.innerText = "Updating...";

            try {
                await updateDoc(doc(db, "pending_partner_payments", signupId), {
                    status: selectedStatus,
                    verifiedAt: new Date().toISOString()
                });
                alert("Status updated successfully! The partner's Register button will reflect this change.");
                window.close(); // Close if possible, or just stay
            } catch (err) {
                alert("Error updating status: " + err.message);
                btn.disabled = false;
                btn.innerText = "Submit Response";
            }
        };
    </script>
</body>
</html>

```

## Admin Verify (admin-verify.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UGES | Admin Verification</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <style>
        :root { --blue: #1e293b; --pink: #FF2E63; --green: #22c55e; }
        body { font-family: 'Outfit', sans-serif; background: #f1f5f9; margin: 0; padding: 20px; }
        
        /* Auth Screen */
        .auth-container {
            max-width: 400px;
            margin: 100px auto;
            background: #fff;
            padding: 30px;
            border-radius: 20px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.1);
            text-align: center;
        }

        /* List Screen */
        .admin-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        .request-card {
            background: #fff;
            border-radius: 16px;
            padding: 20px;
            margin-bottom: 20px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.03);
            display: flex;
            gap: 20px;
            align-items: center;
        }
        .req-img { width: 150px; height: 150px; object-fit: contain; cursor: pointer; border-radius: 10px; border: 1px solid #e2e8f0; }
        .req-info { flex: 1; }
        .badge { padding: 4px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: 700; }
        .pending { background: rgba(230,126,34,0.1); color: #e67e22; }
        .completed { background: rgba(34,197,94,0.1); color: #22c55e; }

        input { width: 100%; padding: 12px; margin: 15px 0; border: 1px solid #e2e8f0; border-radius: 8px; box-sizing: border-box; }
        .btn { padding: 10px 20px; border-radius: 10px; border: none; font-weight: 600; cursor: pointer; transition: 0.3s; }
        .btn-pink { background: var(--pink); color: #fff; }
        .btn-green { background: var(--green); color: #fff; }
        .modal { position: fixed; inset: 0; background: rgba(0,0,0,0.9); z-index: 9999; display: none; align-items: center; justify-content: center; padding: 20px; }
        .modal img { max-width: 100%; max-height: 90vh; }

        @media (max-width: 600px) {
            .request-card { flex-direction: column; text-align: center; }
            .req-img { width: 100%; height: 200px; }
            .badge { margin-bottom: 10px; display: inline-block; }
            .admin-header { flex-direction: column; gap: 1rem; text-align: center; }
        }

        /* Decision Cards Styles */
        .decision-card { 
            padding: 18px; 
            border: 2.5px solid #e2e8f0; 
            border-radius: 15px; 
            text-align: center; 
            transition: all 0.3s ease; 
            background: #fff;
        }
        .decision-card:hover { transform: translateY(-2px); border-color: #cbd5e1; }
        
        .radio-input:checked + .decision-card.completed { 
            border-color: var(--green); 
            background: rgba(34,197,94,0.08); 
            color: var(--green); 
            transform: translateY(-3px); 
            box-shadow: 0 5px 15px rgba(34, 197, 94, 0.1); 
        }
        
        .radio-input:checked + .decision-card.pending { 
            border-color: #f59e0b; 
            background: rgba(245,158,11,0.08); 
            color: #f59e0b; 
            transform: translateY(-3px); 
            box-shadow: 0 5px 15px rgba(245, 158, 11, 0.1); 
        }
    </style>
</head>
<body>

    <div id="authScreen" class="auth-container">
        <img src="assets/logo.png" width="80" style="margin-bottom: 20px;">
        <h1 style="font-size: 1.8rem; margin-bottom: 10px;">Security Hub</h1>
        <p style="color: #64748b; margin-bottom: 30px;">Enter Administrative Code to audit payments.</p>
        <div style="position: relative;">
            <input type="password" id="adminPass" placeholder="Audit Password" style="padding-left: 45px;">
            <i class="fas fa-lock" style="position: absolute; left: 15px; top: 28px; color: #cbd5e1;"></i>
        </div>
        <button class="btn btn-pink" style="width: 100%; height: 55px; font-size: 1.1rem; border-radius: 15px; margin-top: 10px;" onclick="verifyAdmin()">Unlock Portal</button>
    </div>

    <div id="adminPanel" style="display: none; max-width: 800px; margin: 0 auto; padding: 20px;">
        <div class="admin-header" style="background: #fff; padding: 30px; border-radius: 20px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); margin-top: 20px;">
            <div style="text-align: left;">
                <h1 style="color: var(--blue); font-weight: 800; margin: 0;">Audit Console</h1>
                <p style="margin: 5px 0 0; color: #64748b; font-weight: 500;">Real-time Payment Verifications</p>
            </div>
            <button class="btn btn-pink" style="padding: 12px 25px; border-radius: 12px;" onclick="location.reload()">
                <i class="fas fa-sync-alt"></i> Refresh
            </button>
        </div>
        
        <div id="requestList" style="margin-top: 30px;">
            <div style="text-align: center; padding: 50px;">
                <i class="fas fa-spinner fa-spin fa-3x" style="color: var(--pink); margin-bottom: 15px;"></i>
                <p style="color: #64748b;">Syncing with cloud records...</p>
            </div>
        </div>
    </div>

    <div id="zoomModal" class="modal" onclick="this.style.display='none'">
        <img id="zoomedImg">
    </div>

    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
        import { getFirestore, collection, onSnapshot, doc, updateDoc, query, orderBy, getDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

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

        const urlParams = new URLSearchParams(window.location.search);
        const reqType = urlParams.get('type');
        const reqId = urlParams.get('id');

        window.verifyAdmin = () => {
            const pass = document.getElementById('adminPass').value;
            if (pass === 'uges@123') {
                document.getElementById('authScreen').style.display = 'none';
                document.getElementById('adminPanel').style.display = 'block';
                
                if (reqType && reqId) {
                    loadSpecificRequest(reqType, reqId);
                } else {
                    loadRequests();
                }
            } else {
                alert("Incorrect Password!");
            }
        };

        async function loadSpecificRequest(type, id) {
            const list = document.getElementById('requestList');
            const collectionName = (type === 'maintenance') ? "maintenance_charges" : "verification_requests";
            
            try {
                const snap = await getDoc(doc(db, collectionName, id));
                if (!snap.exists()) {
                    list.innerHTML = `<p style="text-align: center; color: #ef4444;">Request ID ${id} not found.</p>`;
                    return;
                }
                renderCard(snap.id, snap.data(), type);
            } catch (err) {
                list.innerHTML = `<p style="text-align: center; color: #ef4444;">Error: ${err.message}</p>`;
            }
        }

        function loadRequests() {
            // Default to engineer registration requests
            const q = query(collection(db, "verification_requests"), orderBy("timestamp", "desc"));
            onSnapshot(q, (snapshot) => {
                const list = document.getElementById('requestList');
                list.innerHTML = '<h2>Engineer Registrations</h2>';
                
                if (snapshot.empty) {
                    list.innerHTML += '<p style="text-align: center; color: #64748b;">No verification requests found.</p>';
                } else {
                    snapshot.forEach(docSnap => renderCard(docSnap.id, docSnap.data(), 'registration', true));
                }

                // Also load maintenance
                loadMaintenanceList();
            });
        }

        function loadMaintenanceList() {
            const q = query(collection(db, "maintenance_charges"), orderBy("timestamp", "desc"));
            onSnapshot(q, (snapshot) => {
                const list = document.getElementById('requestList');
                const mHeader = document.createElement('h2');
                mHeader.style = "margin-top: 3rem; border-top: 1px solid #e2e8f0; padding-top: 2rem;";
                mHeader.innerText = "Daily Maintenance Charges";
                list.appendChild(mHeader);

                if (snapshot.empty) {
                    list.innerHTML += '<p style="text-align: center; color: #64748b;">No maintenance requests found.</p>';
                } else {
                    snapshot.forEach(docSnap => renderCard(docSnap.id, docSnap.data(), 'maintenance', true));
                }
            });
        }

        window.selectedStatusMap = {};
        window.updateLocalMap = (id, status) => {
            window.selectedStatusMap[id] = status;
            console.log(`Local status for ${id} set to ${status}`);
            
            // Activate the submit button for this specific card
            const submitBtn = document.getElementById(`submit_${id}`);
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.style.cursor = 'pointer';
            }
        };

        function renderCard(id, data, type, append = false) {
            const list = document.getElementById('requestList');
            const card = document.createElement('div');
            card.className = 'request-card';
            card.style = "background: #fff; border-radius: 20px; padding: 25px; margin-bottom: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.03); border: 1px solid #f1f5f9; display: flex; flex-direction: column; gap: 20px;";
            
            // Force selection: initialize this request's map entry to null
            window.selectedStatusMap[id] = null;

            const badgeColor = data.status === 'completed' ? 'var(--green)' : '#e67e22';
            const badgeBg = data.status === 'completed' ? 'rgba(34,197,94,0.1)' : 'rgba(230,126,34,0.1)';

            let details = `
                <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #f1f5f9; padding-bottom: 15px;">
                    <div>
                        <h3 style="margin: 0; font-size: 1.2rem; display: flex; align-items: center; gap: 8px;">
                            ${data.name || data.engineer_name || 'Verification Request'}
                            ${type === 'maintenance' ? '<small style="background: #eff6ff; color: #3b82f6; padding: 2px 8px; border-radius: 6px; font-size: 0.65rem;">MAINTENANCE</small>' : ''}
                        </h3>
                        <p style="margin: 5px 0 0; font-size: 0.85rem; color: #64748b; font-weight: 500;">
                            Received: ${new Date(data.timestamp || Date.now()).toLocaleString()}
                        </p>
                    </div>
                    <span style="background: ${badgeBg}; color: ${badgeColor}; padding: 6px 14px; border-radius: 12px; font-size: 0.75rem; font-weight: 800; letter-spacing: 0.5px;">
                        ${(data.status || 'PENDING').toUpperCase()}
                    </span>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
                    <div style="background: #f8fafc; padding: 15px; border-radius: 12px;">
                        <p style="margin: 0; font-size: 0.75rem; color: #94a3b8; font-weight: 700; text-transform: uppercase;">User Identity</p>
                        <p style="margin: 5px 0 0; font-weight: 600; font-size: 0.95rem; color: var(--blue);">
                            <i class="fas fa-phone-alt" style="width: 20px;"></i> ${data.phone || data.engineer_id || 'N/A'}
                        </p>
                    </div>
                    <div style="background: #f8fafc; padding: 15px; border-radius: 12px;">
                        <p style="margin: 0; font-size: 0.75rem; color: #94a3b8; font-weight: 700; text-transform: uppercase;">Request Detail</p>
                        <p style="margin: 5px 0 0; font-weight: 700; color: var(--pink); font-size: 0.95rem;">
                            <i class="fas fa-crown" style="width: 20px;"></i> ${data.plan || data.date || 'Standard'} ${data.amount ? '- ₹'+data.amount : ''}
                        </p>
                    </div>
                </div>

                <div style="margin-top: 10px;">
                    <p style="font-weight: 800; color: var(--blue); margin-bottom: 12px; font-size: 0.95rem;">Select Payment Status:</p>
                    <div style="display: flex; gap: 15px; flex-wrap: wrap;">
                        <label style="flex: 1; min-width: 140px; cursor: pointer; position: relative;">
                            <input type="radio" class="radio-input" name="status_${id}" value="completed" onchange="updateLocalMap('${id}', 'completed')" style="position: absolute; opacity: 0; width: 0; height: 0;">
                            <div class="decision-card completed">
                                <i class="fas fa-check-circle" style="display: block; font-size: 1.4rem; margin-bottom: 6px;"></i>
                                <span style="font-size: 0.95rem; font-weight: 700;">Completed</span>
                            </div>
                        </label>
                        <label style="flex: 1; min-width: 140px; cursor: pointer; position: relative;">
                            <input type="radio" class="radio-input" name="status_${id}" value="pending" onchange="updateLocalMap('${id}', 'pending')" style="position: absolute; opacity: 0; width: 0; height: 0;">
                            <div class="decision-card pending">
                                <i class="fas fa-clock" style="display: block; font-size: 1.4rem; margin-bottom: 6px;"></i>
                                <span style="font-size: 0.95rem; font-weight: 700;">Pending</span>
                            </div>
                        </label>
                    </div>
                    <button class="btn btn-pink" id="submit_${id}" disabled style="width: 100%; height: 55px; border-radius: 15px; margin-top: 20px; font-size: 1rem; font-weight: 800; box-shadow: 0 4px 15px rgba(255, 46, 99, 0.2); opacity: 0.5; cursor: not-allowed;" onclick="updateStatus('${id}', '${type}')">
                       Submit Update
                    </button>
                </div>
            `;

            card.innerHTML = details;
            if (append) list.appendChild(card);
            else list.innerHTML = card.outerHTML;
        }

        window.updateStatus = async (id, type) => {
            const status = window.selectedStatusMap[id];
            if (!status) return alert("Please select a status first.");

            const collectionName = (type === 'maintenance') ? "maintenance_charges" : "verification_requests";
            const btn = document.getElementById(`submit_${id}`);
            const originalText = btn.innerText;
            btn.disabled = true;
            btn.innerText = "Processing...";

            try {
                console.log(`Updating ${collectionName}/${id} to ${status}`);
                await updateDoc(doc(db, collectionName, id), { 
                    status: status, 
                    lastVerified: new Date().toISOString()
                });
                alert(`SUCCESS: Payment marked as ${status.toUpperCase()}. The engineer's button is now activated.`);
                if (reqId) window.location.href = "admin-verify.html"; 
                else location.reload();
            } catch (err) {
                console.error("Update failed:", err);
                alert("Update failed: " + err.message);
                btn.disabled = false;
                btn.innerText = originalText;
            }
        };

        window.zoom = (src) => {
            document.getElementById('zoomModal').style.display = 'flex';
            document.getElementById('zoomedImg').src = src;
        };
    </script>
</body>
</html>

```

## Booking Execution (booking-execution.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Booking Execution | UGES</title>
    <link rel="stylesheet" href="css/styles.css?v=1.3.8">
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --primary: #FF2E63;
            --dark: #1e293b;
            --surface: #ffffff;
            --border: #e2e8f0;
            --bg-light: #f8fafc;
        }

        body {
            background: var(--bg-light);
            color: #1e293b;
            font-family: 'Outfit', sans-serif;
            overflow-x: hidden;
            background: radial-gradient(circle at 10% 10%, rgba(255, 46, 99, 0.02) 0%, transparent 40%),
                        radial-gradient(circle at 90% 90%, rgba(52, 152, 219, 0.02) 0%, transparent 40%),
                        #f8fafc;
        }

        .booking-header {
            padding: 1.2rem 5%;
            background: #ffffff;
            border-bottom: 1px solid rgba(0,0,0,0.05);
            position: sticky;
            top: 0; z-index: 1000;
            display: flex; align-items: center; justify-content: space-between;
            box-shadow: 0 5px 20px rgba(0,0,0,0.05);
        }

        .header-logo { height: 45px; transition: transform 0.4s; }
        .header-logo:hover { transform: scale(1.1) rotate(5deg); }
        .header-title { font-size: 1.8rem; font-weight: 800; background: linear-gradient(135deg, #FF2E63, #FFD369); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }

        .booking-main { padding: 4rem 5%; max-width: 1100px; margin: 0 auto; width: 100%; }

        .execution-card {
            background: rgba(255, 255, 255, 0.85); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.4); border-radius: 40px; padding: 4rem; 
            box-shadow: 0 25px 80px rgba(0,0,0,0.08); position: relative; overflow: hidden;
            animation: slideUp 0.8s cubic-bezier(0.165, 0.84, 0.44, 1);
        }

        .execution-card::before {
            content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%;
            background: linear-gradient(110deg, transparent 0%, rgba(255, 255, 255, 0.1) 45%, rgba(255, 255, 255, 0.3) 50%, rgba(255, 255, 255, 0.1) 55%, transparent 100%);
            transform: translateX(-100%); transition: all 1s ease; pointer-events: none;
        }
        .execution-card:hover::before { transform: translateX(100%); }

        .execution-card::after {
            content: ''; position: absolute; inset: 0;
            background: radial-gradient(circle at top left, rgba(255, 46, 99, 0.05) 0 3px, transparent 0) 0 0/60px 60px;
            opacity: 0.8; z-index: -1; animation: bubbleDrift 20s linear infinite;
        }

        @keyframes slideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes bubbleDrift { 0% { background-position: 0 0; } 100% { background-position: 120px 120px; } }

        .section-title { font-size: 2.2rem; font-weight: 800; margin-bottom: 2.5rem; display: flex; align-items: center; gap: 15px; letter-spacing: -1px; }
        .section-title i { color: var(--primary); font-size: 1.8rem; }

        .selected-services-grid { display: grid; gap: 20px; margin-bottom: 3.5rem; }

        .service-summary-item {
            background: #fff; border: 1px solid rgba(0,0,0,0.04); border-radius: 25px; padding: 22px 30px;
            display: flex; align-items: center; justify-content: space-between; transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            box-shadow: 0 10px 25px rgba(0,0,0,0.02);
        }

        .service-summary-item:hover { transform: translateX(10px); border-color: var(--primary); box-shadow: 0 15px 40px rgba(255, 46, 99, 0.1); }

        .service-code-badge { background: rgba(255,46,99,0.08); color: var(--primary); padding: 5px 12px; border-radius: 8px; font-weight: 800; font-size: 0.8rem; letter-spacing: 1px; }

        .service-item-info h4 { font-size: 1.25rem; font-weight: 800; color: #1e293b; display: flex; align-items: center; gap: 15px; }

        .btn-add-more {
            background: transparent; border: 2px dashed rgba(0,0,0,0.1); color: #64748b; padding: 1.5rem;
            border-radius: 20px; font-size: 1rem; font-weight: 600; cursor: pointer; width: 100%; transition: all 0.3s;
            margin-bottom: 3rem;
        }
        .btn-add-more:hover { border-color: var(--primary); color: var(--primary); background: rgba(255,46,99,0.02); transform: scale(1.01); }

        .disclaimer-section {
            background: rgba(234, 179, 8, 0.05); border: 1px solid rgba(234, 179, 8, 0.15);
            border-radius: 25px; padding: 25px; margin-bottom: 3rem;
        }

        .checkbox-wrapper { display: flex; align-items: flex-start; gap: 20px; cursor: pointer; }
        .checkbox-wrapper input { display: none; }
        .custom-checkbox {
            width: 28px; height: 28px; border: 2.5px solid var(--primary); border-radius: 10px;
            display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: all 0.3s;
            background: #fff;
        }
        .checkbox-wrapper input:checked + .custom-checkbox { background: var(--primary); box-shadow: 0 0 15px rgba(255, 46, 99, 0.4); }
        .checkbox-wrapper input:checked + .custom-checkbox::after { content: "\f00c"; font-family: "Font Awesome 6 Free"; font-weight: 900; color: #fff; font-size: 14px; }

        .disclaimer-text { color: #475569; font-size: 1rem; line-height: 1.6; }
        .disclaimer-text strong { color: #000; font-weight: 700; }

        .action-group { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }

        .btn-action {
            padding: 1.2rem; border-radius: 20px; font-size: 1rem; font-weight: 800; cursor: pointer;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); border: none; color: #fff;
            display: flex; align-items: center; justify-content: center; gap: 12px; text-transform: uppercase; letter-spacing: 0.5px;
        }

        .btn-quotation { background: #22c55e; box-shadow: 0 10px 25px rgba(34, 197, 94, 0.2); }
        .btn-complete { background: #FF2E63; box-shadow: 0 10px 25px rgba(255, 46, 99, 0.2); }

        .btn-action:hover:not(:disabled) { transform: translateY(-5px) scale(1.02); filter: brightness(1.1); }
        .btn-action:disabled { background: #f1f5f9; color: #94a3b8; box-shadow: none; cursor: not-allowed; opacity: 0.8; }

        @media (max-width: 768px) {
            .action-group { grid-template-columns: 1fr; }
            .execution-card { padding: 2rem; }
            .section-title { font-size: 1.8rem; }
            .booking-main { padding: 2rem 1rem; }
        }
    </style>
</head>
<body>

    <header class="booking-header">
        <div class="header-logo-group">
            <img src="assets/logo.png" alt="UGES" class="header-logo">
            <span class="header-title">UGES</span>
        </div>
    </header>

    <main class="booking-main">
        <div class="execution-card">
            <h2 class="section-title"><i class="fas fa-file-invoice"></i> Service Summary</h2>
            
            <div id="servicesList" class="selected-services-grid">
                <!-- Services will be injected here -->
            </div>

            <div class="add-more-container">
                <button class="btn-add-more" onclick="addAnotherService()">
                    <i class="fas fa-plus"></i> Add Another Service
                </button>
            </div>

            <div class="disclaimer-section">
                <label class="checkbox-wrapper">
                    <input type="checkbox" id="analyzeCheck">
                    <span class="custom-checkbox"></span>
                    <span class="disclaimer-text">
                        I agree to the <strong>Problem Analyzation Charge</strong>. 
                        UGES will apply a technical assessment fee based on the distance (KM) from our dispatch center to your location. 
                    </span>
                </label>
            </div>

            <div class="action-group">
                <button class="btn-action btn-quotation" id="quoteBtn" disabled onclick="sendForQuotation()">
                    <i class="fab fa-whatsapp"></i> Send for Quotation
                </button>
                <button class="btn-action btn-complete" id="completeBtn" disabled onclick="triggerQuotationComplete()">
                    <i class="fas fa-check-circle"></i> Quotation Completed
                </button>
                <button class="btn-action" id="cancelBtn" style="display: none; background: #64748b; grid-column: span 2; margin-top: 10px;" onclick="cancelOrder()">
                    <i class="fas fa-times-circle"></i> Cancel Order
                </button>
            </div>
        </div>
    </main>

    <script src="js/services-data.js?v=1.3.8"></script>
    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
        import { getFirestore, collection, addDoc, onSnapshot, doc, updateDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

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

        window.saveOrderToFirestore = async (orderData) => {
            const docRef = await addDoc(collection(db, "orders"), orderData);
            return docRef.id;
        };

        window.updateReadyOrder = async (orderId, updateData) => {
            const orderRef = doc(db, "orders", orderId);
            await updateDoc(orderRef, updateData);
        };

        window.cancelOrder = async () => {
             if(!currentOrderId) return;
             const confirmCancel = confirm("Are you sure you want to cancel this order?");
             if(!confirmCancel) return;

             try {
                const orderRef = doc(db, "orders", currentOrderId);
                await deleteDoc(orderRef);
                localStorage.removeItem('uges_current_order_id');
                localStorage.removeItem('uges_selected_services');
                alert("Order cancelled successfully.");
                window.location.href = 'home.html';
             } catch(err) {
                console.error("Cancellation failed:", err);
                alert("Error cancelling order.");
             }
        };

        window.setupOrderListener = (orderId) => {
            onSnapshot(doc(db, "orders", orderId), async (snap) => {
                if(snap.exists()) {
                    const data = snap.data();
                    if(data.quotation_status === 'completed') {
                        const compBtn = document.getElementById('completeBtn');
                        
                        // Calculate GST
                        const negotiated = parseFloat(data.negotiated_amount || 0);
                        const gst = negotiated * 0.18;
                        const finalAmount = Math.ceil(negotiated + gst);

                        // Fetch Customer State
                        let customerState = localStorage.getItem('uges_customer_state') || '';
                        if (!customerState && data.customer_email) {
                            try {
                                const cSnap = await getDoc(doc(db, "customers", data.customer_email));
                                if (cSnap.exists()) {
                                    customerState = cSnap.data().state || '';
                                }
                            } catch (e) {
                                console.error("Error fetching state:", e);
                            }
                        }

                        let gstMessage = "";
                        const stateStr = customerState || 'your state';
                        if (stateStr.toLowerCase() === "andhra pradesh") {
                            gstMessage = `your'e from ${stateStr} so you just also wants to pay 9% SGST and 9% cgst`;
                        } else {
                            gstMessage = `your'e state is ${stateStr} so you want pay 18%gst`;
                        }

                        compBtn.disabled = false;
                        compBtn.innerHTML = `
                            <div style="display:flex; flex-direction:column; align-items:center; gap:5px; padding:10px;">
                                <span><i class="fas fa-check-circle"></i> Quotation Approved (₹${finalAmount})</span>
                                <small style="text-transform:none; font-size:0.75rem; opacity:0.9; line-height:1.2;">${gstMessage}</small>
                            </div>
                        `;
                        
                        const cancelBtn = document.getElementById('cancelBtn');
                        if(cancelBtn) {
                            cancelBtn.style.display = 'flex';
                        }

                        const qBtn = document.getElementById('quoteBtn');
                        qBtn.innerHTML = `<i class="fab fa-whatsapp"></i> Quotation Sent`;
                        qBtn.disabled = true;
                    }
                }
            });
        };
    </script>

    <script>
        let searchIndex = [];
        function buildSearchIndex() {
            for (const [topKey, topVal] of Object.entries(servicesData)) {
                topVal.categories.forEach(cat => {
                    cat.subcategories.forEach(sub => {
                        sub.items.forEach(item => {
                            searchIndex.push({ itemName: item, code: sub.code || 'UGES-GEN', catName: cat.name });
                        });
                    });
                });
            }
        }
        buildSearchIndex();

        let selectedItems = JSON.parse(localStorage.getItem('uges_selected_services') || '[]');
        let currentOrderId = localStorage.getItem('uges_current_order_id');

        function renderServices() {
            const container = document.getElementById('servicesList');
            if (selectedItems.length === 0) {
                container.innerHTML = `<p style="text-align: center; color: #64748b; padding: 2rem;">No services selected.</p>`;
                return;
            }
            container.innerHTML = selectedItems.map((item, index) => {
                const info = searchIndex.find(s => s.itemName === item) || { code: 'UGES-GEN', catName: 'Service' };
                return `
                    <div class="service-summary-item">
                        <div class="service-item-info">
                            <h4><span class="service-code-badge">${info.code}</span> ${item}</h4>
                            <p>${info.catName}</p>
                        </div>
                        <button style="background:none; border:none; color: #fecdd3; cursor:pointer;" onclick="removeService(${index})"><i class="fas fa-trash-alt"></i></button>
                    </div>
                `;
            }).join('');
        }

        function removeService(index) {
            selectedItems.splice(index, 1);
            localStorage.setItem('uges_selected_services', JSON.stringify(selectedItems));
            renderServices();
            checkValidity();
        }

        function addAnotherService() { window.location.href = 'home.html'; }

        function checkValidity() {
            const isChecked = document.getElementById('analyzeCheck').checked;
            const hasServices = selectedItems.length > 0;
            const qBtn = document.getElementById('quoteBtn');

            if (currentOrderId) {
                qBtn.disabled = true;
                qBtn.innerHTML = `<i class="fab fa-whatsapp"></i> Quotation Sent (Waiting...)`;
            } else {
                qBtn.disabled = !(isChecked && hasServices);
            }
        }

        document.getElementById('analyzeCheck').addEventListener('change', checkValidity);

        async function sendForQuotation() {
            const btn = document.getElementById('quoteBtn');
            btn.disabled = true;
            btn.innerText = "Processing...";

            const orderData = {
                customer_name: localStorage.getItem('uges_customer_name') || 'Guest',
                customer_email: localStorage.getItem('uges_customer_email') || 'Guest',
                phone: localStorage.getItem('uges_customer_phone') || '',
                whatsapp: localStorage.getItem('uges_customer_whatsapp') || '',
                services: selectedItems,
                service_codes: selectedItems.map(item => {
                    const info = searchIndex.find(s => s.itemName === item);
                    return info ? info.code : "UGES-GEN";
                }),
                status: 'quotation_pending',
                quotation_status: 'pending',
                timestamp: new Date().toISOString()
            };

            try {
                const orderId = await window.saveOrderToFirestore(orderData);
                currentOrderId = orderId;
                localStorage.setItem('uges_current_order_id', orderId);
                window.setupOrderListener(orderId);

                const phone = "919346686110";
                let summary = "*UGES QUOTATION REQUEST*\nID: " + orderId + "\nServices:\n" + selectedItems.join('\n');
                summary += "\n\n*ADMIN LINK:*\n" + window.location.origin + "/admin-quotation.html?orderId=" + orderId;
                
                window.open(`https://wa.me/${phone}?text=${encodeURIComponent(summary)}`, '_blank');
                checkValidity();
            } catch (err) {
                console.error(err);
                btn.disabled = false;
                btn.innerText = "Send for Quotation";
            }
        }

        window.triggerQuotationComplete = async () => {
            const btn = document.getElementById('completeBtn');
            btn.disabled = true;
            btn.innerText = "Dispatching...";

            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(async (pos) => {
                    await window.updateReadyOrder(currentOrderId, {
                        customer_lat: pos.coords.latitude,
                        customer_lng: pos.coords.longitude,
                        status: 'pending'
                    });
                    localStorage.removeItem('uges_current_order_id');
                    localStorage.removeItem('uges_selected_services');
                    window.location.href = `customer-track.html?orderId=${currentOrderId}`;
                }, () => alert("Location permission required"));
            }
        };

        renderServices();
        if (currentOrderId && window.setupOrderListener) window.setupOrderListener(currentOrderId);
        checkValidity();

        // Check for new service from URL (arriving from home.html)
        const urlParams = new URLSearchParams(window.location.search);
        const newService = urlParams.get('service');
        if (newService && !selectedItems.includes(newService)) {
            selectedItems.push(newService);
            localStorage.setItem('uges_selected_services', JSON.stringify(selectedItems));
            // Remove from URL to avoid duplicates on refresh
            window.history.replaceState({}, document.title, window.location.pathname);
            renderServices();
            checkValidity();
        }
    </script>
</body>
</html>

```

## Business Partner Dashboard (business-partner-dashboard.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UGES | Business Partner Dashboard</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --primary: #FF2E63;
            --blue: #3498db;
            --dark: #0f172a;
            --white: #ffffff;
            --bg-light: #f8fafc;
            --border: rgba(0, 0, 0, 0.06);
            --text-main: #1e293b;
            --text-dim: #64748b;
        }

        /* --- DARK MODE --- */
        [data-theme="dark"] {
            --bg-light: #0f172a;
            --white: #1e293b;
            --text-main: #f1f5f9;
            --text-dim: #94a3b8;
            --border: rgba(255, 255, 255, 0.1);
        }

        [data-theme="dark"] .navbar, 
        [data-theme="dark"] .item-card, 
        [data-theme="dark"] .modal,
        [data-theme="dark"] .dropdown-menu {
            background: #1e293b !important;
            color: #f1f5f9;
        }

        [data-theme="dark"] .dropdown-item {
            color: #f1f5f9;
        }

        [data-theme="dark"] .dropdown-item:hover {
            background: rgba(255,255,255,0.05);
        }

        [data-theme="dark"] input, 
        [data-theme="dark"] textarea,
        [data-theme="dark"] select {
            background: #0f172a;
            color: #fff;
            border-color: var(--border);
        }
        
        [data-theme="dark"] .history-table th {
            background: #1e293b;
            color: #f1f5f9;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Outfit', sans-serif;
        }

        body {
            background-color: var(--bg-light);
            color: var(--text-main);
            min-height: 100vh;
        }

        /* --- NAVBAR --- */
        .navbar {
            background: #fff;
            padding: 15px 5%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
            position: sticky;
            top: 0;
            z-index: 1000;
        }

        .nav-left {
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .nav-logo {
            width: 40px;
            height: 40px;
        }

        .nav-title {
            font-size: 1.5rem;
            font-weight: 800;
            color: var(--dark);
            text-transform: uppercase;
            letter-spacing: 2px;
        }

        .nav-right {
            position: relative;
        }

        .profile-trigger {
            display: flex;
            align-items: center;
            gap: 10px;
            cursor: pointer;
            padding: 8px 15px;
            border-radius: 30px;
            transition: background 0.3s;
        }

        .profile-trigger:hover {
            background: #f1f5f9;
        }

        .profile-img {
            width: 35px;
            height: 35px;
            border-radius: 50%;
            object-fit: cover;
            border: 2px solid var(--primary);
        }

        .dropdown-menu {
            position: absolute;
            top: 120%;
            right: 0;
            background: #fff;
            width: 200px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            display: none;
            overflow: hidden;
            border: 1px solid var(--border);
        }

        .dropdown-menu.active {
            display: block;
            animation: slideDown 0.3s ease;
        }

        @keyframes slideDown {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .dropdown-item {
            padding: 12px 20px;
            display: flex;
            align-items: center;
            gap: 12px;
            color: var(--text-main);
            text-decoration: none;
            transition: background 0.3s;
        }

        .dropdown-item:hover {
            background: #f8fafc;
            color: var(--primary);
        }

        /* --- DASHBOARD CONTENT --- */
        .container {
            padding: 40px 5%;
            max-width: 1400px;
            margin: 0 auto;
        }

        .header-section {
            margin-bottom: 40px;
        }

        .org-name {
            font-size: 2.5rem;
            font-weight: 800;
            color: var(--dark);
            margin-bottom: 5px;
        }

        .industry-tag {
            font-size: 1.1rem;
            color: var(--primary);
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        .action-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 30px;
        }

        .btn-add {
            background: var(--primary);
            color: #fff;
            border: none;
            padding: 12px 25px;
            border-radius: 12px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 5px 15px rgba(255, 46, 99, 0.2);
            transition: all 0.3s;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .btn-add:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(255, 46, 99, 0.3);
        }

        /* --- ITEMS GRID --- */
        .items-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
            gap: 25px;
        }

        .item-card {
            background: #fff;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 4px 15px rgba(0,0,0,0.04);
            transition: transform 0.3s;
            position: relative;
        }

        .item-card:hover {
            transform: translateY(-8px);
        }

        .item-img {
            width: 100%;
            height: 180px;
            object-fit: cover;
        }

        .item-content {
            padding: 15px;
        }

        .item-title {
            font-size: 1.1rem;
            font-weight: 700;
            margin-bottom: 5px;
        }

        .item-desc {
            font-size: 0.9rem;
            color: var(--text-dim);
            line-height: 1.4;
            margin-bottom: 12px;
            height: 2.8rem;
            overflow: hidden;
        }

        .item-price {
            font-size: 1rem;
            font-weight: 800;
            color: var(--primary);
        }

        /* --- MODAL --- */
        .modal-overlay {
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.6);
            backdrop-filter: blur(8px);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 2000;
        }

        .modal {
            background: #fff;
            width: 100%;
            max-width: 500px;
            border-radius: 20px;
            padding: 30px;
            animation: zoomIn 0.3s ease;
        }

        @keyframes zoomIn {
            from { transform: scale(0.9); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }

        .input-group {
            margin-bottom: 20px;
        }

        .input-group label {
            display: block;
            font-size: 0.9rem;
            font-weight: 600;
            margin-bottom: 8px;
            color: var(--text-main);
        }

        .input-group input, .input-group textarea {
            width: 100%;
            padding: 12px;
            border: 1px solid var(--border);
            border-radius: 10px;
            font-size: 1rem;
        }

        .price-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
        }

        .modal-footer {
            margin-top: 30px;
            display: flex;
            gap: 15px;
        }

        .btn-submit {
            flex: 1;
            background: var(--primary);
            color: #fff;
            border: none;
            padding: 12px;
            border-radius: 10px;
            font-weight: 600;
            cursor: pointer;
        }

        .btn-cancel {
            flex: 1;
            background: #f1f5f9;
            color: var(--text-main);
            border: none;
            padding: 12px;
            border-radius: 10px;
            font-weight: 600;
            cursor: pointer;
        }

        /* Placeholder image */
        .img-placeholder {
            width: 100%;
            height: 150px;
            background: #f1f5f9;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 2px dashed var(--border);
            cursor: pointer;
            overflow: hidden;
            margin-bottom: 15px;
        }

        .img-placeholder img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: none;
        }

        /* History Modal */
        #historyModal .modal {
            max-width: 800px;
        }

        .history-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
        }

        .history-table th, .history-table td {
            text-align: left;
            padding: 12px;
            border-bottom: 1px solid var(--border);
        }

        .history-table th {
            font-weight: 700;
            background: #f8fafc;
        }
    </style>
</head>
<body>
    <nav class="navbar">
        <div class="nav-left">
            <img src="assets/logo.png" alt="Logo" class="nav-logo">
            <span class="nav-title">UGES</span>
        </div>
        <div class="nav-right">
            <div class="profile-trigger" id="profileTrigger">
                <img src="https://via.placeholder.com/35" class="profile-img" id="navProfilePhoto" alt="Profile">
                <i class="fas fa-chevron-down"></i>
            </div>
            <div class="dropdown-menu" id="navDropdown">
                <a href="#" class="dropdown-item" id="historyLink" data-lang="nav_history"><i class="fas fa-history"></i> History</a>
                <a href="#" class="dropdown-item" id="settingsLink" data-lang="nav_settings"><i class="fas fa-cog"></i> Settings</a>
                <a href="#" class="dropdown-item" id="profileLink" data-lang="nav_profile"><i class="fas fa-user"></i> Profile</a>
                <a href="#" class="dropdown-item" id="logoutBtn" style="color: var(--primary);" data-lang="nav_logout"><i class="fas fa-sign-out-alt"></i> Logout</a>
            </div>
        </div>
    </nav>

    <div class="container">
        <header class="header-section">
            <h1 class="org-name" id="displayOrgName">Partner Name</h1>
            <p class="industry-tag" id="displayIndustry">Business Partner</p>
        </header>

        <div class="action-bar">
            <h2>Partner Assets</h2>
            <button class="btn-add" id="addItemBtn">
                <i class="fas fa-plus"></i> Add Partner Listing
            </button>
        </div>

        <div class="items-grid" id="itemsGrid">
            <!-- Items populated here via JS -->
            <div style="grid-column: 1/-1; text-align: center; color: var(--text-dim); padding-top: 50px;">
                <i class="fas fa-handshake" style="font-size: 4rem; opacity: 0.2; display: block; margin-bottom: 20px;"></i>
                <p>No listings added yet. Click the button above to start.</p>
            </div>
        </div>
    </div>

    <!-- ADD ITEM MODAL -->
    <div class="modal-overlay" id="addItemModal">
        <div class="modal">
            <h3>Add New Listing</h3>
            <p style="color: var(--text-dim); font-size: 0.85rem; margin-bottom: 20px;">Fill in the details for your business partnership offering.</p>
            
            <form id="itemForm">
                <input type="file" id="itemPhotoInput" accept="image/*" style="display: none;">
                <div class="img-placeholder" id="photoPlaceholder">
                    <i class="fas fa-camera"></i>
                    <span>Click to upload photo</span>
                    <img id="itemPhotoPreview" src="">
                </div>

                <div class="input-group">
                    <label>Listing Title *</label>
                    <input type="text" id="itemTitle" placeholder="Enter listing name" required>
                </div>

                <div class="input-group">
                    <label>Description *</label>
                    <textarea id="itemDesc" rows="3" placeholder="Describe the partnership benefits..." required></textarea>
                </div>

                <div class="input-group">
                    <label>Value Range *</label>
                    <div class="price-row">
                        <input type="number" id="minPrice" placeholder="Min Value" required>
                        <input type="number" id="maxPrice" placeholder="Max Value" required>
                    </div>
                </div>

                <div class="modal-footer">
                    <button type="button" class="btn-cancel" id="cancelBtn">Cancel</button>
                    <button type="submit" class="btn-submit">Add Listing</button>
                </div>
            </form>
        </div>
    </div>

    <!-- PROFILE MODAL -->
    <div class="modal-overlay" id="profileModal">
        <div class="modal">
            <h3 style="margin-bottom: 20px;">Partner Profile</h3>
            <div style="text-align: center; margin-bottom: 20px;">
                <img id="pPhoto" src="" style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover; border: 4px solid var(--primary);">
            </div>
            <div id="profileDetails" style="line-height: 1.8;">
                <!-- Filled via JS -->
            </div>
            <button class="btn-submit" style="margin-top: 20px; width: 100%;" onclick="document.getElementById('profileModal').style.display='none'">Close</button>
        </div>
    </div>

    <!-- HISTORY MODAL -->
    <div class="modal-overlay" id="historyModal">
        <div class="modal" style="max-height: 80vh; overflow-y: auto;">
            <h3 style="margin-bottom: 10px;">Interaction History</h3>
            <p style="color: var(--text-dim); font-size: 0.9rem;">Review recent interactions with clients/partners.</p>
            <table class="history-table">
                <thead>
                    <tr>
                        <th>Listing ID</th>
                        <th>Listing Name</th>
                        <th>Client/Partner</th>
                        <th>Date</th>
                        <th>Payment Status</th>
                    </tr>
                </thead>
                <tbody id="historyBody">
                    <tr><td colspan="5" style="text-align: center;">No history found.</td></tr>
                </tbody>
            </table>
            <button class="btn-submit" style="margin-top: 20px; width: 100%;" onclick="document.getElementById('historyModal').style.display='none'">Close</button>
        </div>
    </div>

    <!-- SETTINGS MODAL -->
    <div class="modal-overlay" id="settingsModal">
        <div class="modal">
            <h3 style="margin-bottom: 20px;" data-lang="settings_title">Account Settings</h3>
            
            <div class="input-group">
                <label data-lang="setting_lang">Choose Language</label>
                <select id="langSelect" style="width: 100%; padding: 12px; border-radius: 10px; border: 1px solid var(--border);">
                    <option value="en">English</option>
                    <option value="te">తెలుగు (Telugu)</option>
                    <option value="hi">हिन्दी (Hindi)</option>
                </select>
            </div>

            <div class="input-group">
                <label data-lang="setting_theme">Personalize Theme</label>
                <select id="themeSelect" style="width: 100%; padding: 12px; border-radius: 10px; border: 1px solid var(--border);">
                    <option value="light" data-lang="theme_white">White</option>
                    <option value="dark" data-lang="theme_dark">Dark</option>
                    <option value="default" data-lang="theme_default">Default</option>
                </select>
            </div>

            <div class="input-group">
                <label>Security</label>
                <button class="btn-cancel" style="width: 100%; text-align: left; display: flex; align-items: center; justify-content: space-between;" onclick="window.location.href='supplier-forgot-password.html'">
                    <span>Reset Password</span>
                    <i class="fas fa-key"></i>
                </button>
            </div>
            
            <button class="btn-submit" style="margin-top: 20px; width: 100%;" onclick="document.getElementById('settingsModal').style.display='none'">Save & Close</button>
        </div>
    </div>

    <div id="notificationArea" class="notification-container"></div>

    <script type="module" src="js/script.js"></script>
    <script src="js/i18n.js"></script>
    <script>
        // Localization & Theme initialization
        document.addEventListener('DOMContentLoaded', () => {
            if (window.applyGlobalLang) {
                window.applyGlobalLang();
                
                // Set initial values in selects
                document.getElementById('langSelect').value = localStorage.getItem('uges_lang') || 'en';
                document.getElementById('themeSelect').value = localStorage.getItem('uges_theme') || 'light';
            }
        });

        document.getElementById('langSelect').addEventListener('change', (e) => {
            localStorage.setItem('uges_lang', e.target.value);
            if (window.applyGlobalLang) window.applyGlobalLang();
        });

        document.getElementById('themeSelect').addEventListener('change', (e) => {
            localStorage.setItem('uges_theme', e.target.value);
            if (window.applyGlobalLang) window.applyGlobalLang();
        });

        // UI Controls
        document.getElementById('profileTrigger').addEventListener('click', () => {
            document.getElementById('navDropdown').classList.toggle('active');
        });

        document.getElementById('addItemBtn').addEventListener('click', () => {
            document.getElementById('addItemModal').style.display = 'flex';
        });

        document.getElementById('cancelBtn').addEventListener('click', () => {
            document.getElementById('addItemModal').style.display = 'none';
        });

        document.getElementById('photoPlaceholder').addEventListener('click', () => {
            document.getElementById('itemPhotoInput').click();
        });

        document.getElementById('itemPhotoInput').addEventListener('change', function(e) {
            const file = e.target.files[0];
            if(file) {
                const reader = new FileReader();
                reader.onload = (ev) => {
                    const img = document.getElementById('itemPhotoPreview');
                    img.src = ev.target.result;
                    img.style.display = 'block';
                    document.getElementById('photoPlaceholder').querySelector('i').style.display = 'none';
                    document.getElementById('photoPlaceholder').querySelector('span').style.display = 'none';
                };
                reader.readAsDataURL(file);
            }
        });

        // Close on outside click
        window.onclick = function(e) {
            if (e.target.classList.contains('modal-overlay')) {
                e.target.style.display = 'none';
            }
            if (!e.target.closest('.nav-right')) {
                document.getElementById('navDropdown').classList.remove('active');
            }
        };
    </script>
</body>
</html>

```

## Customer Dashboard (customer-dashboard.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Customer Dashboard | UGES</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --blue: #1e293b;
            --pink: #FF2E63;
            --green: #22c55e;
            --border: #e2e8f0;
            --bg: #f8fafc;
            --text: #1e293b;
            --card-bg: #ffffff;
            --shadow: rgba(0,0,0,0.05);
        }

        [data-theme="dark"] {
            --blue: #ffffff;
            --pink: #FF2E63;
            --green: #22c55e;
            --border: #334155;
            --bg: #0f172a;
            --text: #f1f5f9;
            --card-bg: #1e293b;
            --shadow: rgba(0,0,0,0.4);
        }

        body, html {
            height: 100%; margin: 0; font-family: 'Outfit', sans-serif;
            background: var(--bg); color: var(--text); transition: all 0.3s ease;
        }

        /* Navbar Styles */
        .navbar {
            background: var(--card-bg); border-bottom: 1px solid var(--border);
            padding: 1rem 2rem; display: flex; align-items: center; justify-content: space-between;
            position: sticky; top: 0; z-index: 1000; box-shadow: 0 4px 10px var(--shadow);
        }
        .nav-left { display: flex; align-items: center; gap: 12px; cursor: pointer; }
        .nav-logo { height: 40px; }
        .nav-title { font-size: 1.5rem; font-weight: 800; color: var(--pink); letter-spacing: 1px; }

        .nav-right { display: flex; gap: 15px; }
        .nav-btn {
            background: none; border: none; color: var(--text); font-weight: 600; padding: 10px 15px;
            cursor: pointer; border-radius: 8px; transition: 0.3s; display: flex; align-items: center; gap: 8px;
        }
        .nav-btn:hover { background: rgba(255, 46, 99, 0.1); color: var(--pink); }
        .nav-btn.active { background: rgba(255, 46, 99, 0.1); color: var(--pink); }

        /* Content Sections */
        .container { max-width: 1200px; margin: 2rem auto; padding: 0 1rem; min-height: 80vh; }
        .dashboard-section { display: none; animation: fadeIn 0.4s ease; }
        .dashboard-section.active { display: block; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

        .card { background: var(--card-bg); border-radius: 20px; padding: 2.5rem; border: 1px solid var(--border); box-shadow: 0 10px 40px var(--shadow); margin-bottom: 2rem; }

        /* Profile Section */
        .profile-hdr { display: flex; align-items: center; gap: 25px; margin-bottom: 2.5rem; border-bottom: 1px solid var(--border); padding-bottom: 2rem; }
        .profile-avatar { width: 100px; height: 100px; background: var(--pink); color: #fff; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 3rem; font-weight: 700; }
        .profile-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px; }
        .info-group { margin-bottom: 15px; }
        .info-label { font-size: 0.85rem; color: #64748b; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
        .info-value { font-size: 1.1rem; font-weight: 700; color: var(--text); }

        /* History Section */
        .history-controls { margin-bottom: 2rem; display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; }
        .date-input { padding: 10px 15px; border-radius: 8px; border: 1px solid var(--border); background: var(--card-bg); color: var(--text); font-family: inherit; font-weight: 600; outline: none; transition: 0.3s; }
        .date-input:focus { border-color: var(--pink); }
        
        .table-responsive { overflow-x: auto; border-radius: 12px; }
        .history-table { width: 100%; border-collapse: collapse; text-align: left; }
        .history-table th { padding: 1.2rem; background: rgba(0,0,0,0.02); color: #64748b; font-size: 0.85rem; border-bottom: 1px solid var(--border); }
        .history-table td { padding: 1.2rem; border-bottom: 1px solid var(--border); font-size: 0.95rem; }
        
        .badge { padding: 6px 12px; border-radius: 6px; font-size: 0.75rem; font-weight: 800; text-transform: uppercase; }
        .badge-completed { background: rgba(34, 197, 94, 0.1); color: var(--green); }
        .badge-pending { background: rgba(255, 179, 71, 0.1); color: #f59e0b; }
        .badge-archived { background: rgba(34, 197, 94, 0.1); color: var(--green); }
        .badge-cancelled { background: rgba(239, 68, 68, 0.1); color: #ef4444; }

        .method-tag { display: flex; align-items: center; gap: 6px; font-weight: 600; color: #64748b; }
        .method-tag i { color: var(--pink); font-size: 0.8rem; }

        /* Mobile Adjustments */
        .menu-toggle { display: none; font-size: 1.5rem; cursor: pointer; }
        @media (max-width: 768px) {
            .nav-right { display: none; }
            .menu-toggle { display: block; }
            .profile-hdr { flex-direction: column; text-align: center; }
        }

        .mobile-menu {
            display: none; position: fixed; top: 75px; right: 1rem; background: var(--card-bg);
            border: 1px solid var(--border); border-radius: 15px; padding: 1rem;
            flex-direction: column; gap: 10px; z-index: 999; box-shadow: 0 10px 40px var(--shadow);
        }
        .mobile-menu.active { display: flex; }

        /* Empty State */
        .empty-history { text-align: center; padding: 4rem 2rem; color: #94a3b8; }
        .empty-history i { font-size: 4rem; display: block; margin-bottom: 1rem; opacity: 0.3; }

        /* Animations */
        @keyframes slideIn { from { transform: translateX(-20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        .staggered-entry { animation: slideIn 0.5s ease backwards; }

        /* Abstract Glow Effects */
        .glow-orb { position: fixed; top: -150px; right: -150px; width: 500px; height: 500px; background: rgba(255, 46, 99, 0.08); filter: blur(120px); pointer-events: none; z-index: -1; }
        .glow-orb-2 { position: fixed; bottom: -150px; left: -150px; width: 500px; height: 500px; background: rgba(30, 41, 59, 0.05); filter: blur(120px); pointer-events: none; z-index: -1; }
    </style>
</head>
<body data-theme="light">
    <div class="glow-orb"></div>
    <div class="glow-orb-2"></div>

    <nav class="navbar">
        <div class="nav-left" onclick="window.location.href='home.html'">
            <img src="assets/logo.png" alt="UGES" class="nav-logo">
            <span class="nav-title">UGES</span>
        </div>
        <div class="nav-right">
            <button class="nav-btn" onclick="window.location.href='home.html'"><i class="fas fa-home"></i> Home</button>
            <button class="nav-btn" onclick="window.location.href='home.html#services'"><i class="fas fa-th-large"></i> Services</button>
            <button class="nav-btn" id="btn-history" onclick="showSection('history')"><i class="fas fa-history"></i> History</button>
            <button class="nav-btn" id="btn-profile" onclick="showSection('profile')"><i class="fas fa-user-circle"></i> Profile</button>
            <button class="nav-btn" style="color: #ef4444;" onclick="handleLogout()"><i class="fas fa-power-off"></i> Logout</button>
        </div>
        <div class="menu-toggle" onclick="toggleMobileMenu()"><i class="fas fa-bars"></i></div>
    </nav>

    <div class="mobile-menu" id="mobileMenu">
        <button class="nav-btn" onclick="window.location.href='home.html'"><i class="fas fa-home"></i> Home</button>
        <button class="nav-btn" onclick="window.location.href='home.html#services'"><i class="fas fa-th-large"></i> Services</button>
        <button class="nav-btn" onclick="showSection('history')"><i class="fas fa-history"></i> History</button>
        <button class="nav-btn" onclick="showSection('profile')"><i class="fas fa-user-circle"></i> Profile</button>
        <button class="nav-btn" style="color: #ef4444;" onclick="handleLogout()"><i class="fas fa-power-off"></i> Logout</button>
    </div>

    <div class="container">
        <!-- Profile Section -->
        <section id="profile-section" class="dashboard-section active">
            <div class="card">
                <div class="profile-hdr">
                    <div class="profile-avatar" id="avatarIcon">U</div>
                    <div>
                        <h1 id="pName" style="margin: 0; font-size: 2.2rem;">Guest User</h1>
                        <p style="color: var(--pink); font-weight: 700; margin: 5px 0;">UGES Valued Customer</p>
                    </div>
                </div>

                <div class="profile-grid">
                    <div class="info-group">
                        <div class="info-label">Full Name</div>
                        <div class="info-value" id="dispName">-</div>
                    </div>
                    <div class="info-group">
                        <div class="info-label">Email Address</div>
                        <div class="info-value" id="dispEmail">-</div>
                    </div>
                    <div class="info-group">
                        <div class="info-label">Phone Number</div>
                        <div class="info-value" id="dispPhone">-</div>
                    </div>
                    <div class="info-group">
                        <div class="info-label">WhatsApp</div>
                        <div class="info-value" id="dispWhatsapp">-</div>
                    </div>
                    <div class="info-group">
                        <div class="info-label">Member Since</div>
                        <div class="info-value" id="dispDate">-</div>
                    </div>
                </div>
            </div>
        </section>

        <!-- History Section -->
        <section id="history-section" class="dashboard-section">
            <div class="card">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 15px;">
                    <h2 style="margin: 0;"><i class="fas fa-clipboard-list" style="color: var(--pink);"></i> Booking History</h2>
                    <div class="history-controls">
                        <span style="font-weight: 600; font-size: 0.9rem;">Filter by Date:</span>
                        <input type="date" id="historyDateFilter" class="date-input" onchange="filterHistory()">
                    </div>
                </div>

                <div class="table-responsive">
                    <table class="history-table" id="historyTable">
                        <thead>
                            <tr>
                                <th>ORDER ID</th>
                                <th>SERVICES</th>
                                <th>DATE</th>
                                <th>PAYMENT</th>
                                <th>AMOUNT</th>
                                <th>STATUS</th>
                            </tr>
                        </thead>
                        <tbody id="historyTableBody">
                            <!-- Injected by JS -->
                        </tbody>
                    </table>
                </div>

                <div id="noData" class="empty-history" style="display: none;">
                    <i class="fas fa-folder-open"></i>
                    <h3>No Bookings Found</h3>
                    <p>You haven't booked any services yet. Start your first journey with UGES today!</p>
                    <button class="nav-btn" style="background: var(--pink); color: #fff; margin: 1rem auto; padding: 12px 30px;" onclick="window.location.href='home.html'">Book Now</button>
                </div>
            </div>
        </section>
    </div>

    <script src="js/i18n.js"></script>
    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
        import { getFirestore, doc, getDoc, collection, query, where, getDocs, orderBy, onSnapshot, updateDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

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

        const customerEmail = localStorage.getItem('uges_customer_email');
        let allOrders = [];

        if (!customerEmail) {
            window.location.href = 'main-login.html';
        }

        // Section Toggling
        window.showSection = (sectionId) => {
            document.querySelectorAll('.dashboard-section').forEach(s => s.classList.remove('active'));
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            
            document.getElementById(sectionId + '-section').classList.add('active');
            const btn = document.getElementById('btn-' + sectionId);
            if(btn) btn.classList.add('active');

            if(window.innerWidth < 768) {
                document.getElementById('mobileMenu').classList.remove('active');
            }
            
            // Update URL hash without reload
            history.replaceState(null, null, '#' + sectionId);
        };

        window.toggleMobileMenu = () => {
            document.getElementById('mobileMenu').classList.toggle('active');
        };

        async function init() {
            // Check hash
            const hash = window.location.hash.replace('#', '');
            if (hash === 'history' || hash === 'profile') {
                showSection(hash);
            }

            await fetchProfile();
            await fetchHistory();
            
            // Theme setup
            const mode = localStorage.getItem('uges_theme') || 'white';
            setTheme(mode);
        }

        async function fetchProfile() {
            try {
                const snap = await getDoc(doc(db, "customers", customerEmail));
                if (snap.exists()) {
                    const data = snap.data();
                    document.getElementById('pName').innerText = data.name;
                    document.getElementById('dispName').innerText = data.name;
                    document.getElementById('dispEmail').innerText = data.email;
                    document.getElementById('dispPhone').innerText = data.phone || 'Not provided';
                    document.getElementById('dispWhatsapp').innerText = data.whatsapp || 'Not provided';
                    
                    const date = data.createdAt ? new Date(data.createdAt).toLocaleDateString() : 'N/A';
                    document.getElementById('dispDate').innerText = date;
                    
                    document.getElementById('avatarIcon').innerText = data.name.charAt(0).toUpperCase();
                }
            } catch (err) {
                console.error("Profile Fetch Error:", err);
            }
        }

        async function fetchHistory() {
            try {
                const q = query(
                    collection(db, "orders"), 
                    where("customer_email", "==", customerEmail)
                );
                
                // Use a real-time listener for the dashboard
                onSnapshot(q, (snap) => {
                    allOrders = [];
                    snap.forEach(doc => {
                        allOrders.push({ id: doc.id, ...doc.data() });
                    });

                    // Sort by timestamp local side if firestore index not ready
                    allOrders.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

                    renderHistory(allOrders);
                });
            } catch (err) {
                console.error("History Fetch Error:", err);
            }
        }

        function renderHistory(data) {
            const body = document.getElementById('historyTableBody');
            const noData = document.getElementById('noData');
            const table = document.getElementById('historyTable');

            if (data.length === 0) {
                body.innerHTML = '';
                noData.style.display = 'block';
                table.style.display = 'none';
                return;
            }

            noData.style.display = 'none';
            table.style.display = 'table';
            body.innerHTML = '';

            data.forEach((order, index) => {
                const row = document.createElement('tr');
                row.className = 'staggered-entry';
                row.style.animationDelay = (index * 0.1) + 's';
                
                const date = new Date(order.timestamp).toLocaleDateString();
                let status = order.payment_completed ? 'Completed' : (order.status === 'archived' ? 'Completed' : order.status);
                let statusClass = order.payment_completed ? 'badge-completed' : `badge-${order.status}`;
                
                const displayAmount = order.negotiated_amount || order.calculated_charge || order.price || '0';
                
                let statusHTML = `<span class="badge ${statusClass}">${status.toUpperCase()}</span>`;
                
                // Show completion button if quotation is ready
                if(order.status === 'quotation_pending' && order.quotation_status === 'completed') {
                    statusHTML = `<button onclick="triggerQuotationComplete('${order.id}')" style="background:var(--pink); color:#fff; border:none; padding:8px 12px; border-radius:8px; font-weight:700; cursor:pointer; font-size:0.8rem; box-shadow:0 4px 10px rgba(255,46,99,0.2);">
                        <i class="fas fa-check-circle"></i> QUOTATION COMPLETED (₹${order.negotiated_amount})
                    </button>`;
                }

                row.innerHTML = `
                    <td><code>#${order.id.substring(0, 8)}</code></td>
                    <td style="font-weight: 500;">${(order.services || []).join(', ')}</td>
                    <td style="color: #64748b;">${date}</td>
                    <td>
                        <div class="method-tag">
                            <i class="fas fa-${getMethodIcon(order.payment_method)}"></i>
                            ${(order.payment_method || 'PENDING').toUpperCase()}
                        </div>
                    </td>
                    <td style="font-weight: 800;">₹${displayAmount}</td>
                    <td>${statusHTML}</td>
                `;
                body.appendChild(row);
            });
        }

        window.triggerQuotationComplete = async (orderId) => {
            if (confirm("Do you want to proceed with this quotation and dispatch engineers?")) {
                if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(async (pos) => {
                        try {
                            const orderRef = doc(db, "orders", orderId);
                            await updateDoc(orderRef, {
                                customer_lat: pos.coords.latitude,
                                customer_lng: pos.coords.longitude,
                                status: 'pending'
                                // total_amount: amount - but it's already in negotiated_amount
                            });
                            alert("Engineers are being notified!");
                            window.location.href = `customer-track.html?orderId=${orderId}`;
                        } catch (err) {
                            console.error("Update Error:", err);
                        }
                    }, () => alert("Location permission required to dispatch engineers nearby."));
                } else {
                    alert("Geolocation is not supported by this browser.");
                }
            }
        };

        function getMethodIcon(method) {
            switch(method) {
                case 'cash': return 'money-bill-wave';
                case 'gpay': return 'google-pay';
                default: return 'credit-card';
            }
        }

        window.filterHistory = () => {
            const selectedDate = document.getElementById('historyDateFilter').value;
            if (!selectedDate) {
                renderHistory(allOrders);
                return;
            }

            const filtered = allOrders.filter(order => {
                const orderDate = new Date(order.timestamp).toISOString().split('T')[0];
                return orderDate === selectedDate;
            });

            renderHistory(filtered);
        };

        window.handleLogout = () => {
            localStorage.clear();
            sessionStorage.clear();
            window.location.href = 'main-login.html';
        };

        window.setTheme = (mode) => {
            let actualTheme = mode;
            if(mode === 'default') {
                actualTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            }
            document.body.setAttribute('data-theme', actualTheme);
            localStorage.setItem('uges_theme', mode);
        };

        init();
    </script>
</body>
</html>

```

## Customer Track (customer-track.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Track Your Expert | UGES</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    
    <!-- Step 3: Leaflet implementation -->
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>

    <style>
        :root {
            --blue: #1e293b;
            --pink: #FF2E63;
            --active-green: #22c55e;
            --border: #e2e8f0;
        }

        body { font-family: 'Outfit', sans-serif; margin: 0; background: #fff; overflow-x: hidden; }

        #map {
            width: 100%;
            height: 65vh;
            border-bottom: 3px solid var(--border);
            z-index: 1;
        }

        .tracking-info {
            padding: 2.5rem;
            text-align: center;
        }

        .expert-card {
            background: #f8fafc;
            border-radius: 24px;
            padding: 20px;
            display: flex;
            align-items: center;
            gap: 15px;
            text-align: left;
            margin-bottom: 2rem;
            border: 2px solid var(--border);
        }

        .expert-photo {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            object-fit: cover;
            border: 3px solid #fff;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }

        .expert-name {
            font-size: 1.3rem;
            font-weight: 700;
            color: var(--blue);
        }

        .expert-sub {
            color: var(--active-green);
            font-weight: 600;
            font-size: 0.9rem;
        }

        .status-pill {
            display: inline-block;
            background: rgba(34, 197, 94, 0.1);
            color: var(--active-green);
            padding: 6px 20px;
            border-radius: 30px;
            font-weight: 700;
            margin-bottom: 1.5rem;
        }

        .btn-call {
            background: var(--blue);
            color: #fff;
            padding: 1.2rem;
            border-radius: 12px;
            text-decoration: none;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            width: 100%;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }

        .distance-display {
            font-size: 1.5rem;
            font-weight: 800;
            color: var(--pink);
            margin-bottom: 5px;
        }

        .eta-text {
            color: #64748b;
            font-size: 0.9rem;
            margin-bottom: 2rem;
        }

        /* Custom Markers */
        .ping-marker {
            width: 20px;
            height: 20px;
            background: var(--pink);
            border-radius: 50%;
            border: 4px solid white;
            box-shadow: 0 0 0 10px rgba(255, 46, 99, 0.2);
            animation: ping 2s infinite;
        }

        @keyframes ping {
            0% { box-shadow: 0 0 0 0 rgba(255, 46, 99, 0.5); }
            70% { box-shadow: 0 0 0 20px rgba(255, 46, 99, 0); }
            100% { box-shadow: 0 0 0 30px rgba(255, 46, 99, 0); }
        }

        /* Arrival Modal */
        #arrivalModal {
            position: fixed;
            top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.8);
            z-index: 9999;
            display: none;
            align-items: center; justify-content: center;
            backdrop-filter: blur(10px);
        }

        .arrival-card {
            background: #fff;
            width: 90%;
            max-width: 400px;
            padding: 2.5rem;
            border-radius: 30px;
            text-align: center;
            position: relative;
            animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        @keyframes popIn {
            from { transform: scale(0.8); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }

        .close-arrival {
            position: absolute;
            top: 20px; right: 20px;
            font-size: 1.5rem;
            color: #94a3b8;
            cursor: pointer;
        }

        .arrival-icon { font-size: 4rem; color: var(--active-green); margin-bottom: 1rem; }
        .arrival-title { font-size: 1.8rem; font-weight: 800; color: var(--blue); margin-bottom: 0.5rem; }
        .arrival-expert { color: #64748b; margin-bottom: 2rem; }

        .arrival-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
        .btn-arrival {
            padding: 1rem; border-radius: 12px; border: none; font-weight: 700;
            cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;
            text-decoration: none; font-size: 0.9rem;
        }
        .btn-arrival.wa { background: #25D366; color: #fff; }
        .btn-arrival.call { background: var(--blue); color: #fff; }

        /* Engineer Profile Detail Card */
        .partner-details {
            background: var(--blue);
            color: #fff;
            padding: 2.5rem;
            border-radius: 40px 40px 0 0;
            margin-top: 2rem;
            box-shadow: 0 -10px 40px rgba(0,0,0,0.1);
        }
        .partner-credential-item {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 1rem;
            font-size: 0.95rem;
            opacity: 0.9;
        }
        .partner-id-preview {
            width: 100%;
            height: 180px;
            background: #fff;
            border-radius: 20px;
            margin-top: 1.5rem;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            cursor: pointer;
            border: 2px dashed rgba(255,255,255,0.2);
        }
        .partner-id-img {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
        }
    </style>
</head>
<body>

    <div id="map"></div>

    <div class="tracking-info">
        <div class="status-pill" id="statusPill">EXPERT ON THE WAY</div>
        
        <div class="expert-card">
            <img src="assets/logo.png" class="expert-photo" id="ePhoto">
            <div>
                <div class="expert-name" id="eName">Assigning Expert...</div>
                <div class="expert-sub" id="eSub"><i class="fas fa-check-circle"></i> UGES Authorized Partner</div>
            </div>
        </div>

        <div class="distance-display" id="distMetric">-- km Away</div>
        <p class="eta-text" id="etaMetric">Connecting to GPS transmitter...</p>

        <div style="display:flex; gap:10px; margin-bottom: 2rem;">
            <a href="#" class="btn-call" id="callBtn" style="flex:1"><i class="fas fa-phone"></i> Call</a>
            <a href="#" class="btn-call" id="waBtn" style="background:#25D366; flex:1"><i class="fab fa-whatsapp"></i> Wh.App</a>
        </div>

        <!-- Detailed Partner Profile -->
        <div class="partner-details">
            <h3 style="margin-top:0">Partner Credentials</h3>
            <div class="partner-credential-item" id="p_phone_val">
                <i class="fas fa-phone-alt"></i> <span>-</span>
            </div>
            <div class="partner-credential-item" id="p_services_val">
                <i class="fas fa-tools"></i> <span>-</span>
            </div>
            <div class="partner-credential-item" id="p_id_val">
                <i class="fas fa-id-card"></i> <span>Verified Partner ID</span>
            </div>
            
            <div class="partner-id-preview" onclick="openIdInNewTab()">
                <img id="p_id_img" src="assets/logo.png" class="partner-id-img">
            </div>
            <p style="font-size:0.75rem; opacity:0.6; margin-top:1rem; text-align:center;">
                Official UGES Authorization Document. Identity and expertise verified by UGES Security.
            </p>
        </div>
    </div>

    <!-- Arrival Modal -->
    <div id="arrivalModal">
        <div class="arrival-card">
            <i class="fas fa-times close-arrival" onclick="closeArrival()"></i>
            <div class="arrival-icon"><i class="fas fa-map-marker-check"></i></div>
            <div class="arrival-title">Expert Arrived!</div>
            <p class="arrival-expert" id="arrivalSub">Your expert is now at your destination.</p>
            
            <div class="arrival-actions">
                <a href="#" id="modalWa" class="btn-arrival wa"><i class="fab fa-whatsapp"></i> WhatsApp</a>
                <a href="#" id="modalCall" class="btn-arrival call"><i class="fas fa-phone-alt"></i> Call Now</a>
            </div>
        </div>
    </div>

    <!-- Firebase System -->
    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
        import { getFirestore, doc, getDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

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

        const urlParams = new URLSearchParams(window.location.search);
        const orderId = urlParams.get('orderId');

        if (!orderId) {
            alert("Order Tracking ID Missing!");
            window.location.href = 'home.html';
        }

        // Initialize Map (Start with world view, wait for data)
        const map = L.map('map').setView([17.3850, 78.4867], 2);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

        let customerMarker = null;
        let engineerMarker = null;
        let engineerProfile = null;

        window.closeArrival = () => {
            window.location.href = 'home.html';
        };

        // Listener for Live Updates (Firestore Version)
        onSnapshot(doc(db, "orders", orderId), async (snapshot) => {
            const data = snapshot.data();
            if (!data) return;

            // Step 1: Fetch Engineer Details from Firestore if not already fetched
            if (data.engineer_id && (!engineerProfile || engineerProfile.id !== data.engineer_id)) {
                console.log("TRACK: Fetching Engineer Profile...", data.engineer_id);
                try {
                    const eSnap = await getDoc(doc(db, "engineers", data.engineer_id));
                    if (eSnap.exists()) {
                        engineerProfile = { id: data.engineer_id, ...eSnap.data() };
                        document.getElementById('eName').innerText = engineerProfile.name;
                        document.getElementById('ePhoto').src = engineerProfile.photo || 'assets/logo.png';
                        document.getElementById('eSub').innerText = `${engineerProfile.domain || 'Expert'} Specialist`;
                        
                        const techPhone = engineerProfile.phone || engineerProfile.idProofNum || "";
                        document.getElementById('callBtn').href = `tel:${techPhone}`;
                        document.getElementById('waBtn').href = `https://wa.me/${techPhone}?text=Hello, I am the customer for order ${orderId}`;
                        document.getElementById('modalCall').href = `tel:${techPhone}`;
                        document.getElementById('modalWa').href = `https://wa.me/${techPhone}?text=Hello, I see you have arrived.`;

                        // Populate Detail Card
                        document.getElementById('p_phone_val').querySelector('span').innerText = techPhone;
                        document.getElementById('p_services_val').querySelector('span').innerText = (engineerProfile.works || []).join(', ') || 'General Engineering';
                        if (engineerProfile.photo) {
                            document.getElementById('p_id_img').src = engineerProfile.photo;
                        }
                    }
                } catch (err) {
                    console.error("TRACK: Failed to load engineer profile", err);
                }
            }

            // Update Status Display
            const statusLabels = {
                'pending': 'WAITING FOR ASSIGNMENT',
                'on_the_way': 'EXPERT ON THE WAY',
                'arrived': 'EXPERT ARRIVED',
                'completed': 'MISSION COMPLETED'
            };
            if (data.status) {
                document.getElementById('statusPill').innerText = statusLabels[data.status] || data.status.toUpperCase();
            }

            // Step 2: Live Location Updates
            if (data.customer_lat && data.customer_lng) {
                if (!customerMarker) {
                    customerMarker = L.marker([data.customer_lat, data.customer_lng]).addTo(map).bindPopup("You are here");
                    map.setView([data.customer_lat, data.customer_lng], 14);
                }
            }

            if (data.status === 'arrived') {
                document.getElementById('arrivalModal').style.display = 'flex';
                document.getElementById('statusPill').innerText = "EXPERT ARRIVED";
            }

            if (data.engineer_lat && data.engineer_lng) {
                const engPos = [data.engineer_lat, data.engineer_lng];
                if (!engineerMarker) {
                    const engIcon = L.divIcon({ className: 'ping-marker', iconSize: [20, 20] });
                    engineerMarker = L.marker(engPos, { icon: engIcon }).addTo(map).bindPopup("Your Engineer");
                } else {
                    engineerMarker.setLatLng(engPos);
                }

                if(data.customer_lat && data.customer_lng) {
                    const dist = calculateDistance(data.customer_lat, data.customer_lng, data.engineer_lat, data.engineer_lng);
                    document.getElementById('distMetric').innerText = `${dist.toFixed(2)} km Away`;
                    document.getElementById('etaMetric').innerText = `Arrival status: ${data.status.toUpperCase()}`;
                }
            }
        });

        // Haversine Implementation
        function calculateDistance(lat1, lon1, lat2, lon2) {
            const R = 6371;
            const dLat = (lat2 - lat1) * Math.PI / 180;
            const dLon = (lon2 - lon1) * Math.PI / 180;
            const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
                      Math.sin(dLon/2) * Math.sin(dLon/2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
            return R * c;
        }

    </script>
</body>
</html>

```

## Engineer Dashboard (engineer-dashboard.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Engineer Dashboard | UGES</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
    <style>
        :root {
            --blue: #1e293b;
            --pink: #FF2E63;
            --active-green: #22c55e;
            --border: #e2e8f0;
            --bg: #f8fafc;
            --text: #1e293b;
            --card-bg: #ffffff;
            --shadow: rgba(0,0,0,0.05);
        }

        [data-theme="dark"] {
            --blue: #ffffff;
            --pink: #FF2E63;
            --active-green: #22c55e;
            --border: #334155;
            --bg: #0f172a;
            --text: #f1f5f9;
            --card-bg: #1e293b;
            --shadow: rgba(0,0,0,0.4);
        }

        body, html {
            height: 100%; margin: 0; font-family: 'Outfit', sans-serif;
            background: var(--bg); color: var(--text); transition: all 0.3s ease;
        }

        /* Navbar Styles */
        .navbar {
            background: var(--card-bg); border-bottom: 1px solid var(--border);
            padding: 1rem 2rem; display: flex; align-items: center; justify-content: space-between;
            position: sticky; top: 0; z-index: 1000; box-shadow: 0 4px 10px var(--shadow);
        }
        .nav-left { display: flex; align-items: center; gap: 12px; }
        .nav-logo { height: 40px; }
        .nav-title { font-size: 1.5rem; font-weight: 800; color: var(--pink); letter-spacing: 1px; }

        .nav-right { display: flex; gap: 15px; }
        .nav-btn {
            background: none; border: none; color: var(--text); font-weight: 600; padding: 10px 15px;
            cursor: pointer; border-radius: 8px; transition: 0.3s; display: flex; align-items: center; gap: 8px;
        }
        .nav-btn:hover { background: rgba(255, 46, 99, 0.1); color: var(--pink); }
        .nav-btn i { font-size: 1.2rem; }

        /* Mobile Menu */
        .menu-toggle { display: none; font-size: 1.5rem; cursor: pointer; color: var(--text); }
        .mobile-menu {
            display: none; position: fixed; top: 70px; right: 2rem; background: var(--card-bg);
            border: 1px solid var(--border); border-radius: 12px; padding: 1rem;
            flex-direction: column; gap: 10px; z-index: 999; box-shadow: 0 10px 30px var(--shadow);
        }
        .mobile-menu.active { display: flex; }

        @media (max-width: 768px) {
            .nav-right { display: none; }
            .menu-toggle { display: block; }
        }

        /* Main Sections */
        .container { max-width: 1200px; margin: 2rem auto; padding: 0 1rem; }
        .dashboard-section { display: none; animation: fadeIn 0.4s ease; }
        .dashboard-section.active { display: block; }

        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

        /* Content Styles */
        .card { background: var(--card-bg); border-radius: 20px; padding: 2.5rem; border: 1px solid var(--border); box-shadow: 0 10px 40px var(--shadow); margin-bottom: 2rem; }
        .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }

        /* Activation Screen Styles */
        #duty-section { text-align: center; }
        .btn-activate {
            background: var(--card-bg); border: 2px solid var(--border); color: var(--text);
            padding: 1.5rem 4rem; border-radius: 50px; font-size: 1.4rem; font-weight: 800;
            cursor: pointer; transition: 0.4s; display: inline-flex; align-items: center; gap: 15px;
            box-shadow: 0 10px 20px var(--shadow);
        }
        .btn-activate.active { background: var(--active-green); color: #fff; border-color: var(--active-green); box-shadow: 0 15px 40px rgba(34, 197, 94, 0.3); }

        /* History Table Styles */
        .history-controls { margin-bottom: 1.5rem; display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; }
        .history-table { width: 100%; border-collapse: collapse; min-width: 600px; }
        .history-table th { text-align: left; padding: 1rem; background: rgba(0,0,0,0.02); color: #64748b; font-size: 0.85rem; border-bottom: 1px solid var(--border); }
        .history-table td { padding: 1rem; border-bottom: 1px solid var(--border); font-size: 0.95rem; }
        .badge { padding: 4px 10px; border-radius: 6px; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; }
        .badge.cash { background: #dcfce7; color: #166534; }
        .badge.digital { background: #dbeafe; color: #1e40af; }

        /* Profile & ID Card Styles */
        .profile-header { display: flex; align-items: center; gap: 30px; margin-bottom: 2rem; border-bottom: 1px solid var(--border); padding-bottom: 2rem; }
        .profile-pic { width: 120px; height: 120px; border-radius: 20px; object-fit: cover; border: 4px solid var(--pink); }
        .profile-id-actions { display: flex; gap: 15px; margin-top: 2rem; }
        .btn-action { padding: 12px 24px; border-radius: 12px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 10px; border: none; transition: 0.3s; }
        .btn-view { background: var(--blue); color: #fff; }
        .btn-download { background: var(--pink); color: #fff; }

        /* ID Card Modal (Signup Sync) */
        #idModalOverlay {
            position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.85);
            display: none; justify-content: center; align-items: center; z-index: 2000; backdrop-filter: blur(10px);
        }
        .id-card-render {
            background: #ffffff; width: 340px; border-radius: 16px; overflow: hidden; 
            box-shadow: 0 15px 40px rgba(0,0,0,0.4); text-align: center; position: relative; border: 1px solid rgba(255,255,255,0.2);
        }
        .id-header {
            background: linear-gradient(135deg, #1e293b, #1e3799); color: #ffffff; 
            padding: 25px 15px 45px; text-transform: uppercase; font-size: 0.9rem; font-weight: 700; letter-spacing: 1.5px; position: relative;
        }
        .id-logo-container {
            position: absolute; top: 100%; left: 50%; transform: translate(-50%, -50%);
            width: 70px; height: 70px; background: #ffffff; border-radius: 50%; 
            display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 10px rgba(0,0,0,0.1); border: 3px solid #ffffff; z-index: 2;
        }
        .id-logo { width: 45px; height: auto; }
        .id-body { padding: 45px 20px 25px; background: #ffffff; position: relative; z-index: 1; }
        .id-photo-styled {
            width: 110px; height: 110px; object-fit: cover; border-radius: 12px; border: 2px solid #edeff2;
            margin: 0 auto 15px; display: block; box-shadow: 0 4px 10px rgba(0,0,0,0.05);
        }
        .id-name-styled { font-size: 1.4rem; color: #1e293b; font-weight: 700; margin-bottom: 4px; }
        .id-role-styled { color: var(--pink); font-weight: 600; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 15px; }
        .id-num-styled {
            background: #f8f9fa; color: #1e293b; border: 1px dashed #dcdde1; padding: 6px 15px;
            border-radius: 8px; display: inline-block; font-weight: 600; font-size: 1.1rem; letter-spacing: 2px; margin-bottom: 15px;
        }

        /* Settings Styles */
        .setting-group { margin-bottom: 2rem; }
        .setting-label { display: block; font-weight: 700; margin-bottom: 12px; font-size: 1.1rem; }
        .setting-opts { display: flex; gap: 10px; flex-wrap: wrap; }
        .opt-btn {
            background: var(--card-bg); border: 2px solid var(--border); color: var(--text);
            padding: 10px 20px; border-radius: 10px; cursor: pointer; font-weight: 600; flex: 1; min-width: 120px;
        }
        .opt-btn.active { border-color: var(--pink); background: rgba(255, 46, 99, 0.05); color: var(--pink); }

        .work-tag-small {
            background: rgba(255, 46, 99, 0.1);
            color: var(--pink);
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
            border: 1px solid rgba(255, 46, 99, 0.2);
            transition: all 0.2s;
        }
        .work-tag-small:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(255, 46, 99, 0.15);
        }

        /* Slide-up Alert System (Missions) */
        #matchAlert {
            position: fixed; bottom: -100%; left: 0; right: 0; background: var(--card-bg);
            box-shadow: 0 -20px 60px rgba(0,0,0,0.2); border-radius: 30px 30px 0 0; padding: 2.5rem;
            transition: bottom 0.6s cubic-bezier(0.23, 1, 0.32, 1); z-index: 1000;
        }
        #matchAlert.visible { bottom: 0; }
        
        /* Mission Explorer Styles */
        .mission-explorer { margin-top: 2rem; border-top: 1px solid var(--border); padding-top: 1.5rem; text-align: left; }
        #availableMissionsList { max-height: 400px; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; }
        .mission-item { background: rgba(0,0,0,0.03); border-radius: 12px; padding: 15px; display: flex; align-items: center; justify-content: space-between; border: 1px solid transparent; transition: 0.3s; }
        .mission-item.match { background: rgba(34, 197, 94, 0.08); border-color: rgba(34, 197, 94, 0.3); }
        .mission-info strong { display: block; font-size: 1rem; color: var(--text); }
        .mission-info p { margin: 4px 0; font-size: 0.85rem; color: #64748b; }
        .mission-info small { color: var(--pink); font-weight: 700; font-size: 0.75rem; }
        .mission-item button { background: var(--pink); color: #fff; border: none; padding: 10px 20px; border-radius: 8px; font-weight: 700; cursor: pointer; transition: 0.3s; }
        .mission-item button:hover { transform: scale(1.05); }

        /* Logout Restriction Overlay */
        #logoutOverlay { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 3000; align-items: center; justify-content: center; }
    </style>
</head>
<body data-theme="light">

    <nav class="navbar">
        <div class="nav-left">
            <img src="assets/logo.png" alt="UGES" class="nav-logo">
            <span class="nav-title">UGES</span>
        </div>
        <div class="nav-right">
            <button class="nav-btn" onclick="showSection('duty')"><i class="fas fa-hammer"></i> <span data-lang="nav_duty">Duty</span></button>
            <button class="nav-btn" onclick="showSection('history')"><i class="fas fa-history"></i> <span data-lang="nav_history">History</span></button>
            <button class="nav-btn" onclick="showSection('settings')"><i class="fas fa-cog"></i> <span data-lang="nav_settings">Settings</span></button>
            <button class="nav-btn" onclick="showSection('profile')"><i class="fas fa-user-circle"></i> <span data-lang="nav_profile">Profile</span></button>
            <button class="nav-btn" style="color:red" onclick="handleLogout()"><i class="fas fa-power-off"></i> <span data-lang="nav_logout">Logout</span></button>
        </div>
        <div class="menu-toggle" onclick="toggleMobileMenu()"><i class="fas fa-bars"></i></div>
    </nav>

    <div class="mobile-menu" id="mobileMenu">
        <button class="nav-btn" onclick="showSection('duty')"><i class="fas fa-hammer"></i> <span data-lang="nav_duty">Duty</span></button>
        <button class="nav-btn" onclick="showSection('history')"><i class="fas fa-history"></i> <span data-lang="nav_history">History</span></button>
        <button class="nav-btn" onclick="showSection('settings')"><i class="fas fa-cog"></i> <span data-lang="nav_settings">Settings</span></button>
        <button class="nav-btn" onclick="showSection('profile')"><i class="fas fa-user-circle"></i> <span data-lang="nav_profile">Profile</span></button>
        <button class="nav-btn" style="color:red" onclick="handleLogout()"><i class="fas fa-power-off"></i> <span data-lang="nav_logout">Logout</span></button>
    </div>

    <div class="container">
        <!-- Duty Section -->
        <section id="duty-section" class="dashboard-section active">
    <!-- Global Notification Sound -->
    <audio id="notificationSound" src="https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3" preload="auto"></audio>

    <!-- Mission Match Alert Popup -->
    <div id="matchAlert" class="match-popup-overlay">
        <div class="match-popup-card">
            <div class="match-popup-header">
                <i class="fas fa-satellite-dish fa-spin"></i>
                <span>NEW MISSION DETECTED</span>
            </div>
            <div class="match-popup-body">
                <h3 id="m_name">Customer Name</h3>
                <p id="m_loc"><i class="fas fa-map-marker-alt"></i> Location</p>
                <div id="m_services" style="margin: 10px 0; display:flex; gap:5px; flex-wrap:wrap; justify-content:center;"></div>
                
                <div class="match-amount-box">
                    <span style="font-size: 0.9rem; color: #64748b;">Negotiated Amount:</span>
                    <h2 id="m_amount" style="color:var(--pink); font-size: 2rem; margin: 5px 0;">₹0</h2>
                    <p style="font-size: 0.8rem; background: rgba(34,197,94,0.1); color:#16a34a; padding:8px; border-radius:8px; font-weight:600;">
                        90% (₹<span id="m_yours">0</span>) goes to you and 10% will charge by the UGES platform.
                    </p>
                </div>
            </div>
            <div class="match-popup-footer">
                <button class="btn-activate active" style="width:100%; padding:15px; font-size:1rem;" onclick="acceptMission()">ACCEPT MISSION</button>
                <button class="nav-btn" style="width:100%; margin-top:10px; justify-content:center;" onclick="hideMatch()">Ignore</button>
            </div>
        </div>
    </div>

    <style>
        .match-popup-overlay { position: fixed; inset: 0; background: rgba(15,23,42,0.9); z-index: 10000; display: none; align-items: center; justify-content: center; backdrop-filter: blur(8px); }
        .match-popup-overlay.visible { display: flex; animation: popupScale 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
        .match-popup-card { background: var(--card-bg); width: 90%; max-width: 400px; border-radius: 30px; overflow: hidden; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5); text-align: center; border: 1px solid var(--border); }
        .match-popup-header { background: var(--pink); color: #fff; padding: 15px; font-weight: 800; font-size: 0.85rem; letter-spacing: 1px; display: flex; align-items: center; justify-content: center; gap: 10px; }
        .match-popup-body { padding: 30px 20px; color: var(--text); }
        .match-popup-body h3 { font-size: 1.5rem; margin-bottom: 5px; color: var(--text); }
        .match-popup-body p { color: #64748b; font-size: 0.9rem; }
        .match-amount-box { margin-top: 20px; border-top: 1px dashed var(--border); padding-top: 20px; }
        .match-popup-footer { padding: 0 20px 20px; }
        @keyframes popupScale { from { opacity:0; transform: scale(0.8); } to { opacity:1; transform: scale(1); } }
        
        .match-badge-pink { background: var(--pink); color: #fff; padding: 4px 10px; border-radius: 6px; font-size: 0.75rem; font-weight: 700; }
    </style>
                <p data-lang="duty_desc" style="color:#64748b; margin-bottom: 2rem;">Toggle your status to Active to receive job requests.</p>
                <button class="btn-activate" id="activeToggle" onclick="toggleActivation()">
                    <i class="fas fa-power-off"></i> <span id="toggleText" data-lang="btn_go_active">Go Active</span>
                </button>
                <div id="scanningMsg" style="margin-top:2rem; color: var(--active-green); font-weight:600; display:none">
                    <i class="fas fa-circle-notch fa-spin"></i> <span data-lang="scanning">Scanning for missions...</span>
                </div>

                <div class="mission-explorer">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                        <h3 style="font-size: 1.1rem; margin: 0;"><i class="fas fa-satellite"></i> Real-Time Missions</h3>
                        <span id="orderPulse" style="font-size: 0.75rem; background: #e2e8f0; padding: 4px 10px; border-radius: 12px; font-weight: 700;">LIVE CONNECTED</span>
                    </div>
                    <div id="availableMissionsList">
                        <div style="text-align: center; color: #94a3b8; padding: 2rem;">No pending missions in your area. Waiting for bookings...</div>
                    </div>
                </div>

                <div class="skill-verify-panel" style="margin-top: 1.5rem; text-align: left; padding: 15px; background: rgba(0,0,0,0.02); border-radius: 12px; border: 1px dashed var(--border);">
                    <h4 style="font-size: 0.9rem; margin-bottom: 8px;"><i class="fas fa-check-circle" style="color: var(--active-green)"></i> Your Active Skills (Verified)</h4>
                    <div id="activeSkillsList" style="display: flex; flex-wrap: wrap; gap: 6px;">
                        <span style="color: #94a3b8; font-size: 0.8rem;">Loading qualifications...</span>
                    </div>
                </div>
            </div>
        </section>

        <!-- History Section -->
        <section id="history-section" class="dashboard-section">
            <div class="card">
                <h2 data-lang="history_title"><i class="fas fa-history" style="color:var(--pink)"></i> Order History</h2>
                <div class="history-controls">
                    <span data-lang="filter_by_date">Filter by Date:</span>
                    <input type="date" id="historyDateFilter" class="opt-btn" style="max-width:200px" onchange="filterHistory()">
                </div>
                <div style="overflow-x: auto;">
                    <table class="history-table">
                        <thead>
                            <tr>
                                <th data-lang="th_order_id">ORDER ID</th>
                                <th data-lang="th_services">SERVICES</th>
                                <th data-lang="th_method">METHOD</th>
                                <th data-lang="th_amount">AMOUNT</th>
                                <th data-lang="th_date">DATE & TIME</th>
                            </tr>
                        </thead>
                        <tbody id="historyTableBody">
                            <!-- Rows injected here -->
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- Settings Section -->
        <section id="settings-section" class="dashboard-section">
            <div class="card">
                <h2 data-lang="settings_title"><i class="fas fa-cog" style="color:var(--pink)"></i> App Settings</h2>
                
                <div class="setting-group">
                    <span class="setting-label" data-lang="setting_theme">Personalize Theme</span>
                    <div class="setting-opts">
                        <button class="opt-btn" id="theme-white" onclick="setTheme('white')">White</button>
                        <button class="opt-btn" id="theme-dark" onclick="setTheme('dark')">Dark</button>
                        <button class="opt-btn" id="theme-default" onclick="setTheme('default')">Default</button>
                    </div>
                </div>

                <div class="setting-group">
                    <span class="setting-label" data-lang="setting_lang">Choose Language</span>
                    <div class="setting-opts">
                        <button class="opt-btn" id="lang-en" onclick="setLang('en')">English</button>
                        <button class="opt-btn" id="lang-te" onclick="setLang('te')">తెలుగు (Telugu)</button>
                        <button class="opt-btn" id="lang-hi" onclick="setLang('hi')">हिन्दी (Hindi)</button>
                    </div>
                </div>
            </div>
        </section>

        <!-- Profile Section -->
        <section id="profile-section" class="dashboard-section">
            <div class="card">
                <div class="profile-header">
                    <img id="p_photo" src="https://via.placeholder.com/150" alt="Engineer" class="profile-pic">
                    <div>
                        <h2 id="p_name" style="margin:0; font-size:2rem;">-</h2>
                        <p id="p_role" style="color:var(--pink); font-weight:700; text-transform:uppercase; font-size:0.9rem;">Authorized UGES Engineer</p>
                        <p id="p_id_num" style="color:#64748b;"></p>
                    </div>
                </div>
                <div class="grid-2">
                    <div>
                        <p><strong>Email:</strong> <span id="p_email">-</span></p>
                        <p><strong>Phone:</strong> <span id="p_phone">-</span></p>
                    </div>
                    <div>
                        <p><strong>Experience:</strong> <span id="p_exp">-</span> Years</p>
                        <p><strong>Category:</strong> <span id="p_domain">-</span></p>
                    </div>
                </div>
                <div class="profile-id-actions">
                    <button class="btn-action btn-view" onclick="openIdCard()">
                        <i class="fas fa-id-card"></i> <span data-lang="btn_view_id">View ID Card</span>
                    </button>
                    <button class="btn-action btn-download" onclick="downloadIdCard()">
                        <i class="fas fa-file-pdf"></i> <span data-lang="btn_download_id">Download ID Card</span>
                    </button>
                </div>

                <div style="margin-top: 1.5rem; border-top: 1px solid var(--border); padding-top: 1.5rem;">
                    <h3 style="margin-bottom: 12px; font-size: 1.1rem; color: var(--pink); display: flex; align-items: center; gap: 8px;">
                        <i class="fas fa-tools"></i> Verified Specialties
                    </h3>
                    <div id="p_works" style="display: flex; gap: 8px; flex-wrap: wrap;">
                        <!-- Service names injected here -->
                    </div>
                </div>
            </div>
        </section>
        <div id="db-status-bar" style="background:#ef4444; color:#fff; padding:10px; font-size:0.8rem; text-align:center; border-radius:10px; display:none; margin-top:1rem">
            <b>Database Connection Refused:</b> Check your URL and Rules in Firebase Console.
            <div id="db-error-msg" style="margin-top:5px; opacity:0.8"></div>
        </div>
    </div>

    <!-- ID Card Modal (Signup Sync) -->
    <div id="idModalOverlay" onclick="closeIdCard()">
        <div class="id-card-render" id="idCardPDF" onclick="event.stopPropagation()">
            <div class="id-header">
                Ujwal Global Engineering Services
                <div class="id-logo-container">
                    <img src="assets/logo.png" class="id-logo" alt="Logo">
                </div>
            </div>
            <div class="id-body">
                <img id="id_photo" src="" class="id-photo-styled" alt="Profile">
                <h2 id="id_name" class="id-name-styled">-</h2>
                <div id="id_role" class="id-role-styled">Authorized UGES Partner</div>
                <div id="id_display_num" class="id-num-styled">ID: 000000</div>
                <p style="font-size: 0.8rem; color:#a4b0be; margin-top: 10px;">Official UGES Authorized Partner</p>
                <div style="margin-top: 20px; opacity: 0.5;">
                    <img src="assets/logo.png" style="height: 25px;">
                </div>
            </div>
        </div>
        <script src="js/i18n.js"></script>
        <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
        import { getFirestore, doc, getDoc, collection, query, where, onSnapshot, updateDoc, getDocs } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

        // CONFIG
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

        // STATE
        let isActive = false;
        let engineerId = localStorage.getItem('uges_engineer_id') || 'ENG-TEMP';
        let engineerData = null;
        let completeOrders = [];
        let currentMission = null;
        let unsubscribeOrders = null;
        let engineerPos = null;
        let watchId = null;

        // UI HELPERS
        window.showSection = (name) => {
            document.querySelectorAll('.dashboard-section').forEach(s => s.classList.remove('active'));
            document.getElementById(name + '-section').classList.add('active');
            if(window.innerWidth < 768) toggleMobileMenu();
        };

        window.toggleMobileMenu = () => document.getElementById('mobileMenu').classList.toggle('active');

        // THEME LOGIC
        window.setTheme = (mode) => {
            let actualTheme = mode;
            if(mode === 'default') {
                actualTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            }
            document.body.setAttribute('data-theme', actualTheme);
            localStorage.setItem('uges_theme', mode);
            updateThemeBtns(mode);
        };
        function updateThemeBtns(mode) {
            document.querySelectorAll('.setting-group:first-of-type .opt-btn').forEach(b => b.classList.remove('active'));
            const btn = document.getElementById('theme-' + mode);
            if(btn) btn.classList.add('active');
        }

        // LANG LOGIC
        window.setLang = (code) => {
            localStorage.setItem('uges_lang', code);
            applyLang(code);
        };
        function applyLang(code) {
            if (window.applyGlobalLang) window.applyGlobalLang();
            document.querySelectorAll('.setting-group:last-of-type .opt-btn').forEach(b => b.classList.remove('active'));
            const btn = document.getElementById('lang-' + code);
            if(btn) btn.classList.add('active');
        }

        // ACTIVATION
        window.toggleActivation = () => {
            if(!engineerData) {
                alert("Please wait for your profile to load...");
                return;
            }
            isActive = !isActive;
            const btn = document.getElementById('activeToggle');
            const txt = document.getElementById('toggleText');
            const scan = document.getElementById('scanningMsg');
            const lang = localStorage.getItem('uges_lang') || 'en';
            const dict = window.uges_translations[lang] || window.uges_translations.en;

            if(isActive) {
                btn.classList.add('active');
                txt.innerText = dict.btn_active || "Active";
                scan.style.display = 'block';
                startMissionListener();
                startLocationWatch();
            } else {
                btn.classList.remove('active');
                txt.innerText = dict.btn_go_active || "Go Active";
                scan.style.display = 'none';
                stopMissionListener();
                stopLocationWatch();
                hideMatch();
                document.getElementById('availableMissionsList').innerHTML = '';
            }
        };

        function startLocationWatch() {
            if ("geolocation" in navigator) {
                watchId = navigator.geolocation.watchPosition((pos) => {
                    engineerPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
                    console.log("ENGINEER: Updated Location", engineerPos);
                }, (err) => console.error("Location Watch Error:", err), { enableHighAccuracy: true });
            }
        }

        function stopLocationWatch() {
            if (watchId) {
                navigator.geolocation.clearWatch(watchId);
                watchId = null;
            }
        }

        function startMissionListener() {
            if (unsubscribeOrders) unsubscribeOrders();
            console.log("ENGINEER: Starting Firestore Mission Listener...");
            const q = query(collection(db, "orders"), where("status", "==", "pending"));
            unsubscribeOrders = onSnapshot(q, (snapshot) => {
                if(!isActive) return;
                
                const expertSkills = (engineerData.services || []).map(s => String(s).trim().toLowerCase());
                const engineerDistrict = (engineerData.location?.district || "").trim().toLowerCase();

                snapshot.docChanges().forEach((change) => {
                    if (change.type === "added" || change.type === "modified") {
                        const order = change.doc.data();
                        const id = change.doc.id;
                        
                        const orderCodes = (order.service_codes || []).map(c => String(c).trim().toLowerCase());
                        const hasSkill = orderCodes.some(c => expertSkills.includes(c));
                        const orderDistrict = (order.district || order.village || "").trim().toLowerCase();
                        
                        const isLocalOrder = (order.district === 'local' || (order.village || "").toLowerCase().includes("local"));
                        let isNearby = !engineerDistrict || !orderDistrict || (engineerDistrict === orderDistrict) || isLocalOrder;
                        let distance = null;

                        if (engineerPos && order.customer_lat && order.customer_lng) {
                            distance = calculateDistance(engineerPos.lat, engineerPos.lng, order.customer_lat, order.customer_lng);
                            console.log(`ENGINEER: Distance to ${id}: ${distance.toFixed(2)} km`);
                            // Strict requirement only if NO district match and it's NOT a local test
                            if (!isNearby) {
                                isNearby = distance <= 15;
                            }
                        }

                        // Update the Mission Sidebar/List (Optional UI improvement)
                        updateMissionList(id, order, hasSkill, isNearby, distance);

                        if (hasSkill && isNearby) {
                            console.log("ENGINEER: PRECISE MATCH FOUND!", id);
                            showMatch(id, order);
                        }
                    }
                });
            });
        }

        function updateMissionList(id, order, hasSkill, isNearby, distance) {
            const list = document.getElementById('availableMissionsList');
            if (!list) return;

            // Clear empty message / static content
            if (list.querySelector('.no-missions-msg')) {
                list.innerHTML = '';
            }
            if (list.innerText.includes("Waiting for bookings")) {
                list.innerHTML = '';
            }

            let existing = document.getElementById(`mission-${id}`);
            if (order.status !== 'pending') {
                if (existing) existing.remove();
                if (list.innerHTML.trim() === '') {
                    list.innerHTML = '<div style="text-align: center; color: #94a3b8; padding: 2rem;">No pending missions. Waiting...</div>';
                }
                return;
            }

            const distText = distance !== null ? `${distance.toFixed(1)} km` : (order.village || "Unknown Loc");
            const html = `
                <div class="mission-info">
                    <strong>${(order.services || []).join(', ')}</strong>
                    <p><i class="fas fa-map-marker-alt"></i> ${distText} | <i class="fas fa-user-clock"></i> Just Received</p>
                    <small>${hasSkill ? '✅ Matches Your Profile' : '❌ Specialty Mismatch'} | ${isNearby ? '✅ Within Reach' : '❌ Too Far'}</small>
                </div>
                ${hasSkill && isNearby ? `<button onclick="acceptSpecificMission('${id}')">Accept</button>` : `<span style="font-size: 0.8rem; color: #94a3b8; font-weight: 600;">#${id.substring(0,4).toUpperCase()}</span>`}
            `;

            if (existing) {
                existing.innerHTML = html;
            } else {
                const div = document.createElement('div');
                div.id = `mission-${id}`;
                div.className = `mission-item ${hasSkill && isNearby ? 'match' : ''}`;
                div.innerHTML = html;
                list.insertBefore(div, list.firstChild);
            }
        }

        window.acceptSpecificMission = (id) => {
            // Force select this mission and accept
            const q = query(collection(db, "orders"));
            getDoc(doc(db, "orders", id)).then(snap => {
                if (snap.exists()) {
                    currentMission = { id: snap.id, ...snap.data() };
                    acceptMission();
                }
            });
        };

        function calculateDistance(lat1, lon1, lat2, lon2) {
            const R = 6371;
            const dLat = (lat2 - lat1) * Math.PI / 180;
            const dLon = (lon2 - lon1) * Math.PI / 180;
            const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
                      Math.sin(dLon/2) * Math.sin(dLon/2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
            return R * c;
        }

        function stopMissionListener() {
            if (unsubscribeOrders) {
                unsubscribeOrders();
                unsubscribeOrders = null;
            }
        }

        function showMatch(id, order) {
            currentMission = { id, ...order };
            
            // Notification Sound - play only once per match
            const sound = document.getElementById('notificationSound');
            if(sound) {
                sound.currentTime = 0;
                sound.play().catch(e => console.log("Sound play failed", e));
            }

            // Prioritize Negotiated Amount as requested
            const amount = parseFloat(order.negotiated_amount || order.total_amount || order.quotation || 0);
            const yours = (amount * 0.9).toFixed(2);

            document.getElementById('m_name').innerText = order.customer_name || "New Service Request";
            document.getElementById('m_loc').innerText = order.village || order.location_name || "Nearby Location";
            document.getElementById('m_amount').innerText = `₹${amount}`;
            document.getElementById('m_yours').innerText = yours;
            
            const sDiv = document.getElementById('m_services');
            sDiv.innerHTML = (order.services || []).map(s => `<span class="match-badge-pink">${s}</span>`).join('');
            
            // Find the popup overlay
            const alertBox = document.querySelector('.match-popup-overlay');
            if(alertBox) alertBox.classList.add('visible');
        }

        window.hideMatch = () => {
            const alertBox = document.querySelector('.match-popup-overlay');
            if(alertBox) alertBox.classList.remove('visible');
        };

        // Financial Compliance: Day-wise Payment Lock
        async function checkFinancialCompliance() {
            try {
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                const dateStr = yesterday.toISOString().split('T')[0];

                const { getDocs, query, collection, where, onSnapshot } = await import("https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js");
                
                const q = query(collection(db, "accountant_dashboard"), where("engineer_id", "==", engineerId));
                const snap = await getDocs(q);
                
                let dayTotal = 0;
                snap.forEach(docSnap => {
                    const data = docSnap.data();
                    if(data.timestamp && data.timestamp.startsWith(dateStr)) dayTotal += parseFloat(data.amount || 0);
                });

                if (dayTotal > 0) {
                    const due = (dayTotal * 0.10).toFixed(2);
                    const pq = query(collection(db, "maintenance_charges"), 
                        where("engineer_id", "==", engineerId), 
                        where("date", "==", dateStr)
                    );
                    
                    onSnapshot(pq, (pSnap) => {
                        const isPaid = pSnap.docs.some(d => d.data().status === 'completed');
                        if (isPaid) {
                            const lock = document.getElementById('complianceLock');
                            if (lock) lock.remove();
                        } else if (pSnap.empty || pSnap.docs.every(d => d.data().status !== 'completed')) {
                            if (!document.getElementById('complianceLock')) {
                                showLockOverlay(dateStr, dayTotal.toFixed(2), due);
                            }
                        }
                    });
                }
            } catch (err) {
                console.error("Compliance Check Error:", err);
            }
        }

        function showLockOverlay(date, total, due) {
            const overlay = document.createElement('div');
            overlay.id = "complianceLock";
            overlay.style = "position:fixed; inset:0; background:rgba(15, 23, 42, 0.98); z-index:9999; display:flex; align-items:center; justify-content:center; padding:20px; color:#fff; text-align:center; backdrop-filter:blur(10px);";
            overlay.innerHTML = `
                <div style="max-width:450px; background:#fff; color:#1e293b; padding:40px; border-radius:30px; box-shadow:0 20px 60px rgba(0,0,0,0.5);">
                    <img src="assets/logo.png" width="80" style="margin-bottom:20px;">
                    <h2 style="color:var(--pink); font-size:1.8rem; margin-bottom:10px;">Maintenance Charge Required</h2>
                    <p style="color:#64748b; margin-bottom:20px;">Platform usage fee for <b>${date}</b> is pending.</p>
                    
                    <div style="background:#f1f5f9; padding:20px; border-radius:15px; margin-bottom:25px;">
                        <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
                            <span>Yesterday's Total:</span>
                            <span style="font-weight:700">₹${total}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; color:var(--pink); font-weight:800; font-size:1.2rem; border-top:1px solid #e2e8f0; padding-top:10px;">
                            <span>10% UGES Charge:</span>
                            <span>₹${due}</span>
                        </div>
                    </div>

                    <p style="font-size:0.9rem; color:#475569; margin-bottom:20px;">Pay to <b>9346686110</b> via GPay/PhonePe and send screenshot to UGES Admin.</p>
                    
                    <button class="btn-download" style="width:100%; padding:15px; border-radius:12px; font-weight:700;" onclick="contactAdminForMaintenance('${date}', '${due}')">
                        <i class="fab fa-whatsapp"></i> PAY & NOTIFY ADMIN
                    </button>
                    <p style="font-size:0.75rem; color:#94a3b8; margin-top:15px;">Dashboard access will be restored after admin verifies your payment.</p>
                </div>
            `;
            document.body.appendChild(overlay);
        }

        window.contactAdminForMaintenance = async (date, due) => {
            try {
                const { collection, addDoc, getDocs, query, where } = await import("https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js");
                
                // 1. Create a tracking ID for this maintenance request
                const q = query(collection(db, "maintenance_charges"), 
                    where("engineer_id", "==", engineerId), 
                    where("date", "==", date)
                );
                const existing = await getDocs(q);
                let requestId = "";
                
                if (existing.empty) {
                    const docRef = await addDoc(collection(db, "maintenance_charges"), {
                        engineer_id: engineerId,
                        engineer_name: engineerData.name,
                        date: date,
                        amount: due,
                        status: 'pending',
                        timestamp: new Date().toISOString()
                    });
                    requestId = docRef.id;
                } else {
                    requestId = existing.docs[0].id;
                }

                // 2. Generate WhatsApp Link with Admin Verification URL
                const verifyUrl = `${window.location.origin}/admin-verify.html?type=maintenance&id=${requestId}`;
                const waMsg = `Maintenance Payment Confirmation Required
Engineer: ${engineerData.name} (ID: ${engineerId})
Date: ${date}
Amount to Pay: ₹${due}
-----------------------------
ADMIN ACTION REQUIRED: 
Please verify the screenshot below and update status here: ${verifyUrl}
-----------------------------
Note: Please send your payment screenshot to confirm your payment with the admin.`;
                
                window.open(`https://wa.me/919346686110?text=${encodeURIComponent(waMsg)}`, '_blank');
            } catch (err) {
                console.error("WhatsApp Link Generation Error:", err);
                alert("Error connecting to admin. Please try again.");
            }
        };
        window.acceptMission = async () => {
            const orderRef = doc(db, "orders", currentMission.id);
            await updateDoc(orderRef, {
                status: 'on_the_way',
                engineer_id: engineerId,
                accepted_at: new Date().toISOString(),
                engineer_start_lat: engineerPos ? engineerPos.lat : null,
                engineer_start_lng: engineerPos ? engineerPos.lng : null
            });
            window.location.href = `track_customer.html?orderId=${currentMission.id}`;
        };

        // HISTORY FETCH (Firestore Version)
        const historyQuery = query(collection(db, "accountant_dashboard"), where("engineer_id", "==", engineerId));
        onSnapshot(historyQuery, (snap) => {
            completeOrders = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            renderHistory(completeOrders);
        });

        async function renderHistory(data) {
            const body = document.getElementById('historyTableBody');
            body.innerHTML = '';
            
            // Check for pending maintenance to show at the top of history
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const dateStr = yesterday.toISOString().split('T')[0];
            
            try {
                const { getDocs, query, collection, where } = await import("https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js");
                let dayTotal = 0;
                data.forEach(log => {
                    if(log.timestamp && log.timestamp.startsWith(dateStr)) dayTotal += parseFloat(log.amount || 0);
                });

                if (dayTotal > 0) {
                    const due = (dayTotal * 0.10).toFixed(2);
                    const pq = query(collection(db, "maintenance_charges"), 
                        where("engineer_id", "==", engineerId), 
                        where("date", "==", dateStr),
                        where("status", "==", "completed")
                    );
                    const pSnap = await getDocs(pq);

                    if (pSnap.empty) {
                        const infoRow = document.createElement('tr');
                        infoRow.innerHTML = `
                            <td colspan="5" style="background: rgba(255,46,99,0.05); padding: 15px; border-radius: 10px;">
                                <div style="display:flex; justify-content:space-between; align-items:center;">
                                    <div>
                                        <b style="color:var(--pink)">Unpaid Maintenance (Yesterday): ₹${due}</b>
                                        <p style="font-size:0.75rem; color:#64748b; margin:0">Platform fee for ${dateStr} is pending.</p>
                                    </div>
                                    <button class="btn-download" style="padding: 6px 15px; font-size: 0.8rem;" onclick="contactAdminForMaintenance('${dateStr}', '${due}')">PAY NOW</button>
                                </div>
                            </td>
                        `;
                        body.appendChild(infoRow);
                    } else {
                        const infoRow = document.createElement('tr');
                        infoRow.innerHTML = `
                            <td colspan="5" style="background: rgba(34,197,94,0.05); padding: 15px; border-radius: 10px;">
                                <div style="display:flex; align-items:center; gap: 10px; color:#15803d;">
                                    <i class="fas fa-check-circle"></i>
                                    <b>Your payment status of 10% to UGES is up to date</b>
                                </div>
                            </td>
                        `;
                        body.appendChild(infoRow);
                    }
                }
            } catch(e) { console.error(e); }

            data.reverse().forEach(log => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td><code>${log.orderId.substring(0,8)}</code></td>
                    <td>${(log.services || []).join(', ')}</td>
                    <td><span class="badge ${log.method === 'cash' ? 'cash' : 'digital'}">${log.method}</span></td>
                    <td style="font-weight:800">₹${log.amount}</td>
                    <td style="color:#64748b; font-size:0.85rem">${new Date(log.timestamp).toLocaleString()}</td>
                `;
                body.appendChild(tr);
            });
        }

        window.filterHistory = () => {
            const dateVal = document.getElementById('historyDateFilter').value;
            if(!dateVal) { renderHistory(completeOrders); return; }
            const filtered = completeOrders.filter(o => o.timestamp.startsWith(dateVal));
            renderHistory(filtered);
        };

        // PROFILE & ID CARD
        async function fetchProfile() {
            try {
                const snap = await getDoc(doc(db, "engineers", engineerId));
                if(snap.exists()) {
                    engineerData = snap.data();
                    document.getElementById('p_name').innerText = engineerData.name;
                    document.getElementById('p_email').innerText = engineerData.email;
                    document.getElementById('p_phone').innerText = engineerData.phone;
                    document.getElementById('p_exp').innerText = engineerData.experience || '0';
                    document.getElementById('p_domain').innerText = (engineerData.domain || 'Pro').toUpperCase();
                    document.getElementById('p_id_num').innerText = "System ID: " + engineerId;
                    
                    // Populate Skills/Works
                    const worksContainer = document.getElementById('p_works');
                    if (worksContainer) {
                        let displayWorks = engineerData.works || [];
                        
                        // Backward Compatibility: If 'works' is empty but 'services' (codes) exists
                        if (displayWorks.length === 0 && (engineerData.services || []).length > 0) {
                            console.log("ENGINEER: Reconstructing work names from codes...");
                            const allSubcodes = [];
                            Object.values(window.servicesData || {}).forEach(domain => {
                                (domain.categories || []).forEach(cat => {
                                    (cat.subcategories || []).forEach(sub => {
                                        if (engineerData.services.includes(sub.code)) {
                                            allSubcodes.push(sub.name);
                                        }
                                    });
                                });
                            });
                            displayWorks = allSubcodes;
                        }

                        // Populate Skills list for debugging
                        const expertSkills = (engineerData.services || []).map(s => String(s).trim().toLowerCase());
                        const skillTags = expertSkills.map(code => `<span style="background: rgba(255,46,99,0.1); color: var(--pink); border: 1px solid rgba(255,46,99,0.2); padding: 2px 8px; border-radius: 6px; font-size: 0.75rem; font-weight: 700;">${code}</span>`).join('');
                        const skillList = document.getElementById('activeSkillsList');
                        if(skillList) skillList.innerHTML = skillTags || '<span style="color: #ef4444; font-size: 0.8rem;">No Skills Set! Please update profile.</span>';

                        if (displayWorks.length > 0) {
                            worksContainer.innerHTML = displayWorks.map(w => `<span class="work-tag-small">${w}</span>`).join('');
                        } else {
                            worksContainer.innerHTML = `<span style="color:#94a3b8; font-size:0.9rem; font-style:italic">No specialties listed</span>`;
                        }
                    }
                    if(engineerData.photo) {
                        document.getElementById('p_photo').src = engineerData.photo;
                        document.getElementById('id_photo').src = engineerData.photo;
                    }
                    document.getElementById('id_name').innerText = engineerData.name;
                    document.getElementById('id_display_num').innerText = "ID: " + engineerId.substring(0,8).toUpperCase();

                    // Check for unpaid daily charges
                    checkFinancialCompliance();
                }
            } catch(e) { console.error(e); }
        }

        window.openIdCard = () => document.getElementById('idModalOverlay').style.display = 'flex';
        window.closeIdCard = () => document.getElementById('idModalOverlay').style.display = 'none';
        window.downloadIdCard = () => {
            const element = document.getElementById('idCardPDF');
            const opt = { margin: 0.5, filename: `UGES_ID_${engineerId}.pdf`, image: { type: 'jpeg', quality: 0.98 }, html2canvas: { scale: 2 }, jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' } };
            html2pdf().set(opt).from(element).save();
        };

        // LOGOUT
        window.handleLogout = () => {
            const lang = localStorage.getItem('uges_lang') || 'en';
            const dict = window.uges_translations[lang] || window.uges_translations.en;
            if(isActive) {
                alert(dict.err_activation);
                return;
            }
            localStorage.clear();
            window.location.href = 'main-login.html';
        };

        // INIT
        fetchProfile();
        setTheme(localStorage.getItem('uges_theme') || 'white');
        setLang(localStorage.getItem('uges_lang') || 'en');
    </script>
</body>
</html>

```

## Engineer Forgot Password (engineer-forgot-password.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UGES - Engineer Forgot Password</title>
    <link rel="stylesheet" href="css/styles.css?v=1.0.1">
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        .dynamic-field { display: none; }
        .dynamic-field.active { display: block; animation: zoomIn 0.5s ease; }
    </style>
</head>
<body class="portal-body">
    <div class="main-wrapper">
        <section class="login-section">
            <div class="login-card">
                <div class="logo-container">
                    <img src="assets/logo.png" alt="UGES Logo" class="card-logo">
                </div>
                <h2>Engineer Password Reset</h2>
                
                <form id="engineerForgotForm" novalidate>
                    <div class="input-group">
                        <label for="engForgotDomain">Select Domain Category *</label>
                        <select id="engForgotDomain" required>
                            <option value="">-- Choose Category --</option>
                            <option value="residential">Residential</option>
                            <option value="commercial">Commercial</option>
                            <option value="hospitality">Hospitality</option>
                        </select>
                    </div>

                    <div id="engPhoneSection" style="display:none; margin-top: 1.5rem;">
                        <p style="text-align: center; font-size: 0.85rem; color: #636e72; margin-bottom: 2rem;" id="engForgotInstruction">
                            Enter your detail to receive a 6-digit OTP.
                        </p>
                        
                        <!-- Dynamic Identifiers -->
                        <div class="dynamic-field input-group" id="engResField">
                            <label for="engResId">Engineer Registration ID</label>
                            <input type="text" id="engResId" placeholder="e.g. 123456">
                            <span class="error-msg" id="engResIdError"></span>
                        </div>

                        <div class="dynamic-field input-group" id="engComField">
                            <label for="engComEmail">Company Email</label>
                            <input type="email" id="engComEmail" placeholder="Business Email">
                            <span class="error-msg" id="engComEmailError"></span>
                        </div>

                        <div class="dynamic-field input-group" id="engHospField">
                            <label for="engHospPhone">Registered Phone Number</label>
                            <input type="tel" id="engHospPhone" placeholder="Phone Number">
                            <span class="error-msg" id="engHospPhoneError"></span>
                        </div>

                        <div class="button-row">
                            <button type="submit" id="engSendOtpBtn" class="btn btn-pink">Send OTP</button>
                        </div>
                    </div>

                    <div id="engOtpSection" style="display: none; margin-top: 1.5rem;">
                        <div class="input-group">
                            <label for="engOtpInput">Enter 6-Digit OTP</label>
                            <input type="text" id="engOtpInput" placeholder="Enter OTP" maxlength="6" required>
                            <span class="error-msg" id="engOtpError"></span>
                        </div>
                        <div class="button-row">
                            <button type="button" id="engVerifyOtpBtn" class="btn btn-pink">Verify OTP</button>
                        </div>
                    </div>

                    <div class="forgot-link" style="text-align: center; margin-top: 1.5rem;">
                        <a href="main-login.html">Back to Login</a>
                    </div>
                    <div style="margin-top: 1.5rem;">
                        <button type="button" class="btn btn-outline" style="width: 100%; border-radius: 10px;" onclick="window.location.href='index.html'">← Back to Portal</button>
                    </div>
                </form>
            </div>
        </section>

        <footer>
            <div class="footer-content">
                <div class="footer-info">
                    <p>&copy; 2026 Ujwal Global Engineering Services. All rights reserved.</p>
                </div>
            </div>
        </footer>

        <div id="notificationArea" class="notification-container"></div>
    </div>

    <script type="module" src="js/script.js"></script>
    <script>
        document.getElementById('engForgotDomain').addEventListener('change', function() {
            document.querySelectorAll('.dynamic-field').forEach(el => el.classList.remove('active'));
            document.getElementById('engOtpSection').style.display = 'none';
            
            const val = this.value;
            if (val) {
                document.getElementById('engPhoneSection').style.display = 'block';
                document.getElementById('engPhoneSection').style.opacity = '1';
                document.getElementById('engSendOtpBtn').disabled = false;
                
                if (val === 'residential') {
                    document.getElementById('engResField').classList.add('active');
                } else if (val === 'commercial') {
                    document.getElementById('engComField').classList.add('active');
                } else if (val === 'hospitality') {
                    document.getElementById('engHospField').classList.add('active');
                }
            } else {
                document.getElementById('engPhoneSection').style.display = 'none';
            }
        });
    </script>
</body>
</html>

```

## Engineer Reset Password (engineer-reset-password.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UGES - Engineer Reset Password</title>
    <link rel="stylesheet" href="css/styles.css?v=1.0.1">
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
</head>
<body class="portal-body">
    <div class="main-wrapper">
        <section class="login-section">
            <div class="login-card">
                <div class="logo-container">
                    <img src="assets/logo.png" alt="UGES Logo" class="card-logo">
                </div>
                <h2>Engineer New Password</h2>
                <p style="text-align: center; font-size: 0.85rem; color: #636e72; margin-bottom: 2rem;">
                    Update your secure engineer portal password.
                </p>
                <form id="engResetPasswordForm" novalidate>
                    <div class="input-group">
                        <label for="engNewPassword">New Password</label>
                        <input type="password" id="engNewPassword" placeholder="Enter new password" required>
                        <span class="error-msg" id="engNewPasswordError"></span>
                    </div>
                    <div class="input-group">
                        <label for="engConfirmNewPassword">Confirm Password</label>
                        <input type="password" id="engConfirmNewPassword" placeholder="Confirm new password" required>
                        <span class="error-msg" id="engConfirmNewPasswordError"></span>
                    </div>
                    <div class="button-row">
                        <button type="submit" class="btn btn-pink">Update Password</button>
                    </div>
                    <div style="margin-top: 1.5rem;">
                        <button type="button" class="btn btn-outline" style="width: 100%; border-radius: 10px;" onclick="window.location.href='index.html'">← Back to Portal</button>
                    </div>
                </form>
            </div>
        </section>

        <footer>
            <div class="footer-content">
                <div class="footer-info">
                    <p>&copy; 2026 Ujwal Global Engineering Services. All rights reserved.</p>
                </div>
            </div>
        </footer>

        <div id="notificationArea" class="notification-container"></div>
    </div>

    <script type="module" src="js/script.js"></script>
</body>
</html>

```

## Engineer Signup (engineer-signup.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UGES - Engineer Signup</title>
    <link rel="stylesheet" href="css/styles.css?v=1.0.1">
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <style>
        .dynamic-section { display: none; }
        .dynamic-section.active { display: block; animation: zoomIn 0.5s ease; }

        .checkbox-group {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 10px;
        }

        .checkbox-group label {
            display: flex;
            align-items: center;
            gap: 5px;
            background: #f8f9fa;
            padding: 8px 12px;
            border-radius: 8px;
            border: 1px solid #edeff2;
            cursor: pointer;
            font-weight: 400;
        }

        .checkbox-group input {
            width: auto;
        }

        /* ID Card Modal */
        .id-modal-overlay {
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.8);
            backdrop-filter: blur(10px);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 9999;
        }

        .id-card-container {
            background: #ffffff;
            width: 340px;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 15px 40px rgba(0,0,0,0.4);
            text-align: center;
            animation: zoomIn 0.4s ease-out;
            position: relative;
            border: 1px solid rgba(255,255,255,0.2);
        }

        .id-card-header {
            background: linear-gradient(135deg, var(--blue), #1e3799);
            color: #ffffff;
            padding: 25px 15px 45px;
            text-transform: uppercase;
            font-size: 0.95rem;
            font-weight: 700;
            letter-spacing: 1.5px;
            position: relative;
        }

        .id-card-logo-container {
            position: absolute;
            top: 100%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 70px;
            height: 70px;
            background: #ffffff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            border: 3px solid #ffffff;
            z-index: 2;
        }

        .id-card-logo {
            width: 50px;
            height: auto;
            object-fit: contain;
        }

        .id-card-content-body {
            padding: 45px 20px 25px;
            background: #ffffff;
            position: relative;
            z-index: 1;
        }

        .id-card-photo {
            width: 110px;
            height: 110px;
            object-fit: cover;
            border-radius: 12px;
            border: 2px solid #edeff2;
            margin: 0 auto 15px;
            display: block;
            box-shadow: 0 4px 10px rgba(0,0,0,0.05);
        }

        .id-card-name {
            font-size: 1.4rem;
            color: var(--text-dark);
            font-weight: 700;
            margin-bottom: 4px;
        }

        .id-card-subtext {
            color: var(--pink);
            font-weight: 600;
            font-size: 0.95rem;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 15px;
        }

        .id-card-id {
            background: #f8f9fa;
            color: var(--text-dark);
            border: 1px dashed #dcdde1;
            padding: 6px 15px;
            border-radius: 8px;
            display: inline-block;
            font-weight: 600;
            font-size: 1.1rem;
            letter-spacing: 2px;
            margin-bottom: 15px;
        }

        /* Service Selection Styling */
        .service-selection-box {
            background: #f8f9fa;
            border: 1px solid #edeff2;
            border-radius: 12px;
            padding: 20px;
            max-height: 300px;
            overflow-y: auto;
            margin-top: 10px;
        }

        .service-cat-header {
            font-size: 0.85rem;
            text-transform: uppercase;
            color: var(--blue);
            font-weight: 700;
            margin: 15px 0 8px;
            border-bottom: 2px solid #e9ecef;
            padding-bottom: 4px;
        }

        .service-opt {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 8px 12px;
            border-radius: 8px;
            transition: background 0.2s;
            cursor: pointer;
            font-size: 0.95rem;
        }

        .service-opt:hover {
            background: #fff;
            box-shadow: 0 4px 8px rgba(0,0,0,0.05);
        }

        .service-opt input {
            width: 18px;
            height: 18px;
        }

        .service-code-tag {
            font-size: 0.7rem;
            background: #e9ecef;
            padding: 2px 6px;
            border-radius: 4px;
            color: #495057;
            font-weight: 600;
        }

        /* Pulse Animation for Activated Button */
        @keyframes pulse-red {
            0% { box-shadow: 0 0 0 0 rgba(255, 46, 99, 0.7); }
            70% { box-shadow: 0 0 0 15px rgba(255, 46, 99, 0); }
            100% { box-shadow: 0 0 0 0 rgba(255, 46, 99, 0); }
        }
        .pulse-animation {
            animation: pulse-red 2s infinite;
            border: 2px solid #fff !important;
        }
    </style>
    <script src="js/services-data.js?v=1.3.8" defer></script>
</head>
<body class="portal-body">
    <div class="main-wrapper">
        <section class="login-section">
            <div class="login-card" style="width: 100%; max-width: 600px; display: block;">
                <div class="logo-container">
                    <img src="assets/logo.png" alt="UGES Logo" class="card-logo">
                </div>
                <h2>Engineer Registration</h2>
                <form id="engineerSignupForm" novalidate>
                    
                    <!-- Domain Selection -->
                    <div class="input-group">
                        <label for="engineerDomain">Select Domain Category *</label>
                        <select id="engineerDomain" required>
                            <option value="">-- Choose Category --</option>
                            <option value="residential">Residential</option>
                            <option value="commercial">Commercial</option>
                            <option value="hospitality">Hospitality</option>
                        </select>
                        <span class="error-msg" id="engineerDomainError"></span>
                    </div>

                    <!-- ============================================== -->
                    <!--             RESIDENTIAL SECTION                -->
                    <!-- ============================================== -->
                    <div id="residentialSection" class="dynamic-section">
                        <h3 style="margin: 1.5rem 0 1rem; border-bottom: 2px solid #f0f0f0; padding-bottom: 0.5rem;">Residential Details</h3>
                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 250px;">
                                <label for="resName">Full Name</label>
                                <input type="text" id="resName" placeholder="Full Name">
                                <span class="error-msg" id="resNameError"></span>
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 250px;">
                                <label for="resEmail">Email</label>
                                <input type="email" id="resEmail" placeholder="Email Address">
                                <span class="error-msg" id="resEmailError"></span>
                            </div>
                        </div>

                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 200px;">
                                <label for="resPhone">Phone Number</label>
                                <input type="tel" id="resPhone" placeholder="Phone Number">
                                <span class="error-msg" id="resPhoneError"></span>
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 200px;">
                                <label for="resWhatsapp">WhatsApp Number</label>
                                <input type="tel" id="resWhatsapp" placeholder="WhatsApp">
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 150px;">
                                <label for="resExperience">Work Experience (Years)</label>
                                <input type="number" id="resExperience" placeholder="e.g. 5" min="0" oninput="if(this.value<0)this.value=0">
                            </div>
                        </div>

                        <div class="input-group" style="width: 100%;">
                            <label>Known Works & Services (Residential) *</label>
                            <p style="font-size: 0.8rem; color: #64748b; margin-bottom: 8px;">Select specific services you are qualified to perform. This will match you with customers.</p>
                            <div id="resServiceList" class="service-selection-box">
                                <!-- Dynamic Services injected here -->
                            </div>
                        </div>

                        <div class="input-group" style="width: 100%;">
                            <label>Additional Personal Skills (Optional)</label>
                            <div style="display: flex; gap: 8px;">
                                <input type="text" id="resWorkInput" placeholder="e.g. Solar expert, High voltage" style="flex: 1;">
                                <button type="button" class="btn btn-outline" id="resAddWorkBtn" style="padding: 0 15px; height: 50px; border-radius: 8px;">Add</button>
                            </div>
                            <div id="resWorksList" style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px;"></div>
                        </div>

                        <h4 style="margin: 1rem 0 0.5rem;">Location Details</h4>
                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 120px;">
                                <label for="resState">State</label>
                                <input type="text" id="resState" placeholder="State">
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 120px;">
                                <label for="resDistrict">District</label>
                                <input type="text" id="resDistrict" placeholder="District">
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 120px;">
                                <label for="resCity">City/Town</label>
                                <input type="text" id="resCity" placeholder="City">
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 120px;">
                                <label for="resVillage">Village/Area</label>
                                <input type="text" id="resVillage" placeholder="Village">
                            </div>
                        </div>

                        <h4 style="margin: 1rem 0 0.5rem;">Personal Documents</h4>
                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 200px;">
                                <label for="resIdType">Identity Proof</label>
                                <select id="resIdType" onchange="toggleIdFields('res')">
                                    <option value="">-- Select ID --</option>
                                    <option value="PAN Card">PAN Card</option>
                                    <option value="Aadhar Card">Aadhar Card</option>
                                    <option value="Voter ID">Voter ID</option>
                                </select>
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 200px; display: none;" id="resIdNumGroup">
                                <label for="resIdNum" id="resIdNumLabel">ID Number</label>
                                <input type="text" id="resIdNum" placeholder="Enter ID Number">
                            </div>
                        </div>
                        <div class="input-group" style="display: none;" id="resIdUploadGroup">
                            <label for="resIdFile" id="resIdFileLabel">Upload ID Document (JPG, PNG)</label>
                            <input type="file" id="resIdFile" accept=".jpg, .jpeg, .png">
                        </div>
                        <div class="input-group">
                            <label for="resPhoto">Passport Size Photo (JPG, PNG)</label>
                            <input type="file" id="resPhoto" accept=".jpg, .jpeg, .png">
                            <span class="error-msg" id="resPhotoError"></span>
                        </div>
                    </div>

                    <!-- ============================================== -->
                    <!--              COMMERCIAL SECTION                -->
                    <!-- ============================================== -->
                    <div id="commercialSection" class="dynamic-section">
                        <h3 style="margin: 1.5rem 0 1rem; border-bottom: 2px solid #f0f0f0; padding-bottom: 0.5rem;">Corporate Details</h3>
                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 250px;">
                                <label for="comCompany">Company Name</label>
                                <input type="text" id="comCompany" placeholder="Company Name">
                                <span class="error-msg" id="comCompanyError"></span>
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 250px;">
                                <label for="comCeo">CEO Name</label>
                                <input type="text" id="comCeo" placeholder="CEO Full Name">
                            </div>
                        </div>

                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 200px;">
                                <label for="comEmail">Business Email</label>
                                <input type="email" id="comEmail" placeholder="Business Email">
                                <span class="error-msg" id="comEmailError"></span>
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 200px;">
                                <label for="comCompanyContact">Company Contact No.</label>
                                <input type="tel" id="comCompanyContact" placeholder="Company Phone">
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 200px;">
                                <label for="comPersonalContact">Personal Contact No.</label>
                                <input type="tel" id="comPersonalContact" placeholder="Personal Phone">
                            </div>
                        </div>

                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 250px;">
                                <label for="comUrl">Website URL (Optional)</label>
                                <input type="url" id="comUrl" placeholder="https://">
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 200px;">
                                <label for="comAccount">Business Account Number</label>
                                <input type="text" id="comAccount" placeholder="Bank Account Number">
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 150px;">
                                <label for="comEmployees">No. of Employees</label>
                                <input type="number" id="comEmployees" placeholder="e.g. 50" min="0" oninput="if(this.value<0)this.value=0">
                            </div>
                        </div>

                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 150px;">
                                <label for="comExperience">Years in Business</label>
                                <input type="number" id="comExperience" placeholder="e.g. 10" min="0" oninput="if(this.value<0)this.value=0">
                            </div>
                        </div>

                        <div class="input-group" style="width: 100%;">
                            <label>Works You Do / Specialist Services</label>
                            <div style="display: flex; gap: 8px;">
                                <input type="text" id="comWorkInput" placeholder="e.g. Industrial HVAC, Solar" style="flex: 1;">
                                <button type="button" class="btn btn-outline" id="comAddWorkBtn" style="padding: 0 15px; height: 50px; border-radius: 8px;">Add</button>
                            </div>
                            <div id="comWorksList" style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px;"></div>
                        </div>

                        <div class="input-group" style="width: 100%;">
                            <label>Specialist Services (Commercial) *</label>
                            <p style="font-size: 0.8rem; color: #64748b; margin-bottom: 8px;">Select the commercial/industrial categories your company specializes in.</p>
                            <div id="comServiceList" class="service-selection-box">
                                <!-- Dynamic Services injected here -->
                            </div>
                        </div>

                        <div class="input-group">
                            <label for="comTrademarkYes">Have a Trademark?</label>
                            <select id="comTrademarkYes" onchange="toggleTrademark()">
                                <option value="No">No</option>
                                <option value="Yes">Yes</option>
                            </select>
                        </div>
                        <div class="input-group" id="comTrademarkDetailsGroup" style="display: none;">
                            <label for="comTrademarkDetails">Trademark Details / File</label>
                            <input type="text" id="comTrademarkDetails" placeholder="Trademark No. or Name">
                        </div>

                        <div class="input-group">
                            <label for="comLicenses">Licenses/Certificates Details</label>
                            <input type="text" id="comLicenses" placeholder="ISO 9001, Trade License, etc.">
                        </div>

                        <div class="input-group">
                            <label for="comLogo">Upload Company Logo / Photo (JPG, PNG)</label>
                            <input type="file" id="comLogo" accept=".jpg, .jpeg, .png">
                            <span class="error-msg" id="comLogoError"></span>
                        </div>
                    </div>

                    <!-- ============================================== -->
                    <!--              HOSPITALITY SECTION               -->
                    <!-- ============================================== -->
                    <div id="hospitalitySection" class="dynamic-section">
                        <h3 style="margin: 1.5rem 0 1rem; border-bottom: 2px solid #f0f0f0; padding-bottom: 0.5rem;">Hospitality Details</h3>
                        <p style="font-size: 0.85rem; color: #636e72; margin-bottom: 1rem;">Join to help people who are unwilling to do their work or have health operations needing support.</p>
                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 250px;">
                                <label for="hospName">Full Name</label>
                                <input type="text" id="hospName" placeholder="Full Name">
                                <span class="error-msg" id="hospNameError"></span>
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 250px;">
                                <label for="hospEmail">Email</label>
                                <input type="email" id="hospEmail" placeholder="Email Address">
                                <span class="error-msg" id="hospEmailError"></span>
                            </div>
                        </div>

                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 200px;">
                                <label for="hospPhone">Phone Number</label>
                                <input type="tel" id="hospPhone" placeholder="Phone Number">
                                <span class="error-msg" id="hospPhoneError"></span>
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 200px;">
                                <label for="hospWhatsapp">WhatsApp Number</label>
                                <input type="tel" id="hospWhatsapp" placeholder="WhatsApp">
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 150px;">
                                <label for="hospExperience">Experience (Years)</label>
                                <input type="number" id="hospExperience" placeholder="e.g. 3" min="0" oninput="if(this.value<0)this.value=0">
                            </div>
                        </div>

                        <div class="input-group" style="width: 100%;">
                            <label>Care & Assistance Services (Hospitality) *</label>
                            <p style="font-size: 0.8rem; color: #64748b; margin-bottom: 8px;">Select the hospitality and patient care services you can provide.</p>
                            <div id="hospServiceList" class="service-selection-box">
                                <!-- Dynamic Services injected here -->
                            </div>
                        </div>

                        <div class="input-group" style="width: 100%;">
                            <label>Other Specialized Care Skills (Optional)</label>
                            <div style="display: flex; gap: 8px;">
                                <input type="text" id="hospWorkInput" placeholder="e.g. Nursing, Event Management" style="flex: 1;">
                                <button type="button" class="btn btn-outline" id="hospAddWorkBtn" style="padding: 0 15px; height: 50px; border-radius: 8px;">Add</button>
                            </div>
                            <div id="hospWorksList" style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px;"></div>
                        </div>

                        <h4 style="margin: 1rem 0 0.5rem;">Personal Documents</h4>
                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 200px;">
                                <label for="hospIdType">Identity Proof</label>
                                <select id="hospIdType" onchange="toggleIdFields('hosp')">
                                    <option value="">-- Select ID --</option>
                                    <option value="PAN Card">PAN Card</option>
                                    <option value="Aadhar Card">Aadhar Card</option>
                                </select>
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 200px; display: none;" id="hospIdNumGroup">
                                <label for="hospIdNum" id="hospIdNumLabel">ID Number</label>
                                <input type="text" id="hospIdNum" placeholder="Enter ID Number">
                            </div>
                        </div>
                        <div class="input-group" style="display: none;" id="hospIdUploadGroup">
                            <label for="hospIdFile" id="hospIdFileLabel">Upload ID Document (JPG, PNG)</label>
                            <input type="file" id="hospIdFile" accept=".jpg, .jpeg, .png">
                        </div>
                        <div class="input-group">
                            <label for="hospPhoto">Passport Size Profile Photo (JPG, PNG)</label>
                            <input type="file" id="hospPhoto" accept=".jpg, .jpeg, .png">
                            <span class="error-msg" id="hospPhotoError"></span>
                        </div>
                    </div>

                        <!-- Registration Password -->
                        <div style="margin-top: 1.5rem; border-top: 1px solid #edeff2; padding-top: 1.5rem;">
                            <h4 style="margin-bottom: 1rem; color: var(--blue);"><i class="fas fa-lock"></i> Set Account Security</h4>
                            <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                                <div class="input-group" style="flex: 1; min-width: 200px;">
                                    <label for="signupPassword">Create Password *</label>
                                    <input type="password" id="signupPassword" placeholder="Minimum 6 characters" required>
                                    <span class="error-msg" id="signupPasswordError"></span>
                                </div>
                                <div class="input-group" style="flex: 1; min-width: 200px;">
                                    <label for="confirmPassword">Confirm Password *</label>
                                    <input type="password" id="confirmPassword" placeholder="Repeat password" required>
                                    <span class="error-msg" id="confirmPasswordError"></span>
                                </div>
                            </div>
                        </div>

                        <!-- Subscription Selection & QR Payment -->
                        <div class="subscription-panel" style="margin-top: 2rem; border: 1.5px dashed var(--pink); padding: 1.5rem; border-radius: 12px; background: rgba(255, 46, 99, 0.05);">
                            <h3 style="color: var(--pink); margin-bottom: 1rem; font-size: 1.1rem;"><i class="fas fa-crown"></i> Select Registration Plan</h3>
                            <div style="display: flex; gap: 15px; margin-bottom: 1.5rem;">
                                <label style="flex: 1; cursor: pointer;">
                                    <input type="radio" name="subPlan" value="6months" class="plan-radio" style="display: none;">
                                    <div class="plan-card">
                                        <div style="font-size: 1.4rem; font-weight: 800; color: var(--pink);">₹49</div>
                                        <div style="font-size: 0.8rem; font-weight: 600; color: #64748b;">6 MONTHS</div>
                                    </div>
                                </label>
                                <label style="flex: 1; cursor: pointer;">
                                    <input type="radio" name="subPlan" value="1year" class="plan-radio" style="display: none;">
                                    <div class="plan-card">
                                        <div style="font-size: 1.4rem; font-weight: 800; color: var(--pink);">₹99</div>
                                        <div style="font-size: 0.8rem; font-weight: 600; color: #64748b;">1 YEAR</div>
                                    </div>
                                </label>
                            </div>

                            <div id="paymentArea" style="display: none; border-top: 1px solid rgba(255,46,99,0.1); padding-top: 1.5rem;">
                                <p style="font-weight: 600; margin-bottom: 10px; font-size: 0.9rem;">Select Payment Method:</p>
                                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 20px;">
                                    <button type="button" class="method-btn" onclick="payViaUPI('phonepe')">
                                        <img src="https://img.icons8.com/color/48/phone-pe.png" width="24"> PhonePe
                                    </button>
                                    <button type="button" class="method-btn" onclick="payViaUPI('gpay')">
                                        <img src="https://img.icons8.com/color/48/google-pay.png" width="24"> GPay
                                    </button>
                                    <button type="button" class="method-btn" onclick="payViaUPI('paytm')">
                                        <img src="https://img.icons8.com/color/48/paytm.png" width="24"> Paytm
                                    </button>
                                    <button type="button" class="method-btn" onclick="payViaUPI('navi')">
                                        <i class="fas fa-university" style="color:#FF5722"></i> Navi
                                    </button>
                                </div>

                                <div id="paymentInstructions" style="text-align: center; background: rgba(255, 46, 99, 0.05); padding: 20px; border-radius: 15px; border: 1px dashed var(--pink); margin-bottom: 1.5rem;">
                                    <p style="font-size: 0.9rem; color: #1e293b; margin-bottom: 15px; font-weight: 600;">
                                        <i class="fas fa-info-circle"></i> Once payment is done, click the button below to notify Admin & confirm your registration.
                                    </p>
                                    <button type="button" class="btn btn-pink" style="width: 100%; font-size: 1rem; padding: 14px; box-shadow: 0 4px 15px rgba(255,46,99,0.2);" onclick="notifyPaymentCompleted()">
                                        <i class="fas fa-check-double"></i> I've Completed the Payment
                                    </button>
                                </div>
                                
                            <div id="verificationStatus" style="margin-top: 15px; padding: 15px; border-radius: 12px; font-size: 0.9rem; font-weight: 600; text-align: center; display: none; border: 1px solid transparent; transition: all 0.3s ease;"></div>
                            </div>
                        </div>

                        <div class="button-row" style="margin-top: 1.5rem;">
                            <button type="submit" id="regProfessionalBtn" class="btn btn-pink" disabled style="width: 100%; opacity: 0.5; cursor: not-allowed; margin-bottom: 10px;">Register Professional</button>
                            <button type="button" class="btn btn-outline" style="width: 100%;" onclick="window.location.href='main-login.html'">Login Instead</button>
                        </div>
                    </div>

                    <div style="margin-top: 1.5rem;">
                        <button type="button" class="btn btn-outline" style="width: 100%; border-radius: 10px;" onclick="window.location.href='index.html'">← Back to Portal</button>
                    </div>
                </form>
            </div>
        </section>

        <!-- ID Card Hover Modal -->
        <div class="id-modal-overlay" id="idModalOverlay">
            <div class="id-card-container">
                <button class="modal-close" onclick="document.getElementById('idModalOverlay').style.display='none'"><i class="fas fa-times"></i></button>
                <div class="id-card-header">
                    Ujwal Global Engineering Services
                    <div class="id-card-logo-container">
                        <img src="assets/logo.png" class="id-card-logo" alt="Logo">
                    </div>
                </div>
                <!-- Dynamic Content injected here by JS -->
                <div class="id-card-content-body">
                    <img src="https://via.placeholder.com/150" class="id-card-photo" id="idPhotoPreview" alt="Profile">
                    <div class="id-card-name" id="idNamePreview">-</div>
                    <div class="id-card-subtext" id="idSubtextPreview">-</div>
                    <div class="id-card-id" id="idNumPreview">ID: 000000</div>
                    <p style="font-size: 0.8rem; color:#a4b0be; margin-top: 10px;">Official UGES Authorized Partner</p>
                    <button type="button" class="btn btn-pink" style="margin-top: 20px; width: 100%; border-radius: 8px; font-weight: 500;" id="engineerLoginBtn">Proceed to Login</button>
                </div>
            </div>
        </div>

        <footer style="margin-top: auto;">
            <div class="footer-content">
                <div class="footer-section footer-brand">
                    <div class="footer-logo-text">
                        <img src="assets/logo.png" alt="UGES">
                        <span>UGES</span>
                    </div>
                    <p>PRECISION. SCALABILITY. EXCELLENCE. Bridging the gap between users and engineering.</p>
                </div>
                
                <div class="footer-section footer-contact">
                    <h3>Contact Us</h3>
                    <p><i class="fas fa-envelope"></i> <a href="mailto:uges24.7customerssupport@gmail.com">uges24.7customerssupport@gmail.com</a></p>
                    <p><i class="fas fa-map-marker-alt"></i> 1-28, Keerthirayuni Gudem, Chandrala, Mylavaram, Krishna District – 521230, Andhra Pradesh, India</p>
                </div>
                
                <div class="footer-section footer-social">
                    <h3>Follow Us</h3>
                    <div class="social-links">
                        <a href="https://www.facebook.com/share/1bjsV27gtU/" target="_blank"><i class="fab fa-facebook-f"></i></a>
                        <a href="https://x.com/ujwal24883" target="_blank"><i class="fab fa-x-twitter"></i></a>
                        <a href="https://www.instagram.com/uges.2224?utm_source=qr&igsh=bXQybTF4bmMzMThs" target="_blank"><i class="fab fa-instagram"></i></a>
                        <a href="https://www.linkedin.com/in/ujwal-borra-257131317?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank"><i class="fab fa-linkedin-in"></i></a>
                        <a href="https://youtube.com/@uges.2224?si=MRIBSp_SHrb0wROQ" target="_blank" title="YouTube"><i class="fab fa-youtube"></i></a>
                        <a href="https://wa.me/919346686110" target="_blank" title="WhatsApp"><i class="fab fa-whatsapp"></i></a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 UJWAL GLOBAL ENGINEERING SERVICES. All rights reserved.</p>
            </div>
        </footer>

        <div id="notificationArea" class="notification-container"></div>
    </div>

    <script type="module" src="js/script.js"></script>
    <script>
        // Prefill login toggle
        if(document.getElementById('engineerLoginBtn')) {
            document.getElementById('engineerLoginBtn').addEventListener('click', function() {
                const rawIdText = document.getElementById('idNumPreview').textContent;
                const id = rawIdText.replace('ID: ', '').trim();
                sessionStorage.setItem('prefilled_id', id);
                sessionStorage.setItem('prefilled_role', 'engineer');
                window.location.href = 'main-login.html';
            });
        }

        document.getElementById('engineerDomain').addEventListener('change', function() {
            document.querySelectorAll('.dynamic-section').forEach(el => el.classList.remove('active'));
            
            const val = this.value;
            if (val === 'residential') {
                document.getElementById('residentialSection').classList.add('active');
                populateServices('residential');
            } else if (val === 'commercial') {
                document.getElementById('commercialSection').classList.add('active');
                populateServices('commercial');
            } else if (val === 'hospitality') {
                document.getElementById('hospitalitySection').classList.add('active');
                populateServices('hospitality');
            }
        });

        function populateServices(domain) {
            let containerId = '';
            if (domain === 'residential') containerId = 'resServiceList';
            else if (domain === 'commercial') containerId = 'comServiceList';
            else if (domain === 'hospitality') containerId = 'hospServiceList';

            const container = document.getElementById(containerId);
            if(!container) return;
            container.innerHTML = '';
            
            const domainData = servicesData[domain];
            domainData.categories.forEach(cat => {
                const header = document.createElement('div');
                header.className = 'service-cat-header';
                header.innerHTML = `<i class="${cat.icon || 'fas fa-cog'}"></i> ${cat.name}`;
                container.appendChild(header);
                
                cat.subcategories.forEach(sub => {
                    const label = document.createElement('label');
                    label.className = 'service-opt';
                    label.innerHTML = `
                        <input type="checkbox" name="engineerServiceCodes" value="${sub.code}">
                        <span>${sub.name}</span>
                        <span style="margin-left: auto;" class="service-code-tag">${sub.code}</span>
                    `;
                    container.appendChild(label);
                });
            });
        }

        document.addEventListener('change', (e) => {
            if (e.target.classList.contains('plan-radio')) {
                document.getElementById('paymentArea').style.display = 'block';
            }
        });
    </script>

    <style>
        .plan-card {
            border: 2.5px solid #edeff2;
            padding: 18px;
            border-radius: 12px;
            text-align: center;
            transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            background: #fff;
            position: relative;
            cursor: pointer;
        }
        .plan-radio:checked + .plan-card {
            border-color: var(--pink);
            background: rgba(255, 46, 99, 0.05);
            transform: translateY(-5px);
            box-shadow: 0 10px 20px rgba(255, 46, 99, 0.15);
        }
        .plan-radio:checked + .plan-card::after {
            content: '\f058';
            font-family: 'Font Awesome 6 Free';
            font-weight: 900;
            position: absolute;
            top: -10px;
            right: -10px;
            background: var(--pink);
            color: #fff;
            width: 25px;
            height: 25px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.8rem;
        }
        .method-btn {
            background: #fff;
            border: 1px solid #e2e8f0;
            padding: 12px;
            border-radius: 10px;
            cursor: pointer;
            font-weight: 600;
            color: #1e293b;
            transition: 0.3s;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
        }
        .method-btn:hover {
            border-color: var(--pink);
            background: rgba(255, 46, 99, 0.02);
            color: var(--pink);
        }
    </style>

    <script>

        // Compression Utility
        async function compressImage(file, maxWidth = 800, maxHeight = 800, quality = 0.7) {
            return new Promise((resolve) => {
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = (event) => {
                    const img = new Image();
                    img.src = event.target.result;
                    img.onload = () => {
                        const canvas = document.createElement('canvas');
                        let width = img.width;
                        let height = img.height;
                        if (width > height) {
                            if (width > maxWidth) {
                                height *= maxWidth / width;
                                width = maxWidth;
                            }
                        } else {
                            if (height > maxHeight) {
                                width *= maxHeight / height;
                                height = maxHeight;
                            }
                        }
                        canvas.width = width;
                        canvas.height = height;
                        const ctx = canvas.getContext('2d');
                        ctx.drawImage(img, 0, 0, width, height);
                        resolve(canvas.toDataURL('image/jpeg', quality));
                    };
                };
            });
        }

        // Registration & Payment Logic
        // Registration & Payment Logic
        let currentRequestId = sessionStorage.getItem('pending_registration_id') || null;

        // Auto-restart listener if request ID exists
        if (currentRequestId) {
            console.log("Recovered pending registration ID:", currentRequestId);
            setTimeout(() => {
                startPaymentListener(currentRequestId);
            }, 2000); // Wait for Firebase script to be available via dynamic imports inside listener
        }

        async function startPaymentListener(id) {
            try {
                const { getFirestore, doc, onSnapshot } = await import("https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js");
                const { getApp } = await import("https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js");
                const db = getFirestore(getApp());
                
                const statusEl = document.getElementById('verificationStatus');
                if(statusEl) {
                    statusEl.style.display = 'block';
                    statusEl.style.background = 'rgba(230, 126, 34, 0.1)';
                    statusEl.style.color = '#e67e22';
                    statusEl.innerText = "Resuming payment verification... please wait.";
                }

                onSnapshot(doc(db, "verification_requests", id), (snap) => {
                    const data = snap.data();
                    if(!data) return;
                    
                    const status = data.status;
                    console.log("Real-time Status Update:", status);
                    const regBtn = document.getElementById('regProfessionalBtn');
                    
                    if (status === 'completed') {
                        regBtn.disabled = false;
                        regBtn.style.opacity = '1';
                        regBtn.style.cursor = 'pointer';
                        regBtn.className = 'btn btn-pink pulse-animation';
                        regBtn.innerHTML = 'Register Professional (NOW ACTIVE) <i class="fas fa-check-circle"></i>';
                        
                        if(statusEl) {
                            statusEl.style.background = 'rgba(34, 197, 94, 0.1)';
                            statusEl.style.color = '#22c55e';
                            statusEl.style.border = '1px solid var(--green)';
                            statusEl.innerText = "ADMIN APPROVED: Your registration is now authorized. Click the button below!";
                        }
                    } else {
                        regBtn.disabled = true;
                        regBtn.style.opacity = '0.5';
                        regBtn.style.cursor = 'not-allowed';
                        regBtn.innerHTML = 'Register Professional (Waiting for Admin...)';
                        if(statusEl) {
                            statusEl.innerText = "Audit Pending: Admin is reviewing your payment.";
                        }
                    }
                });
            } catch(e) { console.error("Listener failed:", e); }
        }

        window.payViaUPI = (method) => {
            console.log("UPI Method Triggered:", method);
            
            const planSelector = document.querySelector('input[name="subPlan"]:checked');
            if (!planSelector) { 
                alert("Please select a registration plan (₹49 or ₹99) first."); 
                return; 
            }
            
            const plan = planSelector.value;
            const rawAmount = (plan === '1year') ? 99 : 49;
            const amount = parseFloat(rawAmount).toFixed(2);
            
            const upiIds = {
                phonepe: '7989141037-2@ibl',
                navi: '7989141037@naviaxis',
                paytm: '7989141037@ptyes',
                gpay: 'ujwalborra2224@okaxis'
            };

            const upiId = upiIds[method];
            if (!upiId) { 
                alert("Payment method error. Using default UGES ID."); 
                return; 
            }

            const payeeName = "UGES";
            const transactionNote = `UGES SUBSCRIPTION - ${plan.toUpperCase()}`;
            
            // Standard UPI Deep link construction
            const upiUri = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&am=${amount}&cu=INR&tn=${encodeURIComponent(transactionNote)}`;
            
            console.log("Constructed URI:", upiUri);
            
            // User feedback before redirection
            alert(`Redirecting you to ${method.toUpperCase()} for ₹${amount}. If the app doesn't open, please make sure it's installed.`);

            try {
                // Redirection attempt
                window.location.assign(upiUri);
                
                // Show completion instructions
                const instructions = document.getElementById('paymentInstructions');
                if(instructions) instructions.style.display = 'block';
                
            } catch (err) {
                console.error("Redirection failed:", err);
                alert("Error opening app. Please pay manually to: " + upiId);
            }
        };

        window.notifyPaymentCompleted = async () => {
            const domain = document.getElementById('engineerDomain').value;
            const plan = document.querySelector('input[name="subPlan"]:checked')?.value;
            
            if (!domain) { alert("Please select a domain category."); return; }
            if (!plan) { alert("Please select a subscription plan."); return; }
            
            try {
                const { getFirestore, collection, doc, setDoc } = await import("https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js");
                const { getApp } = await import("https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js");
                const db = getFirestore(getApp());

                const phoneInputId = domain === 'residential' ? 'resPhone' : (domain === 'commercial' ? 'comPersonalContact' : 'hospPhone');
                const nameInputId = domain === 'residential' ? 'resName' : (domain === 'commercial' ? 'comCompany' : 'hospName');
                
                const phone = document.getElementById(phoneInputId).value;
                const name = document.getElementById(nameInputId).value;

                if(!name || !phone) { alert("Please fill your basic profile details (Name/Phone) before payment."); return; }

                // 1. Generate ID Client-Side to avoid popup blocker after await
                const newDocRef = doc(collection(db, "verification_requests"));
                currentRequestId = newDocRef.id;
                sessionStorage.setItem('pending_registration_id', currentRequestId);

                const reqData = {
                    name, phone, domain, plan,
                    status: 'pending',
                    timestamp: new Date().toISOString()
                };

                // 2. Open WhatsApp IMMEDIATELY before the await call
                const verifyUrl = `${window.location.origin}/admin-verify.html?type=registration&id=${currentRequestId}`;
                const planLabel = plan === '1year' ? '1 YEAR (₹99)' : '6 MONTHS (₹49)';
                const waMsg = `*UGES ENGINEER REGISTRATION*
Name: ${name}
Phone: ${phone}
Plan: ${planLabel}
Domain: ${domain.toUpperCase()}
-----------------------------
*ACTION:* I have completed my payment. Please confirm my registration.
*Payment Screenshot:* [Attached Below]

*ADMIN VERIFICATION LINK:* ${verifyUrl}`;

                window.open(`https://wa.me/919346686110?text=${encodeURIComponent(waMsg)}`, '_blank');

                // 3. Save to Firestore in background
                setDoc(newDocRef, reqData).then(() => {
                    console.log("Verification request saved. ID:", currentRequestId);
                    startPaymentListener(currentRequestId);
                }).catch(err => {
                    console.error("Failed to save request:", err);
                    alert("System busy. Please click Payment Completed again.");
                });

            } catch(e) { console.error(e); alert("Network error. Please try again."); }
        };

        // The Register button is now type="submit" and will naturally trigger the
        // engineerSignupForm submit listener in script.js when unlocked.

        function toggleIdFields(prefix) {
            const select = document.getElementById(prefix + 'IdType');
            const numGroup = document.getElementById(prefix + 'IdNumGroup');
            const fileGroup = document.getElementById(prefix + 'IdUploadGroup');
            const numLabel = document.getElementById(prefix + 'IdNumLabel');
            const fileLabel = document.getElementById(prefix + 'IdFileLabel');

            if (select.value) {
                numGroup.style.display = 'block';
                fileGroup.style.display = 'block';
                numLabel.innerText = select.value + ' Number';
                fileLabel.innerText = 'Upload ' + select.value + ' (JPG, PNG)';
            } else {
                numGroup.style.display = 'none';
                fileGroup.style.display = 'none';
            }
        }

        function toggleTrademark() {
            const tm = document.getElementById('comTrademarkYes').value;
            document.getElementById('comTrademarkDetailsGroup').style.display = (tm === 'Yes') ? 'block' : 'none';
        }
    </script>
</body>
</html>

```

## Forgot Password (forgot-password.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UGES - Forgot Password</title>
    <link rel="stylesheet" href="css/styles.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet">
</head>
<body>
    <div class="main-wrapper">
        <section class="login-section">
            <div class="login-card">
                <div class="logo-container">
                    <img src="assets/logo.png" alt="UGES Logo" class="card-logo">
                </div>
                <h2>Reset Password</h2>
                <p style="text-align: center; font-size: 0.85rem; color: #636e72; margin-bottom: 2rem;">
                    Enter your registered phone number to receive a 6-digit OTP.
                </p>
                <form id="forgotPasswordForm" novalidate>
                    <div id="phoneSection">
                        <div class="input-group">
                            <label for="resetPhone">Phone Number</label>
                            <input type="tel" id="resetPhone" placeholder="Enter your registered phone number" required>
                            <span class="error-msg" id="resetPhoneError"></span>
                        </div>
                        <div class="button-row">
                            <button type="submit" id="sendOtpBtn" class="btn btn-pink">Send OTP</button>
                        </div>
                    </div>

                    <div id="otpSection" style="display: none; margin-top: 1.5rem;">
                        <div class="input-group">
                            <label for="otpInput">Enter 6-Digit OTP</label>
                            <input type="text" id="otpInput" placeholder="Enter OTP" maxlength="6" required>
                            <span class="error-msg" id="otpError"></span>
                        </div>
                        <div class="button-row">
                            <button type="button" id="verifyOtpBtn" class="btn btn-pink">Verify OTP</button>
                        </div>
                    </div>

                    <div class="forgot-link" style="text-align: center; margin-top: 1.5rem;">
                        <a href="main-login.html">Back to Login</a>
                    </div>
                    <div style="margin-top: 1.5rem;">
                        <button type="button" class="btn btn-outline" style="width: 100%; border-radius: 10px;" onclick="window.location.href='index.html'">← Back to Portal</button>
                    </div>
                </form>
            </div>
        </section>

        <footer>
            <div class="footer-content">
                <div class="footer-info">
                    <p>&copy; 2026 Ujwal Global Engineering Services. All rights reserved.</p>
                    <p>Contact: <a href="mailto:uges24.7customerssupport@gmail.com">uges24.7customerssupport@gmail.com</a></p>
                </div>
                <div class="footer-social">
                    <a href="https://instagram.com/uges" target="_blank" class="social-icon">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" alt="Instagram">
                    </a>
                </div>
            </div>
        </footer>

        <div id="notificationArea" class="notification-container"></div>
    </div>

    <script type="module" src="js/script.js"></script>
</body>
</html>

```

## Home (home.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UGES | Elevate Your World</title>
    <!-- Versioning CSS to bypass browser cache -->
    <link rel="stylesheet" href="css/styles.css">
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>
<body class="landing-body">

    <!-- Abstract Glow Effects -->
    <div class="glow-orb"></div>

    <!-- Navbar -->
    <nav class="navbar">
        <div class="nav-left" onclick="openAboutView(event)" style="cursor: pointer;">
            <img src="assets/logo.png" alt="UGES Logo" class="nav-logo">
            <span class="nav-title">UGES</span>
        </div>
        
        <div class="nav-center desktop-search desktop-exclusive-search">
            <div class="search-container">
                <i class="fas fa-search search-icon"></i>
                <input type="text" id="globalSearch" data-lang="search_ph" placeholder="Search services (e.g., AC repair)..." autocomplete="off">
                <div class="search-results-dropdown" id="searchResultsDropdown"></div>
            </div>
        </div>

        <div class="nav-right desktop-menu">
            <a href="#services" class="nav-link" data-lang="nav_services" onclick="showHomeView(event)">Services</a>
            <a href="javascript:void(0)" class="nav-link" data-lang="nav_about" onclick="openAboutView(event)">About Us</a>
            <a href="javascript:void(0)" class="nav-link" data-lang="nav_history" onclick="protectedNavigation('customer-dashboard.html#history')">History</a>
            <a href="javascript:void(0)" class="nav-link" data-lang="nav_profile" onclick="protectedNavigation('customer-dashboard.html#profile')">Profile</a>
            <a href="javascript:void(0)" class="nav-link" data-lang="nav_settings" onclick="openSettingsModal()">Settings</a>
        </div>

        <div class="nav-right mobile-menu">
            <button class="search-toggle-mobile" onclick="toggleMobileSearch()">
                <i class="fas fa-search"></i>
            </button>
            <button class="hamburger" onclick="toggleMobileMenu()">
                <i class="fas fa-bars"></i>
            </button>

            <!-- Mobile Search Bar Overlay -->
            <div class="mobile-search-bar" id="mobileSearchBar">
                <div class="search-container">
                    <i class="fas fa-search search-icon"></i>
                    <input type="text" id="globalSearchMobile" data-lang="search_ph" placeholder="Search for any service..." autocomplete="off">
                    <button class="close-search-btn" onclick="toggleMobileSearch()">
                        <i class="fas fa-times"></i>
                    </button>
                    <div class="search-results-dropdown" id="searchResultsDropdownMobile"></div>
                </div>
            </div>

            <div class="dropdown-sidebar" id="mobileDropdown">
                <button class="close-btn" onclick="toggleMobileMenu()"><i class="fas fa-times"></i></button>
                <div class="sidebar-content">
                    <a href="#services" class="mobile-link" data-lang="nav_services" onclick="toggleMobileMenu(); showHomeView(event)">Services</a>
                    <a href="javascript:void(0)" class="mobile-link" data-lang="nav_about" onclick="toggleMobileMenu(); openAboutView(event)">About Us</a>
                    <a href="javascript:void(0)" class="mobile-link" data-lang="nav_history" onclick="toggleMobileMenu(); protectedNavigation('customer-dashboard.html#history')">History</a>
                    <a href="javascript:void(0)" class="mobile-link" data-lang="nav_profile" onclick="toggleMobileMenu(); protectedNavigation('customer-dashboard.html#profile')">Profile</a>
                    <a href="javascript:void(0)" class="mobile-link" data-lang="nav_settings" onclick="toggleMobileMenu(); openSettingsModal()">Settings</a>
                </div>
            </div>
        </div>
    </nav>

    <!-- Hero / Showcase Section -->
    <main class="landing-main" id="services">
        <div id="homeView">
            <div class="hero-split-layout animated fadeIn">
                <!-- Center Left: Service Selection -->
                <div class="hero-left">
                    <div class="services-vertical-grid">
                        <div class="service-card theme--residential" onclick="openCategoryView('residential')">
                            <div class="service-icon">
                                <img src="https://img.icons8.com/fluency/96/home.png" class="icons8-img" alt="Res">
                            </div>
                            <div class="card-text">
                                <h3 data-lang="hero_res">Residential Engg Services</h3>
                                <p data-lang="hero_res_p">Expert Engineering for Your Luxury Living</p>
                            </div>
                        </div>
                        <div class="service-card theme--commercial" onclick="openCategoryView('commercial')">
                            <div class="service-icon">
                                <img src="https://img.icons8.com/fluency/96/building.png" class="icons8-img" alt="Com">
                            </div>
                            <div class="card-text">
                                <h3 data-lang="hero_com">Commercial Engg Services</h3>
                                <p data-lang="hero_com_p">Scalable Excellence for Your Business Hub</p>
                            </div>
                        </div>
                        <div class="service-card theme--hospitality" onclick="openCategoryView('hospitality')">
                            <div class="service-icon">
                                <img src="https://img.icons8.com/fluency/96/heart-with-pulse.png" class="icons8-img" alt="Hosp">
                            </div>
                            <div class="card-text">
                                <h3 data-lang="hero_hosp">Assisted Living</h3>
                                <p data-lang="hero_hosp_p">Caring Solutions for Enhanced Mobility</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Center Right: Image Collage -->
                <div class="hero-right">
                    <div class="image-collage">
                        <div class="c-item c-1"><img src="assets/collage-5.jpg" alt="Interior"></div>
                        <div class="c-item c-2"><img src="assets/collage-4.jpg" alt="Civil"></div>
                        <div class="c-item c-3"><img src="assets/collage-3.jpg" alt="Cleaning"></div>
                        <div class="c-item c-4"><img src="assets/collage-2.jpg" alt="Electronics"></div>
                        <div class="c-item c-5"><img src="assets/collage-1.jpg" alt="Electrical"></div>
                    </div>
                </div>
            </div>

            <!-- Partner & Industries Section -->
            <section class="industries-section animated fadeInUp" style="padding: 60px 5%; background: rgba(255,255,255,0.02);">
                <div class="common-title-area" style="margin-bottom: 40px; opacity: 1; transform: none;">
                    <h2 class="common-main-title">Business & Local Services</h2>
                    <p style="color: var(--secondary-text); margin-top: 10px;">Connect with verified local suppliers and dealers across various sectors.</p>
                </div>

                <div class="industries-grid">
                    <!-- Categories -->
                    <div class="industry-card theme--residential" onclick="window.location.href='partner-explorer.html?cat=Cook/Chef'">
                        <i class="fas fa-utensils"></i><span>Cook/Chef</span>
                    </div>
                    <div class="industry-card theme--commercial" onclick="window.location.href='partner-explorer.html?cat=Herbals'">
                        <i class="fas fa-leaf"></i><span>Herbals</span>
                    </div>
                    <div class="industry-card theme--hospitality" onclick="window.location.href='partner-explorer.html?cat=Medical(Human\'s/ Vitanary)'">
                        <i class="fas fa-hand-holding-medical"></i><span>Medical</span>
                    </div>
                    <div class="industry-card theme--supplier" onclick="window.location.href='partner-explorer.html?cat=Fashion'">
                        <i class="fas fa-tshirt"></i><span>Fashion</span>
                    </div>
                    <div class="industry-card theme--residential" onclick="window.location.href='partner-explorer.html?cat=Foods'">
                        <i class="fas fa-hamburger"></i><span>Foods</span>
                    </div>
                    <div class="industry-card theme--commercial" onclick="window.location.href='partner-explorer.html?cat=Cabs'">
                        <i class="fas fa-taxi"></i><span>Cabs</span>
                    </div>
                    <div class="industry-card theme--hospitality" onclick="window.location.href='partner-explorer.html?cat=Electricals'">
                        <i class="fas fa-bolt"></i><span>Electricals</span>
                    </div>
                    <div class="industry-card theme--supplier" onclick="window.location.href='partner-explorer.html?cat=Electronics'">
                        <i class="fas fa-plug"></i><span>Electronics</span>
                    </div>
                    <div class="industry-card theme--residential" onclick="window.location.href='partner-explorer.html?cat=Cleaning service'">
                        <i class="fas fa-broom"></i><span>Cleaning service</span>
                    </div>
                    <div class="industry-card theme--commercial" onclick="window.location.href='partner-explorer.html?cat=Furniture'">
                        <i class="fas fa-couch"></i><span>Furniture</span>
                    </div>
                    <div class="industry-card theme--hospitality" onclick="window.location.href='partner-explorer.html?cat=Beauty'">
                        <i class="fas fa-magic"></i><span>Beauty</span>
                    </div>
                    <div class="industry-card theme--supplier" onclick="window.location.href='partner-explorer.html?cat=Home decors'">
                        <i class="fas fa-home"></i><span>Home decors</span>
                    </div>
                    <div class="industry-card theme--residential" onclick="window.location.href='partner-explorer.html?cat=Appliances'">
                        <i class="fas fa-blender"></i><span>Appliances</span>
                    </div>
                    <div class="industry-card theme--commercial" onclick="window.location.href='partner-explorer.html?cat=Auto accessories'">
                        <i class="fas fa-car-battery"></i><span>Auto accessories</span>
                    </div>
                    <div class="industry-card theme--hospitality" onclick="window.location.href='partner-explorer.html?cat=IT and digital services'">
                        <i class="fas fa-laptop-code"></i><span>IT/Digital Services</span>
                    </div>
                    <div class="industry-card theme--supplier" onclick="window.location.href='partner-explorer.html?cat=Digital marketing'">
                        <i class="fas fa-bullhorn"></i><span>Digital marketing</span>
                    </div>
                    <div class="industry-card theme--residential" onclick="window.location.href='partner-explorer.html?cat=Priest'">
                        <i class="fas fa-pray"></i><span>Priest</span>
                    </div>
                    <div class="industry-card theme--commercial" onclick="window.location.href='partner-explorer.html?cat=All type Transportation'">
                        <i class="fas fa-truck"></i><span>Transportation</span>
                    </div>
                    <div class="industry-card theme--hospitality" onclick="window.location.href='partner-explorer.html?cat=Toys'">
                        <i class="fas fa-gamepad"></i><span>Toys</span>
                    </div>
                    <div class="industry-card theme--supplier" onclick="window.location.href='partner-explorer.html?cat=Education'">
                        <i class="fas fa-graduation-cap"></i><span>Education</span>
                    </div>
                    <div class="industry-card theme--residential" onclick="window.location.href='partner-explorer.html?cat=Export and import'">
                        <i class="fas fa-ship"></i><span>Export & Import</span>
                    </div>
                    <div class="industry-card theme--commercial" onclick="window.location.href='partner-explorer.html?cat=Pre-crop booking facility (Agriculture)'">
                        <i class="fas fa-seedling"></i><span>Agriculture</span>
                    </div>
                    <div class="industry-card theme--hospitality" onclick="window.location.href='partner-explorer.html?cat=All types of Drones services'">
                        <i class="fas fa-helicopter"></i><span>Drones services</span>
                    </div>
                    <div class="industry-card theme--supplier" onclick="window.location.href='partner-explorer.html?cat=Computer couching'">
                        <i class="fas fa-desktop"></i><span>Computer Coaching</span>
                    </div>
                    <div class="industry-card theme--residential" onclick="window.location.href='partner-explorer.html?cat=Online tution facility'">
                        <i class="fas fa-user-graduate"></i><span>Online Tuition</span>
                    </div>
                    <div class="industry-card theme--commercial" onclick="window.location.href='partner-explorer.html?cat=Marriage bureaus'">
                        <i class="fas fa-ring"></i><span>Marriage bureaus</span>
                    </div>
                    <div class="industry-card theme--hospitality" onclick="window.location.href='partner-explorer.html?cat=Sports'">
                        <i class="fas fa-football-ball"></i><span>Sports</span>
                    </div>
                    <div class="industry-card theme--supplier" onclick="window.location.href='partner-explorer.html?cat=Dance'">
                        <i class="fas fa-music"></i><span>Dance</span>
                    </div>
                    <div class="industry-card theme--residential" onclick="window.location.href='partner-explorer.html?cat=Flower\'s market'">
                        <i class="fas fa-spa"></i><span>Flowers market</span>
                    </div>
                    <div class="industry-card theme--commercial" onclick="window.location.href='partner-explorer.html?cat=Construction raw material suppliers'">
                        <i class="fas fa-hard-hat"></i><span>Construction</span>
                    </div>
                    <div class="industry-card theme--hospitality" onclick="window.location.href='partner-explorer.html?cat=Pets'">
                        <i class="fas fa-paw"></i><span>Pets</span>
                    </div>
                    <div class="industry-card theme--supplier" onclick="window.location.href='partner-explorer.html?cat=Online Documentation service'">
                        <i class="fas fa-file-alt"></i><span>Documentation</span>
                    </div>

                    <!-- New Categories -->
                    <div class="industry-card theme--residential" onclick="window.location.href='partner-explorer.html?cat=Salons'">
                        <i class="fas fa-chair"></i><span>Salons</span>
                    </div>
                    <div class="industry-card theme--commercial" onclick="window.location.href='partner-explorer.html?cat=Tourism'">
                        <i class="fas fa-plane-departure"></i><span>Tourism</span>
                    </div>
                    <div class="industry-card theme--hospitality" onclick="window.location.href='partner-explorer.html?cat=Automobiles'">
                        <i class="fas fa-car"></i><span>Automobiles</span>
                    </div>
                    <div class="industry-card theme--supplier" onclick="window.location.href='partner-explorer.html?cat=Milk Dairy'">
                        <i class="fas fa-cow"></i><span>Milk Dairy</span>
                    </div>
                    <div class="industry-card theme--residential" onclick="window.location.href='partner-explorer.html?cat=Fertilizers'">
                        <i class="fas fa-seedling"></i><span>Fertilizers</span>
                    </div>
                    <div class="industry-card theme--commercial" onclick="window.location.href='partner-explorer.html?cat=Non-veg products'">
                        <i class="fas fa-drumstick-bite"></i><span>Non-veg products</span>
                    </div>
                    <div class="industry-card theme--hospitality" onclick="window.location.href='partner-explorer.html?cat=Vegetables'">
                        <i class="fas fa-carrot"></i><span>Vegetables</span>
                    </div>
                    <div class="industry-card theme--supplier" onclick="window.location.href='partner-explorer.html?cat=Event managers'">
                        <i class="fas fa-calendar-alt"></i><span>Event managers</span>
                    </div>
                    <div class="industry-card theme--residential" onclick="window.location.href='partner-explorer.html?cat=Consultancy'">
                        <i class="fas fa-user-tie"></i><span>Consultancy</span>
                    </div>
                    <div class="industry-card theme--commercial" onclick="window.location.href='partner-explorer.html?cat=Photography'">
                        <i class="fas fa-camera"></i><span>Photography</span>
                    </div>
                    <div class="industry-card theme--hospitality" onclick="window.location.href='partner-explorer.html?cat=Fruits'">
                        <i class="fas fa-apple-alt"></i><span>Fruits</span>
                    </div>
                    <div class="industry-card theme--supplier" onclick="window.location.href='partner-explorer.html?cat=Recycling materials'">
                        <i class="fas fa-recycle"></i><span>Recycling materials</span>
                    </div>
                </div>
            </section>

            <style>
                .industries-grid {
                    display: grid;
                    grid-template-columns: repeat(6, 1fr);
                    gap: 1.5rem;
                    width: 100%;
                }
                @media (max-width: 1024px) {
                    .industries-grid { grid-template-columns: repeat(4, 1fr); }
                }
                @media (max-width: 768px) {
                    .industries-grid { grid-template-columns: repeat(3, 1fr); }
                }
                @media (max-width: 480px) {
                    .industries-grid { grid-template-columns: repeat(2, 1fr); }
                }
                .industry-card i {
                    font-size: 2.2rem;
                    color: var(--pink);
                    transition: transform 0.3s;
                }
                .industry-card span {
                    font-weight: 600;
                    font-size: 0.95rem;
                    color: var(--text);
                }
                .industry-card:hover i {
                    transform: scale(1.15);
                }
                .industry-card { border-radius: 16px; padding: 25px 15px; text-align: center; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 15px; }
            </style>

            <!-- Minimalist Section Break (The 'Classic' Underline) -->
            <div class="minimal-divider-container">
                <div class="minimal-divider"></div>
            </div>

            <!-- Common Services (Compact Horizontal Scroll Grid) -->
            <section class="common-services-section">
                <div class="common-title-area">
                    <h2 class="common-main-title" data-lang="common_title">Common Services</h2>
                </div>
                
                <div class="common-scroll-wrapper">
                    <div class="common-horizontal-grid">
                        <!-- 1: Short Circuit -->
                        <div class="common-service-card theme--residential">
                            <div class="common-img-box">
                                <img src="assets/trending-short.png" alt="Short Circuit Repair">
                            </div>
                            <div class="common-info">
                                <h3>Wire Short Circuit</h3>
                                <p class="one-word-desc">SAFETY</p>
                                <button type="button" class="btn-common-book" data-lang="book_now" onclick="openServiceByName('Short circuit repair', event)">
                                    Book Now
                                </button>
                            </div>
                        </div>

                        <!-- 2: AC Deep Cleaning -->
                        <div class="common-service-card theme--commercial">
                            <div class="common-img-box">
                                <img src="assets/trending-ac.png" alt="AC Servicing">
                            </div>
                            <div class="common-info">
                                <h3>AC Deep Cleaning</h3>
                                <p class="one-word-desc">COMFORT</p>
                                <button type="button" class="btn-common-book" data-lang="book_now" onclick="openServiceByName('Air conditioner electrical repair', event)">
                                    Book Now
                                </button>
                            </div>
                        </div>

                        <!-- 3: Plumbing Leak -->
                        <div class="common-service-card theme--hospitality">
                            <div class="common-img-box">
                                <img src="assets/trending-plumbing.png" alt="Plumbing Leak Fix">
                            </div>
                            <div class="common-info">
                                <h3>Pipe Leak Fix</h3>
                                <p class="one-word-desc">PRECISION</p>
                                <button type="button" class="btn-common-book" data-lang="book_now" onclick="openServiceByName('Water leakage repair', event)">
                                    Book Now
                                </button>
                            </div>
                        </div>

                        <!-- 4: Fan Repair -->
                        <div class="common-service-card theme--supplier">
                            <div class="common-img-box">
                                <img src="assets/common-fan.png" alt="Fan Repair">
                            </div>
                            <div class="common-info">
                                <h3>Fan Motor Fix</h3>
                                <p class="one-word-desc">AIRFLOW</p>
                                <button type="button" class="btn-common-book" data-lang="book_now" onclick="openServiceByName('Ceiling fan repair', event)">
                                    Book Now
                                </button>
                            </div>
                        </div>

                        <!-- 5: Switch Replacement -->
                        <div class="common-service-card theme--residential">
                            <div class="common-img-box">
                                <img src="assets/common-switch.png" alt="Switch Fix">
                            </div>
                            <div class="common-info">
                                <h3>Switch Update</h3>
                                <p class="one-word-desc">EASE</p>
                                <button type="button" class="btn-common-book" data-lang="book_now" onclick="openServiceByName('Switch replacement', event)">
                                    Book Now
                                </button>
                            </div>
                        </div>

                        <!-- 6: Door Lock -->
                        <div class="common-service-card theme--commercial">
                            <div class="common-img-box">
                                <img src="assets/common-lock.png" alt="Lock Repair">
                            </div>
                            <div class="common-info">
                                <h3>Lock Repair</h3>
                                <p class="one-word-desc">SECURE</p>
                                <button type="button" class="btn-common-book" data-lang="book_now" onclick="openServiceByName('Door lock fitting', event)">
                                    Book Now
                                </button>
                            </div>
                        </div>

                        <!-- 7: Full Home Sanitization -->
                        <div class="common-service-card theme--hospitality">
                            <div class="common-img-box">
                                <img src="assets/collage-3.jpg" alt="Deep Cleaning">
                            </div>
                            <div class="common-info">
                                <h3>Home Deep Clean</h3>
                                <p class="one-word-desc">HYGIENE</p>
                                <button type="button" class="btn-common-book" data-lang="book_now" onclick="openServiceByName('Full house cleaning', event)">
                                    Book Now
                                </button>
                            </div>
                        </div>

                        <!-- 8: Wall Painting -->
                        <div class="common-service-card theme--supplier">
                            <div class="common-img-box">
                                <img src="assets/collage-5.jpg" alt="Interior">
                            </div>
                            <div class="common-info">
                                <h3>Wall Painting</h3>
                                <p class="one-word-desc">DESIGN</p>
                                <button type="button" class="btn-common-book" data-lang="book_now" onclick="openServiceByName('Interior repainting', event)">
                                    Book Now
                                </button>
                            </div>
                        </div>

                        <!-- 9: Civil Tile Repair -->
                        <div class="common-service-card theme--residential">
                            <div class="common-img-box">
                                <img src="assets/collage-4.jpg" alt="Civil">
                            </div>
                            <div class="common-info">
                                <h3>Tile Crack Fix</h3>
                                <p class="one-word-desc">REPAIR</p>
                                <button type="button" class="btn-common-book" data-lang="book_now" onclick="openServiceByName('Tile floor repair', event)">
                                    Book Now
                                </button>
                            </div>
                        </div>

                        <!-- 10: CCTV Maintenance -->
                        <div class="common-service-card theme--commercial">
                            <div class="common-img-box">
                                <img src="assets/collage-2.jpg" alt="CCTV">
                            </div>
                            <div class="common-info">
                                <h3>CCTV Checkup</h3>
                                <p class="one-word-desc">SECURITY</p>
                                <button type="button" class="btn-common-book" onclick="openServiceByName('CCTV cameras', event)">
                                    Book Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
        
        <div id="aboutView" style="display:none;">
            <div class="breadcrumbs-container">
                <div class="breadcrumbs">
                    <a href="#" onclick="showHomeView(event)"><i class="fas fa-home"></i> Home</a> <span class="separator">/</span> <span class="current">About Us</span>
                </div>
            </div>

            <div class="about-hero animated fadeIn">
                <img src="assets/logo.png" alt="UGES" class="about-hero-logo">
                <h1 class="about-hero-title">UJWAL GLOBAL ENGINEERING SERVICES LLP</h1>
                <p class="about-hero-subtitle">Registered Micro Enterprise (Udyam: UDYAM-AP-20-0095617) — Officially Startup India Recognized.</p>
            </div>

            <div class="about-grid">
                <!-- 1: Industrial Registration -->
                <div class="about-card overview-card theme--commercial animated slideIn">
                    <div class="about-icon-circle"><i class="fas fa-certificate"></i></div>
                    <h3>Registration Details</h3>
                    <div class="about-details">
                        <p><strong>Udyam Number:</strong> UDYAM-AP-20-0095617</p>
                        <p><strong>Classification:</strong> Micro Enterprise (2025–26)</p>
                        <p><strong>Major Activity:</strong> Services</p>
                        <p><strong>Social Category:</strong> General</p>
                        <p><strong>Reg. Date:</strong> 28/03/2026</p>
                    </div>
                </div>

                <!-- 2: Official Address -->
                <div class="about-card theme--residential animated slideIn" style="animation-delay: 0.1s;">
                    <div class="about-icon-circle"><i class="fas fa-map-marker-alt"></i></div>
                    <h3>Registered Office</h3>
                    <div class="about-details">
                        <p><strong>Principal Place of Business:</strong></p>
                        <p>1-28, Vijayawada Vissannapeta Road,</p>
                        <p>Keerthirayuni Gudem, NTR District,</p>
                        <p>Andhra Pradesh – 521230, India</p>
                    </div>
                </div>

                <!-- 3: Contact & Timeline -->
                <div class="about-card theme--hospitality animated slideIn" style="animation-delay: 0.2s;">
                    <div class="about-icon-circle"><i class="fas fa-phone-alt"></i></div>
                    <h3>Contact & Timeline</h3>
                    <div class="about-details">
                        <p><strong>Mobile:</strong> 7989141037</p>
                        <p><strong>Email:</strong> uges24.7customerssupport@gmail.com</p>
                        <p><strong>Incorporation:</strong> 19/03/2026</p>
                        <p><strong>GST Effective:</strong> 23/03/2026</p>
                    </div>
                </div>

                <!-- 4: Startup Certificate -->
                <div class="about-card startup-card theme--hospitality animated slideIn" style="animation-delay: 0.3s;">
                    <div class="startup-ribbon">STARTUP INDIA</div>
                    <div class="startup-header">
                        <img src="https://img.icons8.com/color/96/guarantee.png" alt="DPIIT Seal">
                        <div class="startup-title">
                            <h3>Govt. Recognized</h3>
                            <p>Dept. for Promotion of Industry and Internal Trade (DPIIT)</p>
                        </div>
                    </div>
                    <div class="certificate-body" style="grid-template-columns: 1fr 1fr;">
                        <div class="cert-item">
                            <span class="cert-label">Certificate No:</span>
                            <span class="cert-value">DIPP251407</span>
                        </div>
                        <div class="cert-item">
                            <span class="cert-label">Status:</span>
                            <span class="cert-value badge-status">Active</span>
                        </div>
                    </div>
                </div>

                <!-- 5: GST & Tax Compliance (New) -->
                <div class="about-card theme--commercial animated slideIn" style="animation-delay: 0.4s;">
                    <div class="about-icon-circle"><i class="fas fa-file-invoice"></i></div>
                    <h3>GST & Tax Compliance</h3>
                    <div class="about-details">
                        <p><strong>GSTIN:</strong> 37AAJFU3170C1Z9</p>
                        <p><strong>PAN:</strong> (As per LLP Records)</p>
                        <p><strong>TAN:</strong> (As per LLP Records)</p>
                        <p><strong>Reg. Type:</strong> Regular (GST REG-06)</p>
                    </div>
                </div>

                <!-- 6: Administrative Jurisdiction (New) -->
                <div class="about-card theme--residential animated slideIn" style="animation-delay: 0.5s;">
                    <div class="about-icon-circle"><i class="fas fa-gavel"></i></div>
                    <h3>Jurisdictional Authority</h3>
                    <div class="about-details">
                        <p><strong>Division:</strong> Visakhapatnam-Amaravathi</p>
                        <p><strong>Officer:</strong> Superintendent</p>
                        <p><strong>Official Status:</strong> LLP Incorporated (19 March 2026)</p>
                        <p><strong>FiLLiP Approval:</strong> Legal Status Verified</p>
                    </div>
                </div>

                <!-- 7: Designated Partners (New) -->
                <div class="about-card theme--hospitality animated slideIn" style="animation-delay: 0.6s;">
                    <div class="about-icon-circle"><i class="fas fa-users"></i></div>
                    <h3>Designated Partners</h3>
                    <div class="about-details">
                        <p><strong>Borra Ujwal</strong> (Resident Designated Partner)</p>
                        <p><strong>Paruchuri Sankarnadh</strong> (Resident Designated Partner)</p>
                        <p style="font-size: 0.8rem; margin-top: 5px;">*LLP Identity & Identity Cards Verified</p>
                    </div>
                </div>

                <!-- 8: NIC Activities -->
                <div class="about-card theme--supplier animated slideIn" style="animation-delay: 0.7s;">
                    <div class="about-icon-circle"><i class="fas fa-tasks"></i></div>
                    <h3>National Industry Classification (NIC) Activities</h3>
                    <div class="about-details" style="max-height: 250px; overflow-y: auto; padding-right: 15px;">
                        <ul style="list-style: none; padding: 0; font-size: 0.9rem; line-height: 1.8;">
                            <li><i class="fas fa-check-circle" style="color:var(--c1); margin-right:8px;"></i> Wholesale trade & Other non-specialised wholesale trade (Trading)</li>
                            <li><i class="fas fa-check-circle" style="color:var(--c1); margin-right:8px;"></i> Computer programming — Writing, modifying, testing programs (Services)</li>
                            <li><i class="fas fa-check-circle" style="color:var(--c1); margin-right:8px;"></i> Computer consultancy & facilities management (Services)</li>
                            <li><i class="fas fa-check-circle" style="color:var(--c1); margin-right:8px;"></i> Other information technology and computer services (Services)</li>
                            <li><i class="fas fa-check-circle" style="color:var(--c1); margin-right:8px;"></i> Web portal operations and internet-based platforms (Services)</li>
                            <li><i class="fas fa-check-circle" style="color:var(--c1); margin-right:8px;"></i> Other information service activities (Services)</li>
                            <li><i class="fas fa-check-circle" style="color:var(--c1); margin-right:8px;"></i> Real estate activities with own or leased property (Services)</li>
                            <li><i class="fas fa-check-circle" style="color:var(--c1); margin-right:8px;"></i> Real estate activities on a fee or contract basis (Services)</li>
                            <li><i class="fas fa-check-circle" style="color:var(--c1); margin-right:8px;"></i> Management consultancy activities (Services)</li>
                            <li><i class="fas fa-check-circle" style="color:var(--c1); margin-right:8px;"></i> Technical testing and analysis (Services)</li>
                            <li><i class="fas fa-check-circle" style="color:var(--c1); margin-right:8px;"></i> Advertising services (Services)</li>
                            <li><i class="fas fa-check-circle" style="color:var(--c1); margin-right:8px;"></i> Market research and public opinion polling (Services)</li>
                            <li><i class="fas fa-check-circle" style="color:var(--c1); margin-right:8px;"></i> Combined facilities support activities (Services)</li>
                            <li><i class="fas fa-check-circle" style="color:var(--c1); margin-right:8px;"></i> Landscape care and maintenance services (Services)</li>
                            <li><i class="fas fa-check-circle" style="color:var(--c1); margin-right:8px;"></i> Other specialized construction activities (Manufacturing)</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div class="trust-footer animated fadeInUp">
                <i class="fas fa-shield-alt"></i>
                <span>UJWAL GLOBAL ENGINEERING SERVICES LLP | Udyam Registration Dated: 28/03/2026</span>
            </div>
        </div>
            
            <style>
                .about-hero { text-align: center; padding: 4rem 2rem 2rem; width: 100%; box-sizing: border-box; }
                .about-hero-logo { width: 140px; margin-bottom: 20px; height: auto; object-fit: contain; }
                .about-hero-title { font-size: 2.5rem; font-weight: 700; color: var(--dark); margin-bottom: 10px; }
                .about-hero-subtitle { color: var(--secondary-text); font-size: 1.1rem; }

                .about-grid { 
                    display: grid; 
                    grid-template-columns: repeat(2, 1fr); 
                    gap: 2rem; 
                    margin: 2rem auto;
                    width: 100%;
                    max-width: 1200px;
                    padding: 0 20px;
                    box-sizing: border-box;
                }

                .about-card { 
                    background: var(--card-bg); 
                    border: 1px solid var(--border); 
                    border-radius: 24px; 
                    padding: 2.5rem;
                    position: relative;
                    box-shadow: 0 10px 30px var(--shadow);
                    width: 100%;
                    box-sizing: border-box;
                }

                .about-icon-circle {
                    width: 50px; height: 50px; background: rgba(255, 46, 99, 0.1); color: var(--primary);
                    border-radius: 12px; display: flex; align-items: center; justify-content: center;
                    font-size: 1.5rem; margin-bottom: 20px;
                }

                .about-card h3 { font-size: 1.4rem; font-weight: 700; margin-bottom: 15px; color: var(--dark); }
                .about-details p { margin: 8px 0; color: var(--secondary-text); line-height: 1.5; font-size: 0.95rem; }
                .about-details strong { color: var(--dark); }

                .about-seal { margin-top: 20px; font-size: 0.8rem; font-weight: 700; color: #2ecc71; display: flex; align-items: center; gap: 8px; text-transform: uppercase; letter-spacing: 0.5px; }

                /* Startup Card Speciality */
                .startup-card { border: 2px solid #FFD369; background: linear-gradient(135deg, #fff, rgba(255, 211, 105, 0.05)); }
                .startup-ribbon { 
                    position: absolute; top: 20px; right: -30px; background: #FFD369; color: #000;
                    padding: 5px 40px; transform: rotate(45deg); font-weight: 800; font-size: 0.7rem; letter-spacing: 1px;
                }
                .startup-header { display: flex; align-items: center; gap: 20px; margin-bottom: 2rem; }
                .startup-header img { width: 70px; height: auto; }
                .startup-title p { margin: 0; font-size: 0.9rem; color: #64748b; }

                .certificate-body { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; border-top: 1px solid #FFD369; padding-top: 20px; }
                .cert-item { display: flex; flex-direction: column; }
                .cert-label { font-size: 0.75rem; color: #64748b; font-weight: 600; text-transform: uppercase; }
                .cert-value { font-size: 1rem; font-weight: 700; color: var(--dark); margin-top: 5px; }
                .badge-status { color: #2ecc71; background: rgba(46, 204, 113, 0.1); padding: 2px 8px; border-radius: 4px; display: inline-block; }

                .trust-footer { 
                    margin-top: 4rem; padding: 2rem; background: var(--bg); border: 1.5px dashed var(--border); border-radius: 20px;
                    display: flex; align-items: center; justify-content: center; gap: 15px; color: var(--secondary-text);
                    font-weight: 500; text-align: center; width: 100%; box-sizing: border-box;
                }
                .trust-footer i { font-size: 1.5rem; color: #2ecc71; }

                @media (max-width: 768px) {
                    .about-hero { padding: 3rem 1rem 1.5rem; }
                    .about-hero-title { font-size: 1.8rem; line-height: 1.2; }
                    .about-hero-subtitle { font-size: 1rem; }
                    
                    .about-grid { 
                        display: flex;
                        flex-direction: column;
                        gap: 1.5rem; 
                        padding: 0 15px;
                        margin-top: 1.5rem;
                        width: 100%;
                    }

                    .about-card { padding: 1.5rem; width: 100% !important; max-width: 100%; grid-column: auto !important; }
                    
                    .startup-header { flex-direction: column; text-align: center; gap: 10px; }
                    .startup-title h3 { font-size: 1.2rem; }
                    .startup-ribbon { font-size: 0.6rem; top: 15px; right: -35px; }
                    
                    .certificate-body { grid-template-columns: 1fr; gap: 15px; text-align: center; }
                    .cert-item { padding: 10px; background: rgba(0,0,0,0.02); border-radius: 10px; }
                    
                    .trust-footer { margin-top: 2rem; padding: 1.5rem; font-size: 0.9rem; flex-direction: column; }
                }

                @media (min-width: 769px) and (max-width: 1024px) {
                    .about-grid { grid-template-columns: repeat(2, 1fr); padding: 0 40px; }
                    .about-hero-title { font-size: 2.2rem; }
                }
            </style>
        </div>

        <!-- Settings Modal (Branded Dropdown Style) -->
        <div id="settingsModal" class="modal-overlay" onclick="closeSettingsModal(event)">
            <div class="modal-content animated zoomIn" onclick="event.stopPropagation()" style="max-width: 500px;">
                    <img src="assets/logo.png" alt="UGES Logo" class="modal-logo-legend" style="width: 120px; height: auto; object-fit: contain;">
                <button class="modal-close" onclick="closeSettingsModal()"><i class="fas fa-times"></i></button>
                <div class="modal-body">
                    <h2 data-lang="settings_title" style="margin-bottom: 1.5rem;">App Settings</h2>
                    
                    <div style="margin-bottom: 2rem; text-align: left;">
                        <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 12px; display: flex; align-items: center; gap: 10px;">
                            <i class="fas fa-palette" style="color:var(--pink)"></i> <span data-lang="setting_theme">Personalize Theme</span>
                        </h3>
                        <div style="display: flex; gap: 8px;">
                            <button class="opt-btn theme-opt" id="theme-white" onclick="setTheme('white')" style="flex: 1; padding: 12px; border-radius: 10px; border: 2px solid var(--border); background: var(--card-bg); color: var(--text); font-weight: 600; cursor: pointer;">White</button>
                            <button class="opt-btn theme-opt" id="theme-dark" onclick="setTheme('dark')" style="flex: 1; padding: 12px; border-radius: 10px; border: 2px solid var(--border); background: var(--card-bg); color: var(--text); font-weight: 600; cursor: pointer;">Dark</button>
                            <button class="opt-btn theme-opt" id="theme-default" onclick="setTheme('default')" style="flex: 1; padding: 12px; border-radius: 10px; border: 2px solid var(--border); background: var(--card-bg); color: var(--text); font-weight: 600; cursor: pointer;">Default</button>
                        </div>
                    </div>

                    <div style="text-align: left;">
                        <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 12px; display: flex; align-items: center; gap: 10px;">
                            <i class="fas fa-globe" style="color:var(--blue)"></i> <span data-lang="setting_lang">Choose Language</span>
                        </h3>
                        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                            <button class="opt-btn lang-opt" id="lang-en" onclick="setLang('en')" style="flex: 1; min-width: 100px; padding: 12px; border-radius: 10px; border: 2px solid var(--border); background: var(--card-bg); color: var(--text); font-weight: 600; cursor: pointer;">English</button>
                            <button class="opt-btn lang-opt" id="lang-te" onclick="setLang('te')" style="flex: 1; min-width: 100px; padding: 12px; border-radius: 10px; border: 2px solid var(--border); background: var(--card-bg); color: var(--text); font-weight: 600; cursor: pointer;">తెలుగు</button>
                            <button class="opt-btn lang-opt" id="lang-hi" onclick="setLang('hi')" style="flex: 1; min-width: 100px; padding: 12px; border-radius: 10px; border: 2px solid var(--border); background: var(--card-bg); color: var(--text); font-weight: 600; cursor: pointer;">हिन्दी</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Robust Theme & Translation System -->
        <style>
            :root { 
                --bg: #ffffff; --text: #1e293b; --secondary-text: #64748b; 
                --card-bg: #ffffff; --border: #e2e8f0; --shadow: rgba(0,0,0,0.05); 
                --input-bg: rgba(0,0,0,0.03); --input-text: #1e293b;
            }
            [data-theme="dark"] { 
                --bg: #0f172a; --text: #f1f5f9; --secondary-text: #94a3b8; 
                --card-bg: #1e293b; --border: #334155; --shadow: rgba(0,0,0,0.6); 
                --input-bg: rgba(255,255,255,0.05); --input-text: #f1f5f9;
            }
            
            body, .landing-body, .landing-main { background: var(--bg) !important; color: var(--text) !important; transition: all 0.3s ease; }
            .navbar, .dropdown-sidebar, .modal-content, .search-results-dropdown { background: var(--card-bg) !important; border-color: var(--border) !important; box-shadow: 0 10px 40px var(--shadow) !important; }
            
            /* PREMIUM CARD THEME & EFFECTS */
            .service-card, .common-service-card, .industry-card, .about-card {
                position: relative;
                overflow: hidden !important;
                background: var(--card-bg) !important;
                border: 1px solid var(--border) !important;
                transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease, border-color 0.4s ease !important;
                transform: translateZ(0);
            }

            .service-card::before, .common-service-card::before, .industry-card::before, .about-card::before {
                content: '';
                position: absolute;
                inset: -2px;
                background: linear-gradient(var(--shineAngle, 90deg), rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.8) 30%, rgba(255, 255, 255, 0) 65%);
                opacity: 0;
                transform: translateX(-100%) rotate(0.0001deg);
                transition: opacity 0.3s ease, transform 0.8s cubic-bezier(.2,.8,.2,1);
                pointer-events: none;
                z-index: 2;
            }

            .service-card::after, .common-service-card::after, .industry-card::after, .about-card::after {
                content: '';
                position: absolute;
                inset: 0;
                background: var(--pattern, none);
                opacity: var(--patternOpacity, 0.1);
                transform: translateZ(0);
                pointer-events: none;
                z-index: 1;
            }

            .service-card:hover, .common-service-card:hover, .industry-card:hover, .about-card:hover {
                transform: translateY(-10px) !important;
                box-shadow: 0 20px 40px var(--shadow) !important;
                border-color: var(--c1, var(--pink)) !important;
                z-index: 5;
            }

            .service-card:hover::before, .common-service-card:hover::before, .industry-card:hover::before, .about-card:hover::before {
                opacity: 1;
                transform: translateX(100%) rotate(0.0001deg);
            }

            /* Theme Variants */
            .theme--residential { 
                --c1: #22c55e; --shineAngle: 110deg; 
                background: radial-gradient(300px at 20% 0%, rgba(34,197,94,0.1), transparent) !important;
            }
            .theme--residential::after { --patternOpacity: 0.1; --pattern: repeating-linear-gradient(135deg, rgba(34,197,94,0.08) 0 6px, transparent 6px 16px); }

            .theme--commercial { 
                --c1: #3b82f6; --shineAngle: 70deg;
                background: radial-gradient(300px at 10% 5%, rgba(59,130,246,0.1), transparent) !important;
            }
            .theme--commercial::after { --patternOpacity: 0.08; --pattern: repeating-linear-gradient(45deg, rgba(59,130,246,0.08) 0 2px, transparent 2px 12px); }

            .theme--hospitality { 
                --c1: #ec4899; --shineAngle: 95deg;
                background: radial-gradient(300px at 25% 0%, rgba(236,72,153,0.1), transparent) !important;
            }
            .theme--hospitality::after { 
                --patternOpacity: 0.08; --pattern: radial-gradient(circle at 20% 20%, rgba(236,72,153,0.15) 0 2px, transparent 3px 55px);
                animation: bubbleDrift 10s ease-in-out infinite;
            }

            .theme--supplier { 
                --c1: #ef4444; --shineAngle: 120deg;
                background: radial-gradient(300px at 10% 10%, rgba(239,68,68,0.1), transparent) !important;
            }
            .theme--supplier::after { --patternOpacity: 0.08; --pattern: repeating-linear-gradient(0deg, rgba(239,68,68,0.08) 0 1px, transparent 1px 14px); }

            @keyframes bubbleDrift {
                0% { transform: translate3d(0,0,0) scale(1); }
                50% { transform: translate3d(10px,-10px,0) scale(1.02); }
                100% { transform: translate3d(0,0,0) scale(1); }
            }

            .card-text h3, .card-text p, .common-info h3, .modal-subtitle, .nav-link, .mobile-link, .footer-info p, .landing-footer p, .search-item-title { color: var(--text) !important; position: relative; z-index: 3; }
            .one-word-desc, .search-item-context, .nav-link, .mobile-link { color: var(--secondary-text) !important; position: relative; z-index: 3; }
            .service-icon, .icons8-img, .fa-utensils, .fa-leaf, .fa-hand-holding-medical, .fa-tshirt, .fa-hamburger, .fa-taxi, .fa-bolt, .fa-plug, .fa-broom, .fa-couch, .fa-magic, .fa-home, .fa-blender, .fa-car-battery, .fa-laptop-code, .fa-bullhorn, .fa-pray, .fa-truck, .fa-gamepad, .fa-graduation-cap, .fa-ship, .fa-seedling, .fa-helicopter, .fa-desktop, .fa-user-graduate, .fa-ring, .fa-football-ball, .fa-music, .fa-spa, .fa-hard-hat, .fa-paw, .fa-file-alt { position: relative; z-index: 3; }
            
            .search-container input, .mobile-search-bar input { background: var(--input-bg) !important; color: var(--input-text) !important; border: 1px solid var(--border) !important; }
            .opt-btn.active { border-color: var(--pink) !important; color: var(--pink) !important; background: rgba(255, 46, 99, 0.05) !important; }
            
            /* Icons8 Fluency Style */
            .icons8-img { width: 32px; height: 32px; vertical-align: middle; object-fit: contain; }
            .cat-icon .icons8-img { width: 64px; height: 64px; }
            .group-icon-circle .icons8-img { width: 48px; height: 48px; }
            .search-item-icon .icons8-img { width: 24px; height: 24px; }
            .sub-item-icon .icons8-img { width: 40px; height: 40px; }
            .breadcrumbs .icons8-img { width: 20px; height: 20px; margin: 0 4px; position: relative; top: -1px; }
            .modal-body h2 .icons8-img { width: 44px; height: 44px; margin-right: 12px; }
            .section-header h2 .icons8-img { width: 44px; height: 44px; margin-right: 12px; }
            .service-ul li .icons8-img { width: 18px; height: 18px; margin-right: 8px; }
            
            /* Fallback FontAwesome Styles */
            .fa-backup { font-size: inherit; }
            .cat-icon .fa-backup { font-size: 4rem; }
            .group-icon-circle .fa-backup { font-size: 2rem; color: #fff !important; }
        </style>
        
        <script src="js/i18n.js"></script>
        <script>
            window.openSettingsModal = () => { document.getElementById('settingsModal').classList.add('active'); document.body.style.overflow = 'hidden'; };
            window.closeSettingsModal = (e) => {
                if(!e || e.target.classList.contains('modal-overlay') || e.target.classList.contains('modal-close') || e.target.closest('.modal-close')) {
                    document.getElementById('settingsModal').classList.remove('active'); document.body.style.overflow = 'auto';
                }
            };

            window.setTheme = (mode) => {
                let actualTheme = mode;
                if(mode === 'default') actualTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                document.body.setAttribute('data-theme', actualTheme);
                localStorage.setItem('uges_theme', mode);
                document.querySelectorAll('.theme-opt').forEach(b => b.classList.toggle('active', b.id === 'theme-' + mode));
            };

            window.setLang = (code) => {
                localStorage.setItem('uges_lang', code);
                applyLang(code);
            };

            function applyLang(code) {
                if (window.applyGlobalLang) window.applyGlobalLang();
                // Sync settings buttons
                document.querySelectorAll('.lang-opt').forEach(b => b.classList.toggle('active', b.id === 'lang-' + code));
            }

            document.addEventListener('DOMContentLoaded', () => {
                setTheme(localStorage.getItem('uges_theme') || 'white');
                applyLang(localStorage.getItem('uges_lang') || 'en');
                
                // URL View Handling
                const urlParams = new URLSearchParams(window.location.search);
                if (urlParams.get('view') === 'about') {
                    openAboutView();
                }
            });

            window.openAboutView = (event) => {
                if(event) event.preventDefault();
                document.getElementById('homeView').style.display = 'none';
                document.getElementById('categoryView').style.display = 'none';
                document.getElementById('subcategoryView').style.display = 'none';
                document.getElementById('aboutView').style.display = 'block';
                window.scrollTo(0, 0);
            };

            window.protectedNavigation = (target) => {
                const userEmail = localStorage.getItem('uges_customer_email');
                if (userEmail) {
                    window.location.href = target;
                } else {
                    // Force customer login view
                    sessionStorage.setItem('selected_login_role', 'customer');
                    // Save target to return after login if needed
                    sessionStorage.setItem('login_redirect', target);
                    window.location.href = 'main-login.html';
                }
            };
        </script>

        <div id="categoryView"></div>
        <div id="subcategoryView"></div>
    </main>

    <footer>
        <div class="footer-content">
            <div class="footer-section footer-brand">
                <div class="footer-logo-text">
                    <img src="assets/logo.png" alt="UGES">
                    <span>UGES</span>
                </div>
                <p>Bridging the gap between users and world-class engineering excellence with precision and scalability.</p>
            </div>
            
            <div class="footer-section footer-contact">
                <h3>Contact Us</h3>
                <p><i class="fas fa-envelope"></i> <a href="mailto:uges24.7customerssupport@gmail.com">uges24.7customerssupport@gmail.com</a></p>
                <p><i class="fas fa-map-marker-alt"></i> 1-28, Keerthirayuni Gudem, Chandrala, Mylavaram, Krishna District – 521230, Andhra Pradesh, India</p>
            </div>
            
            <div class="footer-section footer-social">
                <h3>Follow Us</h3>
                <div class="social-links">
                    <a href="https://www.facebook.com/share/1bjsV27gtU/" target="_blank" title="Facebook"><i class="fab fa-facebook-f"></i></a>
                    <a href="https://x.com/ujwal24883" target="_blank" title="X (Twitter)"><i class="fab fa-x-twitter"></i></a>
                    <a href="https://www.instagram.com/uges.2224?utm_source=qr&igsh=bXQybTF4bmMzMThs" target="_blank" title="Instagram"><i class="fab fa-instagram"></i></a>
                    <a href="https://www.linkedin.com/in/ujwal-borra-257131317?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" title="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                    <a href="https://youtube.com/@uges.2224?si=MRIBSp_SHrb0wROQ" target="_blank" title="YouTube"><i class="fab fa-youtube"></i></a>
                    <a href="https://wa.me/919346686110" target="_blank" title="WhatsApp"><i class="fab fa-whatsapp"></i></a>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <p data-lang="footer_copy">&copy; 2026 Ujwal Global Engineering Services. All rights reserved.</p>
        </div>
    </footer>

    <!-- Service Details Modal (Branded Mini Screen) -->
    <div id="serviceDetailModal" class="modal-overlay" onclick="closeServiceModal(event)">
        <div class="modal-content animated zoomIn" onclick="event.stopPropagation()">
            <!-- Branded Header and Body injected via JS -->
        </div>
    </div>

    <script src="js/services-data.js"></script>
    <script src="js/landing-logic.js"></script>

    <script>
        function toggleMobileMenu() {
            const dropdown = document.getElementById('mobileDropdown');
            dropdown.classList.toggle('active');
            // Close search if opening menu
            document.getElementById('mobileSearchBar').classList.remove('active');
        }

        function toggleMobileSearch() {
            const searchBar = document.getElementById('mobileSearchBar');
            const isActive = searchBar.classList.toggle('active');
            
            if(isActive) {
                document.getElementById('globalSearchMobile').focus();
            } else {
                // Clear search upon closing to ensure a fresh experience
                const searchInput = document.getElementById('globalSearchMobile');
                const searchDropdown = document.getElementById('searchResultsDropdownMobile');
                if (searchInput) searchInput.value = '';
                if (searchDropdown) {
                    searchDropdown.innerHTML = '';
                    searchDropdown.classList.remove('active');
                }
            }
            // Close sidebar if opening search
            document.getElementById('mobileDropdown').classList.remove('active');
        }

        // Close sidebar when clicking outside
        document.addEventListener('click', function(event) {
            const dropdown = document.getElementById('mobileDropdown');
            const hamburger = document.querySelector('.hamburger');
            if (dropdown.classList.contains('active') && !dropdown.contains(event.target) && !hamburger.contains(event.target)) {
                dropdown.classList.remove('active');
            }
        });

        // Mobile Touch Feedback Delegator
        document.addEventListener('touchstart', (e) => {
            const card = e.target.closest('.common-service-card');
            if (card) {
                document.querySelectorAll('.common-service-card').forEach(c => c.classList.remove('touch-active'));
                card.classList.add('touch-active');
            }
        }, {passive: true});

        document.addEventListener('touchend', (e) => {
            if (!e.target.closest('.common-service-card')) {
                document.querySelectorAll('.common-service-card').forEach(c => c.classList.remove('touch-active'));
            }
        }, {passive: true});

    </script>
</body>
</html>

```

## Interface (index.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>UGES | Elite Engineering Gateway</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@100;200;300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <style>
        :root {
            --primary: #FF2E63;
            --blue: #3498db;
            --gold: #FFB347;
            --dark: #0f172a;
            --white: #ffffff;
            --bg-light: #f8fafc;
            --border: rgba(0, 0, 0, 0.06);
            --text-main: #1e293b;
            --text-dim: #64748b;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Outfit', sans-serif;
            -webkit-tap-highlight-color: transparent;
        }

        html, body {
            width: 100%;
            min-height: 100%;
            overflow-x: hidden;
            background-color: var(--white);
            color: var(--text-main);
        }

        body {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            perspective: 2000px;
            padding: 60px 0;
        }

        /* --- SOPHISTICATED WHITE BACKGROUND --- */
        .visual-universe {
            position: absolute;
            inset: 0;
            z-index: 0;
            overflow: hidden;
            pointer-events: none;
            background: linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%);
        }

        /* Subtle Rotating Mesh (Very Light) */
        .mesh-grid {
            position: absolute;
            width: 250%;
            height: 250%;
            top: -75%;
            left: -75%;
            background-image: 
                linear-gradient(rgba(0, 0, 0, 0.02) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0, 0, 0, 0.02) 1px, transparent 1px);
            background-size: 80px 80px;
            transform: rotateX(60deg) rotateZ(20deg);
            animation: gridMove 30s linear infinite;
        }

        @keyframes gridMove {
            0% { transform: rotateX(60deg) rotateZ(20deg) translateY(0); }
            100% { transform: rotateX(60deg) rotateZ(20deg) translateY(80px); }
        }

        /* Soft Pastel Glow Orbs */
        .orb {
            position: absolute;
            border-radius: 50%;
            filter: blur(140px);
            opacity: 0.12;
            z-index: 1;
            animation: orbFloat 20s infinite alternate ease-in-out;
        }

        .orb-1 { width: 50vw; height: 50vw; background: var(--primary); top: -15%; left: -10%; }
        .orb-2 { width: 45vw; height: 45vw; background: var(--blue); bottom: -10%; right: -5%; animation-delay: -5s; }
        .orb-3 { width: 30vw; height: 30vw; background: var(--gold); top: 40%; left: 40%; opacity: 0.06; animation-delay: -10s; }

        @keyframes orbFloat {
            0% { transform: translate(0, 0) scale(1.1); }
            100% { transform: translate(100px, 50px) scale(1.3); }
        }

        /* --- CONTENT LAYER --- */
        .portal-wrapper {
            position: relative;
            z-index: 10;
            width: 100%;
            max-width: 1300px;
            padding: 40px 5%;
            text-align: center;
        }

        /* Modern Branding */
        .branding {
            margin-bottom: 50px;
            animation: fadeInDown 1s cubic-bezier(0.23, 1, 0.32, 1) both;
        }

        .logo-main {
            width: 130px;
            height: 130px;
            border-radius: 20px;
            background: #ffffff;
            padding: 10px;
            margin-bottom: 25px;
            border: 1px solid rgba(0, 0, 0, 0.04);
            box-shadow: 
                0 10px 40px rgba(0, 0, 0, 0.04),
                0 0 1px rgba(0, 0, 0, 0.1);
            transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            object-fit: contain;
        }

        .logo-main:hover {
            transform: scale(1.1) rotate(5deg);
            box-shadow: 0 20px 60px rgba(255, 46, 99, 0.15);
            border-color: var(--primary);
        }

        .brand-text {
            font-size: 3.8rem;
            font-weight: 800;
            letter-spacing: -1px;
            color: var(--dark);
            text-transform: uppercase;
        }

        .tagline {
            font-size: 1rem;
            text-transform: uppercase;
            letter-spacing: 12px;
            color: var(--text-dim);
            font-weight: 300;
            margin-top: 8px;
        }

                /* --- SELECTION CARDS (PREMIUM THEME) --- */
        .selection-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 25px;
            margin-top: 40px;
            perspective: 1000px;
        }

        .selection-card {
            position: relative;
            overflow: hidden;
            border-radius: 30px;
            padding: 50px 35px;
            text-decoration: none;
            color: var(--text-main);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            min-height: 320px;
            border: 1px solid rgba(0, 0, 0, 0.08);
            box-shadow: 0 10px 35px rgba(0, 0, 0, 0.05);
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(15px);
            -webkit-backdrop-filter: blur(15px);
            transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease, border-color 0.4s ease;
            transform: translateZ(0);
            animation: fadeInUp 0.8s cubic-bezier(0.165, 0.84, 0.44, 1) both;
        }

        .selection-card::before {
            content: '';
            position: absolute;
            inset: -2px;
            background: linear-gradient(var(--shineAngle, 90deg), rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.8) 30%, rgba(255, 255, 255, 0) 65%);
            opacity: 0;
            transform: translateX(-100%) rotate(0.0001deg);
            transition: opacity 0.3s ease, transform 0.8s cubic-bezier(.2,.8,.2,1);
            pointer-events: none;
            z-index: 2;
        }

        .selection-card::after {
            content: '';
            position: absolute;
            inset: 0;
            background: var(--pattern, none);
            opacity: var(--patternOpacity, 0.15);
            transform: translateZ(0);
            pointer-events: none;
            z-index: 1;
        }

        .selection-card:hover {
            transform: translateY(-15px) scale(1.02);
            box-shadow: 0 30px 60px rgba(0, 0, 0, 0.12);
            border-color: var(--c1, var(--primary));
        }

        .selection-card:hover::before {
            opacity: 1;
            transform: translateX(100%) rotate(0.0001deg);
        }

        /* Per-card themes adapted for white background */
        .card--client {
            --c1: #22c55e; /* emerald */
            --shineAngle: 110deg;
            background: 
                radial-gradient(400px at 30% 0%, rgba(34,197,94,0.12) 0%, rgba(34,197,94,0) 70%),
                rgba(255, 255, 255, 0.85);
        }
        .card--client::after {
            --patternOpacity: 0.12;
            --pattern: repeating-linear-gradient(135deg, rgba(34,197,94,0.1) 0 6px, transparent 6px 16px);
        }

        .card--expert {
            --c1: #3b82f6; /* blue */
            --shineAngle: 70deg;
            background: 
                radial-gradient(400px at 10% 5%, rgba(59,130,246,0.12) 0%, rgba(59,130,246,0) 70%),
                rgba(255, 255, 255, 0.85);
        }
        .card--expert::after {
            --patternOpacity: 0.1;
            --pattern: repeating-linear-gradient(45deg, rgba(59,130,246,0.1) 0 2px, transparent 2px 12px);
        }

        .card--partner {
            --c1: #ef4444; /* red */
            --shineAngle: 120deg;
            background: 
                radial-gradient(400px at 10% 10%, rgba(239,68,68,0.1) 0%, rgba(239,68,68,0) 70%),
                rgba(255, 255, 255, 0.85);
        }
        .card--partner::after {
            --patternOpacity: 0.08;
            --pattern: repeating-linear-gradient(0deg, rgba(239,68,68,0.1) 0 1px, transparent 1px 14px);
        }

        .card--admin {
            --c1: #f59e0b; /* amber */
            --shineAngle: 95deg;
            background: 
                radial-gradient(400px at 25% 0%, rgba(245,158,11,0.12) 0%, rgba(245,158,11,0) 70%),
                rgba(255, 255, 255, 0.85);
        }
        .card--admin::after {
            --patternOpacity: 0.1;
            --pattern: radial-gradient(circle at 20% 20%, rgba(245,158,11,0.15) 0 2px, transparent 3px 55px);
            animation: bubbleDrift 10s ease-in-out infinite;
        }

        @keyframes bubbleDrift {
            0% { transform: translate3d(0,0,0) scale(1); }
            50% { transform: translate3d(15px,-15px,0) scale(1.05); }
            100% { transform: translate3d(0,0,0) scale(1); }
        }

        .icon-circle {
            width: 100px;
            height: 100px;
            background: #f8fafc;
            border-radius: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 2rem;
            position: relative;
            z-index: 3;
            transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            border: 1px solid rgba(0, 0, 0, 0.04);
        }

        .selection-card:hover .icon-circle {
            transform: rotate(10deg) scale(1.15);
            background: var(--c1, var(--primary));
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
        }

        .selection-card h2 {
            font-size: 1.8rem;
            font-weight: 700;
            margin-bottom: 15px;
            letter-spacing: -0.5px;
            position: relative;
            z-index: 3;
            color: var(--dark);
        }

        .selection-card p {
            font-size: 1rem;
            color: var(--text-dim);
            line-height: 1.6;
            font-weight: 400;
            position: relative;
            z-index: 3;
        }

        /* --- MOBILE ADAPTATION --- */
        @media (max-width: 900px) {
            body { overflow-y: auto; justify-content: flex-start; padding-top: 40px; }
            .selection-grid { grid-template-columns: 1fr; gap: 15px; }
            .selection-card { 
                flex-direction: row; 
                padding: 30px 25px; 
                text-align: left; 
                justify-content: flex-start;
                gap: 20px;
                border-radius: 24px;
                min-height: auto;
            }
            .icon-circle { width: 65px; height: 65px; font-size: 1.8rem; margin-bottom: 0; border-radius: 20px; flex-shrink: 0; }
            .selection-card h2 { font-size: 1.4rem; margin-bottom: 5px; }
            .selection-card p { font-size: 0.9rem; }
            .brand-text { font-size: 2.8rem; }
            .tagline { font-size: 0.8rem; letter-spacing: 6px; }
            .portal-wrapper { padding: 40px 15px; }
            .selection-card:hover { transform: translateY(-5px); }
        }

        /* High-End Footer */
        .footer {
            margin-top: 50px;
            font-size: 0.8rem;
            color: var(--text-dim);
            letter-spacing: 1px;
            opacity: 0.7;
            text-transform: uppercase;
        }

        @keyframes fadeInDown {
            from { opacity: 0; transform: translateY(-30px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .icons8-img { width: 64px; height: 64px; vertical-align: middle; object-fit: contain; z-index: 3; position: relative; }
        .icon-circle .icons8-img { width: 44px; height: 44px; }
        /* --- Global Professional Footer --- */
        footer {
            width: 100%;
            background: #ffffff;
            padding: 60px 5% 30px;
            margin-top: 60px;
            border-top: 1px solid rgba(0, 0, 0, 0.05);
            color: #1e293b;
            text-align: left;
        }

        .footer-content {
            display: grid;
            grid-template-columns: 1.5fr 1.2fr 1fr;
            gap: 4rem;
            max-width: 1300px;
            margin: 0 auto;
        }

        .footer-section h3 {
            font-size: 1.2rem;
            font-weight: 700;
            margin-bottom: 25px;
            color: #0f172a;
            position: relative;
        }

        .footer-section h3::after {
            content: '';
            position: absolute;
            bottom: -8px;
            left: 0;
            width: 30px;
            height: 3px;
            background: var(--primary);
            border-radius: 2px;
        }

        .footer-brand .footer-logo-text {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 20px;
        }

        .footer-brand .footer-logo-text img {
            height: 40px;
            border-radius: 8px;
        }

        .footer-brand p {
            color: #64748b;
            line-height: 1.7;
            font-size: 1rem;
            max-width: 350px;
        }

        .footer-contact p {
            display: flex;
            align-items: flex-start;
            gap: 15px;
            margin-bottom: 18px;
            color: #64748b;
            font-size: 0.95rem;
            line-height: 1.5;
        }

        .footer-contact p i {
            color: var(--primary);
            font-size: 1.1rem;
            margin-top: 3px;
        }

        .footer-contact a {
            color: inherit;
            text-decoration: none;
            transition: color 0.3s;
        }

        .footer-contact a:hover {
            color: var(--primary);
        }

        .social-links {
            display: flex;
            gap: 15px;
        }

        .social-links a {
            width: 45px;
            height: 45px;
            background: #f1f5f9;
            color: #1e293b;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.3rem;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            text-decoration: none;
        }

        .social-links a:hover {
            background: var(--primary);
            color: #ffffff;
            transform: translateY(-5px);
            box-shadow: 0 10px 20px rgba(255, 46, 99, 0.2);
        }

        .footer-bottom {
            margin-top: 50px;
            padding-top: 25px;
            border-top: 1px solid rgba(0, 0, 0, 0.05);
            text-align: center;
        }

        .footer-bottom p {
            color: #94a3b8;
            font-size: 0.9rem;
            font-weight: 500;
        }

        @media (max-width: 1024px) {
            .footer-content {
                grid-template-columns: 1fr 1fr;
                gap: 3rem;
            }
        }

        @media (max-width: 768px) {
            .footer {
                padding: 40px 5% 30px;
            }
            .footer-content {
                grid-template-columns: 1fr;
                gap: 2.5rem;
            }
            .footer-brand p {
                max-width: none;
            }
        }

        /* High-End Footer */
        .footer {
            margin-top: 50px;
            font-size: 0.8rem;
            color: var(--text-dim);
            letter-spacing: 1px;
            opacity: 0.7;
            text-transform: uppercase;
        }

        @keyframes fadeInDown {
            from { opacity: 0; transform: translateY(-30px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
        }
            .btn-action i { margin-left: 8px; transition: transform 0.3s; }
            .btn-action:hover i { transform: translateX(5px); }
            
            /* Icons8 Fluency Style */
            .icons8-img { width: 64px; height: 64px; vertical-align: middle; object-fit: contain; }
            .icon-circle .icons8-img { width: 44px; height: 44px; }
    </style>
</head>
<body>
    <div class="visual-universe">
        <div class="mesh-grid"></div>
        <div class="orb orb-1"></div>
        <div class="orb orb-2"></div>
        <div class="orb orb-3"></div>
    </div>

    <div class="portal-wrapper">
        <header class="branding" onclick="window.location.href='home.html?view=about'" style="cursor: pointer;">
            <img src="assets/logo.png" alt="UGES Logo" class="logo-main">
            <h1 class="brand-text">UGES</h1>
            <p class="tagline">Bridging user and engineering</p>
        </header>

        <div class="selection-grid">
            <!-- Customer Portal -->
            <a href="home.html" class="selection-card card--client">
                <div class="icon-circle">
                    <img src="https://img.icons8.com/color/96/diamond.png" class="icons8-img" alt="Experience">
                </div>
                <div>
                    <h2>Customer</h2>
                    <p>Access our premium world-class engineering and management assets.</p>
                </div>
            </a>

            <!-- Expert Panel (Engineer) -->
            <div class="selection-card card--expert" style="cursor: pointer;" onclick="selectRole('engineer')">
                <div class="icon-circle">
                    <img src="https://img.icons8.com/fluency/96/processor.png" class="icons8-img" alt="Access">
                </div>
                <div>
                    <h2>Engineer Registration</h2>
                    <p>Exclusive technical panel for registered UGES technical specialists.</p>
                </div>
            </div>

            <!-- Partners & Suppliers Portal -->
            <div class="selection-card card--partner" style="cursor: pointer;" onclick="selectRole('supplier')">
                <div class="icon-circle">
                    <img src="https://img.icons8.com/fluency/96/handshake.png" class="icons8-img" alt="Partners">
                </div>
                <div>
                    <h2>Partners & Suppliers</h2>
                    <p>Collaborative gateway for Business Partners, Material Suppliers, and Equipment Dealers.</p>
                </div>
            </div>


            <!-- Authority Control (Admin) -->
            <div class="selection-card card--admin" style="cursor: pointer;" onclick="selectRole('admin')">
                <div class="icon-circle">
                    <img src="https://img.icons8.com/fluency/96/checked-user-male.png" class="icons8-img" alt="Hub">
                </div>
                <div>
                    <h2>Authority Hub</h2>
                    <p>Strategic command center for corporate-level operational oversight.</p>
                </div>
            </div>
        </div>

        <footer>
            <div class="footer-content">
                <div class="footer-section footer-brand">
                    <div class="footer-logo-text">
                        <img src="assets/logo.png" alt="UGES">
                        <span style="font-size: 1.6rem; font-weight: 800; background: linear-gradient(135deg, #FF2E63, #FFD369); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;">UGES</span>
                    </div>
                    <p>PRECISION. SCALABILITY. EXCELLENCE. Bridging the gap between users and world-class engineering.</p>
                </div>
                
                <div class="footer-section footer-contact">
                    <h3>Contact Us</h3>
                    <p style="color:#64748b; margin-top:10px;"><i class="fas fa-envelope" style="color:#FF2E63;"></i> <a href="mailto:uges24.7customerssupport@gmail.com" style="color:inherit; text-decoration:none;">uges24.7customerssupport@gmail.com</a></p>
                    <p style="color:#64748b; margin-top:10px;"><i class="fas fa-map-marker-alt" style="color:#FF2E63;"></i> 1-28, Keerthirayuni Gudem, Chandrala, Mylavaram, Krishna District – 521230, Andhra Pradesh, India</p>
                </div>
                
                <div class="footer-section footer-social">
                    <h3>Follow Us</h3>
                    <div class="social-links">
                        <a href="https://www.facebook.com/share/1bjsV27gtU/" target="_blank"><i class="fab fa-facebook-f"></i></a>
                        <a href="https://x.com/ujwal24883" target="_blank"><i class="fab fa-x-twitter"></i></a>
                        <a href="https://www.instagram.com/uges.2224?utm_source=qr&igsh=bXQybTF4bmMzMThs" target="_blank"><i class="fab fa-instagram"></i></a>
                        <a href="https://www.linkedin.com/in/ujwal-borra-257131317?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank"><i class="fab fa-linkedin-in"></i></a>
                        <a href="https://youtube.com/@uges.2224?si=MRIBSp_SHrb0wROQ" target="_blank" title="YouTube"><i class="fab fa-youtube"></i></a>
                        <a href="https://wa.me/919346686110" target="_blank" title="WhatsApp"><i class="fab fa-whatsapp"></i></a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 UJWAL GLOBAL ENGINEERING SERVICES. All rights reserved.</p>
            </div>
        </footer>
    </div>

    <!-- Confetti Party Effect -->
    <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.2/dist/confetti.browser.min.js"></script>
    <script>
        window.addEventListener('load', () => {
            const duration = 4 * 1000;
            const animationEnd = Date.now() + duration;
            const defaults = { startVelocity: 45, spread: 360, ticks: 100, zIndex: 9999, colors: ['#FF2E63', '#3498db', '#FFB347', '#ffffff'] };

            function randomInRange(min, max) {
                return Math.random() * (max - min) + min;
            }

            const interval = setInterval(() => {
                const timeLeft = animationEnd - Date.now();

                if (timeLeft <= 0) {
                    return clearInterval(interval);
                }

                const particleCount = 60 * (timeLeft / duration);
                
                // Blast from left
                confetti({
                    ...defaults,
                    particleCount,
                    origin: { x: randomInRange(0.1, 0.2), y: Math.random() - 0.2 },
                    angle: randomInRange(55, 125)
                });
                
                // Blast from right
                confetti({
                    ...defaults,
                    particleCount,
                    origin: { x: randomInRange(0.8, 0.9), y: Math.random() - 0.2 },
                    angle: randomInRange(55, 125)
                });
            }, 250);

            // Initial massive blast
            const schoolPride = (angle, originX) => {
                confetti({
                    particleCount: 150,
                    angle: angle,
                    spread: 70,
                    origin: { x: originX, y: 0.8 },
                    colors: ['#FF2E63', '#3498db', '#FFB347'],
                    ticks: 200
                });
            };
            schoolPride(60, 0);
            schoolPride(120, 1);
        });

        function selectRole(role) {
            if (role === 'admin') {
                const code = prompt("🚨 UGES SECURITY VERIFICATION\nEnter Command Access Code to unlock Authority Hub:");
                if (code !== 'uges@123') {
                    alert("⚠️ UNAUTHORIZED ACCESS ATTEMPT!\nSecurity protocol activated. Please enter valid company-issued access code.");
                    return;
                }
            }
            sessionStorage.setItem('selected_login_role', role);
            window.location.href = 'main-login.html';
        }

        // Spotlight Effect for Cards
        document.querySelectorAll('.selection-card').forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                card.style.setProperty('--x', `${x}%`);
                card.style.setProperty('--y', `${y}%`);
            });
        });
    </script>
</body>
</html>

```

## Main Login (main-login.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UGES - Login</title>
    <link rel="stylesheet" href="css/styles.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <style>
        .login-card { display: none; } /* Hide all by default */
        .login-card.active { display: block; animation: zoomIn 0.5s ease; }
        
        @keyframes zoomIn {
            from { opacity: 0; transform: scale(0.9); }
            to { opacity: 1; transform: scale(1); }
        }
    </style>
</head>
<body>
    <div class="main-wrapper">

        <section class="login-section">
            <!-- Customer Login Container -->
            <div class="login-card customer-card" id="customer-login">
                <div class="logo-container">
                    <img src="assets/logo.png" alt="UGES Logo" class="card-logo">
                </div>
                <h2 data-lang="login_cust">Customer Login</h2>
                <form id="customerLoginForm" novalidate>
                    <div class="input-group">
                        <label for="customerEmail" data-lang="label_email">Email</label>
                        <input type="email" id="customerEmail" data-lang="label_email" placeholder="Enter your email" required>
                        <span class="error-msg" id="customerEmailError"></span>
                    </div>
                    <div class="input-group">
                        <label for="customerPassword" data-lang="label_pass">Password</label>
                        <input type="password" id="customerPassword" data-lang="label_pass" placeholder="Enter password" required>
                        <span class="error-msg" id="customerPasswordError"></span>
                    </div>
                    <div class="forgot-link">
                        <a href="forgot-password.html" data-lang="forgot_pass">Forgot Password?</a>
                    </div>
                    <div class="button-row">
                        <button type="submit" class="btn btn-pink" data-lang="btn_login">Login</button>
                        <button type="button" class="btn btn-outline" data-lang="btn_signup" onclick="window.location.href='signup.html'">Signup</button>
                    </div>
                    <div style="margin-top: 1.5rem;">
                        <button type="button" class="btn btn-outline" style="width: 100%; border-radius: 10px;" data-lang="btn_back" onclick="window.location.href='index.html'">← Back to Portal</button>
                    </div>
                </form>
            </div>

            <!-- Engineer Login Container -->
            <div class="login-card engineer-card" id="engineer-login">
                <div class="logo-container">
                    <img src="assets/logo.png" alt="UGES Logo" class="card-logo">
                </div>
                <h2 data-lang="login_eng">Engineer Login</h2>
                <form id="engineerLoginForm" novalidate>
                    <div class="input-group">
                        <label for="engineerId" data-lang="label_id">Engineer ID</label>
                        <input type="text" id="engineerId" data-lang="label_id" placeholder="Enter Engineer ID" required>
                        <span class="error-msg" id="engineerIdError"></span>
                    </div>
                    <div class="input-group">
                        <label for="engineerPassword" data-lang="label_pass">Password</label>
                        <input type="password" id="engineerPassword" data-lang="label_pass" placeholder="Enter password" required>
                        <span class="error-msg" id="engineerPasswordError"></span>
                    </div>
                    <div class="forgot-link">
                        <a href="engineer-forgot-password.html" data-lang="forgot_pass">Forgot Password?</a>
                    </div>
                    <div class="button-row">
                        <button type="submit" class="btn btn-pink" data-lang="btn_login">Login</button>
                        <button type="button" class="btn btn-outline" data-lang="btn_signup" onclick="window.location.href='engineer-signup.html'">Signup</button>
                    </div>
                    <div style="margin-top: 1.5rem;">
                        <button type="button" class="btn btn-outline" style="width: 100%; border-radius: 10px;" data-lang="btn_back" onclick="window.location.href='index.html'">← Back to Portal</button>
                    </div>
                </form>
            </div>

            <!-- Admin/Staff Login Container -->
            <div class="login-card admin-card" id="admin-login">
                <div class="logo-container">
                    <img src="assets/logo.png" alt="UGES Logo" class="card-logo">
                </div>
                <h2 data-lang="login_admin">Administration Login</h2>
                <form id="adminLoginForm" novalidate>
                    <div class="input-group">
                        <label for="roleId" data-lang="label_role">Job Role ID</label>
                        <input type="text" id="roleId" data-lang="label_role" placeholder="Enter Job Role ID" required>
                        <span class="error-msg" id="roleIdError"></span>
                    </div>
                    <div class="input-group">
                        <label for="adminPassword" data-lang="label_pass">Password</label>
                        <input type="password" id="adminPassword" data-lang="label_pass" placeholder="Enter password" required>
                        <span class="error-msg" id="adminPasswordError"></span>
                    </div>
                    <div class="forgot-link">
                        <a href="admin-forgot-password.html" data-lang="forgot_pass">Forgot Password?</a>
                    </div>
                    <div class="button-row">
                        <button type="submit" class="btn btn-pink" data-lang="btn_login">Login</button>
                        <button type="button" class="btn btn-outline" data-lang="btn_signup" onclick="window.location.href='admin-signup.html'">Signup</button>
                    </div>
                    <div style="margin-top: 1.5rem;">
                        <button type="button" class="btn btn-outline" style="width: 100%; border-radius: 10px;" data-lang="btn_back" onclick="window.location.href='index.html'">← Back to Portal</button>
                    </div>
                </form>
            </div>

            <!-- Partner & Supplier Login Container -->
            <div class="login-card supplier-card" id="supplier-login">
                <div class="logo-container">
                    <img src="assets/logo.png" alt="UGES Logo" class="card-logo">
                </div>
                <h2>Partner & Supplier Login</h2>
                <form id="supplierLoginForm" novalidate>
                    <div class="input-group">
                        <label for="supplierId">Account ID</label>
                        <input type="text" id="supplierId" placeholder="Enter your unique ID" required>
                        <span class="error-msg" id="supplierIdError"></span>
                    </div>
                    <div class="input-group">
                        <label for="supplierPassword">Password</label>
                        <input type="password" id="supplierPassword" placeholder="Enter password" required>
                        <span class="error-msg" id="supplierPasswordError"></span>
                    </div>
                    <div class="forgot-link">
                        <a href="supplier-forgot-password.html">Forgot Password?</a>
                    </div>
                    
                    <div class="button-row">
                        <button type="submit" class="btn btn-pink">Login</button>
                        <button type="button" class="btn btn-outline" onclick="window.location.href='supplier-signup.html'">Signup</button>
                    </div>
                    <div style="margin-top: 1.5rem;">
                        <button type="button" class="btn btn-outline" style="width: 100%; border-radius: 10px;" onclick="window.location.href='index.html'">← Back to Portal</button>
                    </div>
                </form>
            </div>

        </section>

        <footer>
            <div class="footer-content">
                <div class="footer-section footer-brand">
                    <div class="footer-logo-text">
                        <img src="assets/logo.png" alt="UGES">
                        <span>UGES</span>
                    </div>
                    <p>PRECISION. SCALABILITY. EXCELLENCE. Bridging the gap between users and engineering.</p>
                </div>
                
                <div class="footer-section footer-contact">
                    <h3>Contact Us</h3>
                    <p><i class="fas fa-envelope"></i> <a href="mailto:uges24.7customerssupport@gmail.com">uges24.7customerssupport@gmail.com</a></p>
                    <p><i class="fas fa-map-marker-alt"></i> 1-28, Keerthirayuni Gudem, Chandrala, Mylavaram, Krishna District – 521230, Andhra Pradesh, India</p>
                </div>
                
                <div class="footer-section footer-social">
                    <h3>Follow Us</h3>
                    <div class="social-links">
                        <a href="https://www.facebook.com/share/1bjsV27gtU/" target="_blank"><i class="fab fa-facebook-f"></i></a>
                        <a href="https://x.com/ujwal24883" target="_blank"><i class="fab fa-x-twitter"></i></a>
                        <a href="https://www.instagram.com/uges.2224?utm_source=qr&igsh=bXQybTF4bmMzMThs" target="_blank"><i class="fab fa-instagram"></i></a>
                        <a href="https://www.linkedin.com/in/ujwal-borra-257131317?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank"><i class="fab fa-linkedin-in"></i></a>
                        <a href="https://youtube.com/@uges.2224?si=MRIBSp_SHrb0wROQ" target="_blank" title="YouTube"><i class="fab fa-youtube"></i></a>
                        <a href="https://wa.me/919346686110" target="_blank" title="WhatsApp"><i class="fab fa-whatsapp"></i></a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 UJWAL GLOBAL ENGINEERING SERVICES. All rights reserved.</p>
            </div>
        </footer>

        <div id="notificationArea" class="notification-container"></div>
    </div>

    <script src="js/i18n.js"></script>
    <script type="module" src="js/script.js"></script>
    <script>
        // Automatic Navigation Logic
        document.addEventListener('DOMContentLoaded', () => {
            let selectedRole = sessionStorage.getItem('selected_login_role') || 'customer';
            const prefilledId = sessionStorage.getItem('prefilled_id');
            const prefilledRole = sessionStorage.getItem('prefilled_role');

            if (prefilledId && prefilledRole) {
                selectedRole = prefilledRole;
                sessionStorage.removeItem('prefilled_id');
                sessionStorage.removeItem('prefilled_role');
                
                // Clear others
                document.querySelectorAll('.login-card').forEach(c => c.classList.remove('active'));
                
                const card = document.getElementById(`${selectedRole}-login`);
                if (card) {
                    card.classList.add('active');
                    // Fill the ID field
                    if (selectedRole === 'engineer') {
                        document.getElementById('engineerId').value = prefilledId;
                    } else if (selectedRole === 'supplier') {
                        document.getElementById('supplierId').value = prefilledId;
                    }
                }
            } else {
                const card = document.getElementById(`${selectedRole}-login`);
                if (card) {
                    card.classList.add('active');
                } else {
                    document.getElementById('customer-login').classList.add('active');
                }
            }
        });
    </script>
</body>
</html>

```

## Manager Dashboard (manager-dashboard.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UGES - Manager Dashboard</title>
    <link rel="stylesheet" href="css/admin.css">
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <style>
        .dashboard-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 2rem;
            margin-top: 2rem;
        }
        .chart-card {
            background: var(--white);
            border-radius: 24px;
            padding: 2rem;
            border: 1px solid #e2e8f0;
            box-shadow: var(--shadow);
            min-height: 400px;
            display: flex;
            flex-direction: column;
        }
        .chart-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
        }
        .chart-container {
            flex: 1;
            position: relative;
        }
        .full-width { grid-column: span 2; }
        
        @media (max-width: 1000px) {
            .dashboard-grid { grid-template-columns: 1fr; }
            .full-width { grid-column: span 1; }
        }

        .filter-label { font-weight: 700; color: var(--text-light); text-transform: uppercase; font-size: 0.75rem; letter-spacing: 1px; }
        
        /* Modal & Settings Fixes */
        .modal-overlay {
            position: fixed;
            top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(15, 23, 42, 0.7);
            backdrop-filter: blur(10px);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 2000;
            padding: 20px;
        }
        .settings-modal {
            background: var(--white);
            padding: 0;
            border-radius: 28px;
            width: 100%;
            max-width: 550px;
            position: relative;
            box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5);
            overflow: hidden;
            animation: modalPop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        @keyframes modalPop {
            from { transform: scale(0.9); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
        .modal-header {
            padding: 1.5rem 2rem;
            background: #f8fafc;
            border-bottom: 1px solid #e2e8f0;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .modal-header h3 { font-size: 1.2rem; font-weight: 800; color: var(--primary); display: flex; align-items: center; gap: 10px; }
        .close-modal {
            background: #f1f5f9;
            border: none;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
            color: #64748b;
            cursor: pointer;
            transition: all 0.2s;
        }
        .close-modal:hover { background: #e2e8f0; color: var(--danger); transform: rotate(90deg); }

        .settings-body { padding: 2rem; }
        .settings-option { margin-bottom: 2rem; }
        .settings-option:last-child { margin-bottom: 0; }
        .opt-label { font-weight: 700; color: var(--text-light); text-transform: uppercase; font-size: 0.75rem; margin-bottom: 1rem; display: flex; align-items: center; gap: 8px; }
        .theme-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
        .theme-box { 
            cursor: pointer; text-align: center; border-radius: 12px; padding: 10px; border: 2px solid #f1f5f9; transition: all 0.3s ease;
        }
        .theme-box:hover { border-color: var(--accent); background: #f8fafc; }
        .theme-box span { font-size: 0.8rem; font-weight: 600; margin-top: 8px; display: block; }
        
        .lang-btn {
            background: #f1f5f9;
            border: none;
            padding: 12px;
            border-radius: 12px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s;
            color: var(--primary);
        }
        .lang-btn:hover { background: var(--primary); color: white; }

        .profile-card-full { padding: 0; }
        .profile-header-bg { height: 100px; background: linear-gradient(135deg, var(--primary), var(--secondary)); }
        .profile-pic-stack { position: relative; margin-top: -50px; text-align: center; margin-bottom: 1.5rem; }
        .profile-pic-stack img { width: 100px; height: 100px; border-radius: 50%; border: 4px solid var(--white); box-shadow: var(--shadow); object-fit: cover; }
    </style>
</head>
<body id="adminBody" class="admin-body">
    <div id="notificationArea" class="notification-container"></div>

    <nav class="admin-nav">
        <div class="nav-left">
            <img src="assets/logo.png" alt="UGES" style="height: 40px;">
            <h1 data-lang="admin_manager_title">MANAGER COMMAND CENTER</h1>
        </div>
        <div class="nav-right">
            <div class="dropdown">
                <button class="dropbtn" id="profileTrigger" style="display: flex; align-items: center; gap: 10px; background: transparent; border: none; cursor: pointer;">
                    <div style="text-align: right; line-height: 1.2;">
                        <p id="adminName" style="font-weight: 700; font-size: 0.9rem; color: var(--primary);">Manager Name</p>
                        <p id="adminRole" style="font-size: 0.7rem; color: var(--text-light); text-transform: uppercase;">Company Manager</p>
                    </div>
                    <img id="adminPhoto" src="https://via.placeholder.com/40" alt="Admin" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover; border: 2px solid var(--accent);">
                    <i class="fas fa-chevron-down" style="font-size: 0.8rem; color: var(--text-light);"></i>
                </button>
                <div class="dropdown-content">
                    <div id="profileBtn"><i class="fas fa-user-circle"></i> <span data-lang="nav_profile">Profile</span></div>
                    <div id="settingsBtn"><i class="fas fa-cog"></i> <span data-lang="nav_settings">Settings</span></div>
                    <div id="logoutBtn" style="color: var(--danger); border-top: 1px solid #f1f5f9;"><i class="fas fa-sign-out-alt"></i> <span data-lang="nav_logout">Logout</span></div>
                </div>
            </div>
        </div>
    </nav>

    <main class="dashboard-container">
        <!-- Control Center -->
        <div class="filter-section">
            <div class="filter-controls">
                <div class="filter-group">
                    <span class="filter-label">Analytics Scope</span>
                    <select id="reportScope" class="filter-select">
                        <option value="orders">Orders & Volume</option>
                        <option value="turnover">Turnover & Revenue</option>
                    </select>
                </div>
                <div class="filter-group">
                    <span class="filter-label">Time Period</span>
                    <select id="timeFilter" class="filter-select">
                        <option value="day">Day Wise Report</option>
                        <option value="week">Week Wise Report</option>
                        <option value="month">Month Wise Report</option>
                        <option value="year">Year Wise Report</option>
                    </select>
                </div>
            </div>
            <div style="margin-left: auto;">
                <button class="btn-explore" onclick="refreshDashboard()" style="padding: 10px 25px;"><i class="fas fa-sync-alt"></i> Update Metrics</button>
            </div>
        </div>

        <div class="stat-grid">
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-wallet"></i></div>
                <h4 style="font-size: 0.85rem; color: var(--text-light); text-transform: uppercase;">Total Revenue</h4>
                <p id="statRevenue" style="font-size: 1.8rem; font-weight: 800; color: var(--primary);">₹0</p>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-shopping-cart"></i></div>
                <h4 style="font-size: 0.85rem; color: var(--text-light); text-transform: uppercase;">Total Orders</h4>
                <p id="statOrders" style="font-size: 1.8rem; font-weight: 800; color: var(--primary);">0</p>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-calculator"></i></div>
                <h4 style="font-size: 0.85rem; color: var(--text-light); text-transform: uppercase;">Avg. Value</h4>
                <p id="statAvg" style="font-size: 1.8rem; font-weight: 800; color: var(--primary);">₹0</p>
            </div>
            <div class="stat-card">
                <div class="stat-icon"><i class="fas fa-chart-line"></i></div>
                <h4 style="font-size: 0.85rem; color: var(--text-light); text-transform: uppercase;">Growth Rate</h4>
                <p id="statGrowth" style="font-size: 1.8rem; font-weight: 800; color: var(--success);">+0%</p>
            </div>
        </div>

        <div class="dashboard-grid">
            <!-- Order Distribution (Pie) -->
            <div class="chart-card">
                <div class="chart-header">
                    <h3 style="font-weight: 700;">Service Distribution</h3>
                    <i class="fas fa-chart-pie" style="color: var(--accent);"></i>
                </div>
                <div class="chart-container">
                    <canvas id="pieChart"></canvas>
                </div>
            </div>

            <!-- Volume Analysis (Bar) -->
            <div class="chart-card">
                <div class="chart-header">
                    <h3 id="barTitle" style="font-weight: 700;">Volume Over Time</h3>
                    <i class="fas fa-chart-bar" style="color: var(--primary);"></i>
                </div>
                <div class="chart-container">
                    <canvas id="barChart"></canvas>
                </div>
            </div>

            <!-- Trend Breakdown (Histogram/Linear) -->
            <div class="chart-card full-width">
                <div class="chart-header">
                    <h3 id="trendTitle" style="font-weight: 700;">Operational Trends</h3>
                    <i class="fas fa-chart-line" style="color: var(--blue);"></i>
                </div>
                <div class="chart-container" style="height: 350px;">
                    <canvas id="trendChart"></canvas>
                </div>
            </div>
        </div>
    </main>

    <!-- Modals -->
    <div id="profileOverlay" class="modal-overlay">
        <div class="settings-modal" style="max-width: 450px;">
            <div class="modal-header">
                <h3><i class="fas fa-user-circle"></i> Manager Profile</h3>
                <button class="close-modal" onclick="document.getElementById('profileOverlay').style.display='none'">&times;</button>
            </div>
            <div class="profile-card-full" id="profileContent">
                <!-- Loaded via JS -->
                 <p style="padding: 2rem; text-align: center;">Loading profile...</p>
            </div>
        </div>
    </div>

    <div id="settingsOverlay" class="modal-overlay">
        <div class="settings-modal">
            <div class="modal-header">
                <h3><i class="fas fa-cog"></i> System Settings</h3>
                <button class="close-modal" onclick="document.getElementById('settingsOverlay').style.display='none'">&times;</button>
            </div>
            
            <div class="settings-body">
                <div class="settings-option">
                    <div class="opt-label"><i class="fas fa-paint-brush"></i> Personalize Theme</div>
                    <div class="theme-grid">
                        <div class="theme-box" onclick="window.dispatchEvent(new CustomEvent('set-theme', {detail: 'white'}))">
                            <div style="background:#fff; border:1px solid #ddd; width:100%; height:40px; border-radius:8px;"></div>
                            <span>White</span>
                        </div>
                        <div class="theme-box" onclick="window.dispatchEvent(new CustomEvent('set-theme', {detail: 'dark'}))">
                            <div style="background:#0f172a; width:100%; height:40px; border-radius:8px;"></div>
                            <span>Dark</span>
                        </div>
                        <div class="theme-box" onclick="window.dispatchEvent(new CustomEvent('set-theme', {detail: 'default'}))">
                            <div style="background:linear-gradient(to right, #fff 50%, #0f172a 50%); border:1px solid #ddd; width:100%; height:40px; border-radius:8px;"></div>
                            <span>Default</span>
                        </div>
                    </div>
                </div>

                <div class="settings-option">
                    <div class="opt-label"><i class="fas fa-language"></i> Choose Language</div>
                    <div class="theme-grid">
                        <button class="lang-btn" onclick="window.dispatchEvent(new CustomEvent('set-lang', {detail: 'en'}))">English</button>
                        <button class="lang-btn" onclick="window.dispatchEvent(new CustomEvent('set-lang', {detail: 'hi'}))">Hindi</button>
                        <button class="lang-btn" onclick="window.dispatchEvent(new CustomEvent('set-lang', {detail: 'te'}))">Telugu</button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Admin Footer -->
    <footer class="admin-footer">
        <div style="max-width: 1400px; margin: 0 auto;">
            <p>&copy; 2026 UJWAL GLOBAL ENGINEERING SERVICES (UGES). Managerial Analytics Dashboard.</p>
        </div>
    </footer>

    <script src="js/i18n.js"></script>
    <script type="module" src="js/manager-dashboard.js"></script>
</body>
</html>

```

## Partner Explorer (partner-explorer.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UGES | Partner Explorer</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --primary: #FF2E63;
            --blue: #3498db;
            --dark: #0f172a;
            --white: #ffffff;
            --bg-light: #f8fafc;
            --border: rgba(0, 0, 0, 0.08);
            --text-main: #1e293b;
            --text-dim: #64748b;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Outfit', sans-serif; }
        body { background: var(--bg-light); color: var(--text-main); font-family: 'Outfit', sans-serif; }

        .navbar {
            background: #fff;
            padding: 15px 5%;
            display: flex;
            align-items: center;
            box-shadow: 0 5px 20px rgba(0,0,0,0.05);
            position: sticky;
            top: 0; z-index: 1000;
            border-bottom: 1px solid var(--border);
        }

        .back-btn {
            background: none; border: none; font-size: 1.2rem; cursor: pointer; color: var(--text-main); margin-right: 20px;
            transition: transform 0.3s;
        }
        .back-btn:hover { transform: translateX(-5px); color: var(--primary); }

        .container { padding: 40px 5%; max-width: 1400px; margin: 0 auto; min-height: 80vh; }

        .header { margin-bottom: 40px; text-align: center; animation: fadeInDown 0.8s ease; }
        .header h1 { font-size: 2.5rem; font-weight: 800; color: var(--dark); letter-spacing: -0.5px; }
        .header p { color: var(--text-dim); margin-top: 8px; font-size: 1.1rem; }

        /* --- STEPS --- */
        .step-container { display: none; animation: fadeInUp 0.5s ease; width: 100%; }
        .step-container.active { display: block; }

        /* Step 1: Location Filter */
        .filter-box {
            background: rgba(255, 255, 255, 0.7); backdrop-filter: blur(15px); -webkit-backdrop-filter: blur(15px);
            padding: 40px; border-radius: 30px; border: 1px solid var(--border); box-shadow: 0 15px 50px rgba(0,0,0,0.05);
            max-width: 800px; margin: 0 auto; text-align: center;
            position: relative; overflow: hidden;
        }
        .filter-box::after {
            content: ''; position: absolute; inset: 0;
            background: radial-gradient(circle at 20% 20%, rgba(255, 46, 99, 0.05) 0 2px, transparent 0) 0 0 / 40px 40px,
                        radial-gradient(circle at 30% 30%, rgba(52, 152, 219, 0.04) 0 3px, transparent 0) 20px 20px / 60px 60px;
            opacity: 0.8; z-index: -1; animation: bubbleDrift 15s linear infinite;
        }

        .location-chips { display: flex; flex-wrap: wrap; gap: 15px; justify-content: center; margin-top: 30px; }
        .chip {
            padding: 12px 25px; border-radius: 35px; border: 1px solid var(--border);
            background: #fff; cursor: pointer; font-weight: 600; transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            box-shadow: 0 4px 10px rgba(0,0,0,0.04);
            position: relative; overflow: hidden;
        }
        .chip:hover { border-color: var(--primary); color: var(--primary); transform: translateY(-3px); box-shadow: 0 8px 20px rgba(255, 46, 99, 0.1); }
        .chip.active { background: var(--primary); color: #fff; border-color: var(--primary); }

        /* Step 2: Org Grid */
        .org-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 30px; margin-top: 30px; }
        .org-card {
            background: rgba(255, 255, 255, 0.85); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
            border-radius: 25px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.05);
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); cursor: pointer; border: 1px solid var(--border);
            position: relative; transform: translateZ(0);
        }
        .org-card::before {
            content: ''; position: absolute; inset: -2px;
            background: linear-gradient(110deg, transparent 0%, rgba(255, 46, 99, 0.3) 30%, transparent 60%);
            opacity: 0; transform: translateX(-100%); transition: all 0.8s cubic-bezier(.2,.8,.2,1); z-index: 2; pointer-events: none;
        }
        .org-card:hover { transform: translateY(-10px) scale(1.02); border-color: var(--primary); box-shadow: 0 25px 60px rgba(0,0,0,0.1); }
        .org-card:hover::before { opacity: 1; transform: translateX(100%); }

        .org-img { width: 100%; height: 220px; object-fit: cover; transition: transform 0.6s; }
        .org-card:hover .org-img { transform: scale(1.08); }
        .org-info { padding: 25px; text-align: center; position: relative; z-index: 3; }
        .org-name { font-size: 1.4rem; font-weight: 800; margin-bottom: 15px; color: var(--dark); }
        .btn-explore {
            background: var(--primary); color: #fff; border: none; padding: 12px 25px;
            border-radius: 12px; font-weight: 700; cursor: pointer; width: 100%; transition: all 0.3s;
            box-shadow: 0 4px 15px rgba(255, 46, 99, 0.2);
        }
        .btn-explore:hover { background: #e82455; transform: scale(1.02); }

        .items-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 30px; margin-top: 30px; }
        .item-card {
            background: #fff; border-radius: 25px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.05);
            border: 1px solid var(--border); padding: 20px; transition: all 0.4s;
            display: flex; flex-direction: column;
            position: relative;
        }
        .item-card:hover { transform: translateY(-8px); border-color: var(--blue); box-shadow: 0 15px 40px rgba(0,0,0,0.08); }
        .item-img { width: 100%; height: 200px; object-fit: cover; border-radius: 18px; margin-bottom: 20px; }
        .item-title { font-size: 1.25rem; font-weight: 800; margin-bottom: 8px; color: var(--dark); }
        .item-desc { 
            font-size: 0.95rem; color: var(--text-dim); margin-bottom: 20px; 
            display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
            line-clamp: 2;
            overflow: hidden; line-height: 1.5; min-height: 2.85rem;
        }
        .item-price { 
            font-size: 1.2rem; font-weight: 800; color: var(--primary); margin-bottom: 20px; 
            background: rgba(255,46,99,0.05); display: inline-block; padding: 6px 15px; border-radius: 12px;
        }
        .btn-buy {
            background: #25D366; color: #fff; border: none; padding: 16px;
            border-radius: 18px; font-weight: 800; cursor: pointer; width: 100%;
            display: flex; align-items: center; justify-content: center; gap: 10px; transition: all 0.3s;
            box-shadow: 0 5px 15px rgba(37, 211, 102, 0.2); text-transform: uppercase; letter-spacing: 1px;
            font-size: 0.85rem;
        }
        .btn-buy:hover { background: #20BA56; transform: scale(1.03); box-shadow: 0 10px 25px rgba(37, 211, 102, 0.3); }
        .btn-secondary { background: #64748b; margin-top: auto; }

        .loading-overlay {
            position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(255,255,255,0.85); backdrop-filter: blur(10px);
            display: flex; justify-content: center; align-items: center; font-size: 1.5rem; font-weight: 700; z-index: 10000;
        }

        @keyframes fadeInDown { from { opacity: 0; transform: translateY(-30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes bubbleDrift { 0% { background-position: 0 0; } 100% { background-position: 100px 100px; } }

        @media (max-width: 768px) {
            .org-grid { grid-template-columns: 1fr; }
            .items-grid { grid-template-columns: 1fr; }
            .header h1 { font-size: 2rem; }
            .filter-box { padding: 25px; }
        }

        /* --- Search Bar Styles --- */
        .search-wrapper {
            margin-bottom: 25px;
            position: relative;
            width: 100%;
            max-width: 500px;
            margin: 0 auto 30px;
        }

        .search-bar {
            width: 100%;
            padding: 16px 25px 16px 55px;
            border-radius: 20px;
            border: 2px solid var(--border);
            background: #fff;
            font-size: 1rem;
            font-weight: 600;
            color: var(--dark);
            transition: all 0.3s ease;
            box-shadow: 0 10px 25px rgba(0,0,0,0.03);
            outline: none;
        }

        .search-bar:focus {
            border-color: var(--primary);
            box-shadow: 0 15px 35px rgba(255, 46, 99, 0.1);
        }

        .search-icon {
            position: absolute;
            left: 20px;
            top: 50%;
            transform: translateY(-50%);
            color: var(--text-dim);
            font-size: 1.2rem;
            pointer-events: none;
            transition: color 0.3s;
        }

        .search-bar:focus + .search-icon {
            color: var(--primary);
        }
        .notification-container {
            position: fixed; bottom: 20px; right: 20px; z-index: 10000;
            display: flex; flex-direction: column; gap: 10px;
        }
        .toast {
            padding: 12px 25px; border-radius: 10px; color: #fff; font-weight: 600;
            animation: slideInRight 0.3s ease;
        }
        .toast-green { background: #10b981; }
        .toast-yellow { background: #f59e0b; }
        @keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    </style>
</head>
<body>
    <nav class="navbar">
        <button class="back-btn" id="navBack"><i class="fas fa-arrow-left"></i></button>
        <img src="assets/logo.png" alt="Logo" style="height: 35px; margin-right: 10px;">
        <span style="font-weight: 800; letter-spacing: 1px;">UGES PARTNER EXPLORER</span>
    </nav>

    <div class="container">
        <div class="header">
            <h1 id="categoryTitle">Industry Category</h1>
            <p>Find the best local partners near you.</p>
        </div>

        <!-- STEP 1: SELECT LOCATION -->
        <div class="step-container active" id="stepLocation">
            <div class="filter-box">
                <h3>Select Your Location</h3>
                <p style="color: var(--text-dim); margin-bottom: 25px;">Showing locations where partners are active.</p>
                
                <!-- Search Bar -->
                <div class="search-wrapper">
                    <input type="text" id="locationSearch" class="search-bar" placeholder="enter youre location to search">
                    <i class="fas fa-search search-icon"></i>
                </div>

                <div class="location-chips" id="locationList">
                    <!-- Dynamic locations chips -->
                    <p style="opacity: 0.5;">Searching for partners...</p>
                </div>
            </div>
        </div>

        <!-- STEP 2: SELECT ORGANIZATION -->
        <div class="step-container" id="stepOrgs">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <h3 id="locationHeadline">Partners in [Location]</h3>
                <button class="chip" onclick="showStep('stepLocation')">Change Location</button>
            </div>
            <div class="org-grid" id="orgGrid"></div>
        </div>

        <!-- STEP 3: ITEMS -->
        <div class="step-container" id="stepItems">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <h3 id="orgHeadline">Items by [Organization]</h3>
                <button class="chip" onclick="showStep('stepOrgs')">Back to Partners</button>
            </div>
            <div class="items-grid" id="itemsGrid"></div>
        </div>
    </div>

    <div id="loading" class="loading-overlay" style="display: none;">
        <div style="text-align: center;">
            <i class="fas fa-circle-notch fa-spin"></i><br>
            <span style="font-size: 1rem; margin-top: 10px; display: block;">Fetching data...</span>
        </div>
    </div>

    <div id="notificationArea" class="notification-container"></div>

    <script type="module">
        import { db, collection, getDocs, doc, getDoc, setDoc, query, where, onSnapshot, addDoc, deleteDoc } from './js/script.js';

        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('cat');
        document.getElementById('categoryTitle').textContent = category;

        let allPartners = [];
        let selectedLocation = '';
        let selectedPartner = null;

        document.getElementById('navBack').addEventListener('click', () => {
            const active = document.querySelector('.step-container.active').id;
            if (active === 'stepLocation') {
                if (window.history.length > 1) window.history.back();
                else window.location.href = 'home.html';
            }
            else if (active === 'stepOrgs') showStep('stepLocation');
            else showStep('stepOrgs');
        });

        async function init() {
            showLoading(true);
            allPartners = []; // Reset current list
            try {
                // Fetch all suppliers to perform comprehensive discovery
                const snap = await getDocs(collection(db, "suppliers"));
                
                // Trim and normalize the search category from the URL
                const urlCat = (category || "").trim().toLowerCase();
                
                snap.forEach(d => {
                    const data = d.data();
                    // Check for multiple possible category field names (category, Category, industry, Industry)
                    const rawCat = data.category || data.Category || data.industry || data.Industry || "";
                    const partnerCat = rawCat.toString().trim().toLowerCase();
                    
                    // Match category (unifying slashes and common naming variations)
                    if (partnerCat === urlCat || partnerCat.replace(/\s/g, '') === urlCat.replace(/\s/g, '')) {
                        // Sometimes saved as location, Location, opLocation, suppliedLocation, or region
                        const rawLoc = data.location || data.Location || data.opLocation || data.suppliedLocation || data.region || data.address || "";
                        const normalizedLoc = (rawLoc || "").toString().trim();
                        
                        allPartners.push({ 
                            ...data, 
                            id: d.id,
                            location: normalizedLoc || "Global" // Standardize with a fallback
                        });
                    }
                });

                const list = document.getElementById('locationList');
                if (allPartners.length === 0) {
                    list.innerHTML = `<div style="text-align:center; padding: 2rem; opacity: 0.7;">
                        <i class="fas fa-search" style="font-size: 2rem; margin-bottom: 1rem; display: block;"></i>
                        <p>No partners found for category: <b>${category}</b> yet.</p>
                        <p style="font-size: 0.85rem; margin-top: 5px;">We're currently onboarding ${category} specialists in your area.</p>
                    </div>`;
                } else {
                    // Extract unique locations with normalization (Title Case) to avoid duplicates like "Vijayawada" vs "vijayawada"
                    const locationsSet = new Set();
                    allPartners.forEach(p => {
                        const l = p.location;
                        if (l && l.length > 1) {
                            const formatted = l.toLowerCase().split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
                            locationsSet.add(formatted);
                            // Also update the object's location property for filtering
                            p.location = formatted;
                        } else if (l === "Global") {
                            locationsSet.add("Global");
                        }
                    });
                    
                    const locations = Array.from(locationsSet).sort();
                    
                    if (locations.length === 0) {
                        list.innerHTML = `<div style="text-align:center; padding: 2rem; opacity: 0.7;">
                            <i class="fas fa-map-marker-slash" style="font-size: 2rem; margin-bottom: 1rem; display: block;"></i>
                            <p>We found ${allPartners.length} partners, but they haven't specified their service area yet.</p>
                        </div>`;
                    } else {
                        renderLocationChips(locations);
                        
                        // Setup search functionality
                        const searchInput = document.getElementById('locationSearch');
                        searchInput.addEventListener('input', (e) => {
                            const query = e.target.value.toLowerCase().trim();
                            if (!query) {
                                renderLocationChips(locations);
                                return;
                            }

                            // Filter and sort: matches at top, others below
                            const matches = locations.filter(loc => loc.toLowerCase().includes(query));
                            const nonMatches = locations.filter(loc => !loc.toLowerCase().includes(query));
                            
                            // Combine them as requested: matching first, then the rest
                            renderLocationChips([...matches, ...nonMatches], query);
                        });
                    }
                }
            } catch (err) {
                console.error("Critical discovery error:", err);
                document.getElementById('locationList').innerHTML = `<p style="color: var(--primary); padding: 2rem; text-align:center;">
                    <i class="fas fa-wifi"></i> Discovery synchronization failed. Please check your connection.</p>`;
            }
            showLoading(false);
        }

        function renderLocationChips(locs, query = "") {
            const list = document.getElementById('locationList');
            list.innerHTML = '';
            
            locs.forEach(loc => {
                const chip = document.createElement('div');
                chip.className = 'chip';
                
                // Highlight matches if search is active
                if (query && loc.toLowerCase().includes(query)) {
                    chip.style.borderColor = 'var(--primary)';
                    chip.style.backgroundColor = 'rgba(255, 46, 99, 0.05)';
                    chip.innerHTML = `<i class="fas fa-map-marker-alt" style="margin-right: 8px;"></i>${loc}`;
                } else {
                    chip.textContent = loc;
                }
                
                chip.onclick = () => selectLocation(loc);
                list.appendChild(chip);
            });
        }

        window.selectLocation = (loc) => {
            selectedLocation = loc;
            document.getElementById('locationHeadline').textContent = `Partners in ${loc}`;
            const grid = document.getElementById('orgGrid');
            grid.innerHTML = '';
            
            const filtered = allPartners.filter(p => p.location === loc);
            filtered.forEach(p => {
                const card = document.createElement('div');
                card.className = 'org-card';
                card.innerHTML = `
                    <img src="${p.photo}" class="org-img">
                    <div class="org-info">
                        <div class="org-name">${p.name}</div>
                        <button class="btn-explore">Explore Items</button>
                    </div>
                `;
                card.onclick = () => selectPartner(p);
                grid.appendChild(card);
            });
            showStep('stepOrgs');
        }

        async function selectPartner(partner) {
            selectedPartner = partner;
            document.getElementById('orgHeadline').textContent = `Items by ${partner.name}`;
            showLoading(true);
            const grid = document.getElementById('itemsGrid');
            grid.innerHTML = '';

            try {
                const itemSnap = await getDocs(collection(db, "suppliers", partner.id, "items"));
                if (itemSnap.empty) {
                    grid.innerHTML = '<p style="grid-column:1/-1; text-align:center;">This partner has no items listed.</p>';
                } else {
                    itemSnap.forEach(d => {
                        const item = d.data();
                        const card = document.createElement('div');
                        card.className = 'item-card';
                        card.id = `item-card-${item.id}`;
                        
                        const img = document.createElement('img');
                        img.src = item.photo;
                        img.className = 'item-img';
                        card.appendChild(img);

                        const title = document.createElement('h4');
                        title.className = 'item-title';
                        title.textContent = item.title;
                        card.appendChild(title);

                        const desc = document.createElement('p');
                        desc.className = 'item-desc';
                        desc.textContent = item.description;
                        card.appendChild(desc);

                        const price = document.createElement('p');
                        price.className = 'item-price';
                        price.textContent = `₹${item.minPrice} - ₹${item.maxPrice}`;
                        card.appendChild(price);

                        const btnContainer = document.createElement('div');
                        btnContainer.style.display = 'flex';
                        btnContainer.style.flexDirection = 'column';
                        btnContainer.style.gap = '10px';
                        btnContainer.style.marginTop = 'auto'; // Push to bottom

                        const quoteBtn = document.createElement('button');
                        quoteBtn.className = 'btn-buy';
                        quoteBtn.id = `quote-btn-${item.id}`;
                        quoteBtn.innerHTML = '<i class="fab fa-whatsapp"></i> Send for Quotation';
                        quoteBtn.onclick = (e) => {
                            e.stopPropagation();
                            sendQuotationRequest(item, partner);
                        };
                        btnContainer.appendChild(quoteBtn);

                        const completeBtn = document.createElement('button');
                        completeBtn.className = 'btn-buy btn-secondary';
                        completeBtn.id = `complete-btn-${item.id}`;
                        completeBtn.disabled = true;
                        completeBtn.innerHTML = '<i class="fas fa-check-circle"></i> Quotation Completed';
                        completeBtn.onclick = (e) => {
                            e.stopPropagation();
                            const orderId = completeBtn.getAttribute('data-order-id');
                            window.location.href = `product-payment.html?orderId=${orderId}`;
                        };
                        btnContainer.appendChild(completeBtn);

                        const cancelBtn = document.createElement('button');
                        cancelBtn.className = 'btn-buy';
                        cancelBtn.id = `cancel-btn-${item.id}`;
                        cancelBtn.style.background = '#64748b';
                        cancelBtn.style.display = 'none'; // Hidden until quotation complete
                        cancelBtn.innerHTML = '<i class="fas fa-times-circle"></i> Cancel Order';
                        cancelBtn.onclick = (e) => {
                            e.stopPropagation();
                            const orderId = cancelBtn.getAttribute('data-order-id');
                            window.cancelProductOrder(orderId, partner.id);
                        };
                        btnContainer.appendChild(cancelBtn);

                        card.appendChild(btnContainer);
                        grid.appendChild(card);
                    });
                }
            } catch (err) {
                console.error(err);
            }
            showLoading(false);
            showStep('stepItems');
        }

        async function sendQuotationRequest(item, partner) {
            const customerEmail = localStorage.getItem('uges_customer_email');
            let customerData = { name: 'Guest Customer', phone: 'Unknown' };

            try {
                if (customerEmail) {
                    const cSnap = await getDoc(doc(db, "customers", customerEmail));
                    if (cSnap.exists()) customerData = cSnap.data();
                }

                const orderData = {
                    type: 'product',
                    itemId: item.id,
                    itemName: item.title,
                    itemPhoto: item.photo,
                    partnerId: partner.id,
                    partnerName: partner.name,
                    partnerPhone: partner.phone || partner.whatsapp || '9346686110',
                    customerName: customerData.name,
                    customerEmail: customerEmail || 'guest',
                    customerPhone: customerData.phone || customerData.whatsapp || 'Unknown',
                    status: 'quotation_pending',
                    quotation_status: 'pending',
                    timestamp: Date.now()
                };

                const orderRef = await addDoc(collection(db, "product_orders"), orderData);
                const orderId = orderRef.id;

                // 2. Create initial entry in Partner History (using setDoc with orderId)
                await setDoc(doc(db, "suppliers", partner.id, "history", orderId), {
                    ...orderData,
                    orderId: orderId,
                    payment_status: 'pending'
                });

                setupOrderListener(orderId, item.id);

                const btn = document.getElementById(`quote-btn-${item.id}`);
                btn.disabled = true;
                btn.style.background = '#94a3b8';
                btn.innerHTML = '<i class="fas fa-clock"></i> Waiting for Admin...';

                const adminPhone = "9346686110";
                const negotiationLink = `${window.location.origin}/admin-product-quotation.html?orderId=${orderId}`;
                
                const partnerMobile = partner.phone || partner.whatsapp || 'N/A';
                
                const message = `*UGES PRODUCT QUOTATION*\n\n` +
                    `*Supplier/Partner Details*\n` +
                    `Name: ${partner.name}\n` +
                    `Mobile: ${partnerMobile}\n\n` +
                    `*Customer Details*\n` +
                    `Name: ${customerData.name}\n` +
                    `Phone: ${customerData.phone || 'N/A'}\n\n` +
                    `*Item Details*\n` +
                    `Title: ${item.title}\n` +
                    `ID: ${item.id}\n\n` +
                    `*NEGOTIATION LINK:*\n${negotiationLink}`;
                
                window.open(`https://wa.me/${adminPhone}?text=${encodeURIComponent(message)}`, '_blank');
            } catch (err) {
                console.error("Quotation request failed:", err);
                alert("Failed to send request.");
            }
        }

        function setupOrderListener(orderId, itemId) {
            onSnapshot(doc(db, "product_orders", orderId), async (snap) => {
                if (snap.exists()) {
                    const data = snap.data();
                    if (data.quotation_status === 'completed') {
                        const completeBtn = document.getElementById(`complete-btn-${itemId}`);
                        const cancelBtn = document.getElementById(`cancel-btn-${itemId}`);
                        
                        // Calculate GST
                        const negotiated = parseFloat(data.negotiated_amount || 0);
                        const gst = negotiated * 0.18;
                        const finalAmount = Math.ceil(negotiated + gst);

                        // Fetch Customer State from memory or Firestore
                        let customerState = localStorage.getItem('uges_customer_state') || '';
                        if (!customerState && data.customerEmail) {
                            try {
                                const cSnap = await getDoc(doc(db, "customers", data.customerEmail));
                                if (cSnap.exists()) {
                                    customerState = cSnap.data().state || '';
                                }
                            } catch (e) {
                                console.error("Error fetching state:", e);
                            }
                        }

                        let gstMessage = "";
                        const stateStr = customerState || 'your state';
                        if (stateStr.toLowerCase() === "andhra pradesh") {
                            gstMessage = `your'e from ${stateStr} so you just also wants to pay 9% SGST and 9% cgst`;
                        } else {
                            gstMessage = `your'e state is ${stateStr} so you want pay 18%gst`;
                        }

                        if (completeBtn) {
                            completeBtn.disabled = false;
                            completeBtn.style.background = '#FF2E63';
                            completeBtn.setAttribute('data-order-id', orderId);
                            completeBtn.innerHTML = `
                                <div style="display:flex; flex-direction:column; align-items:center; gap:5px; padding:10px;">
                                    <span><i class="fas fa-check-circle"></i> Quotation Approved (₹${finalAmount})</span>
                                    <small style="text-transform:none; font-size:0.75rem; opacity:0.9; line-height:1.2;">${gstMessage}</small>
                                </div>
                            `;
                            
                            const quoteBtn = document.getElementById(`quote-btn-${itemId}`);
                            if (quoteBtn) quoteBtn.innerHTML = '<i class="fab fa-whatsapp"></i> Quotation Set';
                        }

                        if (cancelBtn) {
                            cancelBtn.style.display = 'flex';
                            cancelBtn.setAttribute('data-order-id', orderId);
                        }
                    }
                }
            });
        }

        window.cancelProductOrder = async (orderId, partnerId) => {
            const confirmCancel = confirm("Are you sure you want to cancel this product order?");
            if (!confirmCancel) return;

            try {
                // Delete from product_orders
                await deleteDoc(doc(db, "product_orders", orderId));
                // Delete from supplier history
                await deleteDoc(doc(db, "suppliers", partnerId, "history", orderId));
                
                alert("Product order cancelled.");
                window.location.href = 'home.html';
            } catch (err) {
                console.error("Cancellation error:", err);
                alert("Failed to cancel order.");
            }
        };


        window.showStep = function(id) {
            document.querySelectorAll('.step-container').forEach(s => s.classList.remove('active'));
            document.getElementById(id).classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };

        function showLoading(show) {
            document.getElementById('loading').style.display = show ? 'flex' : 'none';
        }

        init();
    </script>
</body>
</html>

```

## Payment Page (payment-page.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Financial Settlement | UGES</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root { 
            --blue: #1e293b; 
            --green: #22c55e; 
            --pink: #FF2E63; 
            --border: rgba(0,0,0,0.05); 
            --primary: #3b82f6; 
        }
        
        body { 
            font-family: 'Outfit', sans-serif; 
            margin: 0; 
            background: radial-gradient(circle at 10% 10%, rgba(255, 46, 99, 0.05) 0%, transparent 40%),
                        radial-gradient(circle at 90% 90%, rgba(59, 130, 246, 0.05) 0%, transparent 40%),
                        #f8fafc; 
            padding: 2rem; 
            min-height: 100vh;
        }

        .payment-card { 
            background: rgba(255, 255, 255, 0.8); 
            backdrop-filter: blur(20px); 
            -webkit-backdrop-filter: blur(20px);
            padding: 3rem; 
            border-radius: 40px; 
            box-shadow: 0 25px 80px rgba(0,0,0,0.06); 
            max-width: 550px; 
            margin: 2rem auto; 
            text-align: center; 
            border: 1px solid rgba(255,255,255,0.4);
            animation: slideUp 0.8s cubic-bezier(0.165, 0.84, 0.44, 1);
        }

        @keyframes slideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }

        .total-display-box {
            background: linear-gradient(135deg, var(--blue), #334155);
            padding: 2.5rem;
            border-radius: 30px;
            color: #fff;
            margin-bottom: 2.5rem;
            box-shadow: 0 15px 35px rgba(30, 41, 59, 0.2);
            position: relative;
            overflow: hidden;
        }

        .total-display-box::after {
            content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%;
            background: linear-gradient(110deg, transparent 0%, rgba(255,255,255,0.05) 45%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.05) 55%, transparent 100%);
            transform: translateX(-100%); animation: shimmer 3s infinite;
        }
        @keyframes shimmer { 100% { transform: translateX(100%); } }

        .amount-display { font-size: 3.5rem; font-weight: 800; margin: 10px 0; display: flex; align-items: center; justify-content: center; gap: 10px; }
        .amount-display span { letter-spacing: -2px; }

        .breakdown {
            display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 2.5rem;
        }
        .breakdown-item {
            background: #fff; padding: 15px; border-radius: 18px; border: 1px solid var(--border);
            text-align: left;
        }
        .breakdown-item small { color: #94a3b8; display: block; margin-bottom: 5px; font-weight: 600; text-transform: uppercase; font-size: 0.7rem; }
        .breakdown-item b { font-size: 1.1rem; color: var(--blue); }

        .quote-input-group {
            background: #f1f5f9; padding: 25px; border-radius: 25px; margin-bottom: 2.5rem; text-align: left;
        }
        .quote-label { display: block; margin-bottom: 12px; font-weight: 700; color: #475569; font-size: 0.95rem; }
        .input-wrapper { display: flex; gap: 10px; }
        .amount-input-box { 
            flex: 1; border: 2px solid #fff; border-radius: 15px; padding: 12px 20px; font-size: 1.2rem; outline: none; transition: 0.3s; 
            font-family: inherit; font-weight: 700;
        }
        .btn-apply {
            background: var(--blue); color: #fff; border: none; padding: 0 25px; border-radius: 15px; 
            font-weight: 800; cursor: pointer; transition: 0.3s;
        }
        .btn-apply:hover { background: var(--pink); transform: scale(1.05); }

        .method-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 2.5rem; }
        @media (min-width: 480px) { .method-grid { grid-template-columns: repeat(3, 1fr); } }

        .method-btn {
            border: 2px solid #f1f5f9; padding: 1.2rem; border-radius: 20px; cursor: pointer; transition: 0.3s;
            display: flex; flex-direction: column; align-items: center; gap: 8px; font-weight: 700; background: #fff;
        }
        .method-btn:hover { transform: translateY(-3px); border-color: var(--pink); box-shadow: 0 10px 20px rgba(0,0,0,0.05); }
        .method-btn.active { background: var(--blue); color: #fff; border-color: var(--blue); }
        .method-icon { width: 45px; height: 45px; display: flex; align-items: center; justify-content: center; background: #f8fafc; border-radius: 12px; transition: 0.3s; font-size: 1.4rem; }
        .method-btn.active .method-icon { background: rgba(255,255,255,0.1); color: #fff; }

        .btn-pay { 
            background: var(--pink); color: #fff; border: none; padding: 1.5rem; border-radius: 20px; 
            font-weight: 800; width: 100%; cursor: pointer; font-size: 1.2rem; transition: 0.4s; 
            box-shadow: 0 15px 35px rgba(255, 46, 99, 0.3); text-transform: uppercase; letter-spacing: 1px;
        }
        .btn-pay:hover { transform: scale(1.02); filter: brightness(1.1); }
        .btn-pay:disabled { opacity: 0.5; cursor: not-allowed; transform: none; box-shadow: none; }

        /* Scanner Modal */
        #scannerModal {
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(15, 23, 42, 0.95); backdrop-filter: blur(15px); z-index: 9999; display: none;
            align-items: center; justify-content: center;
        }
        .scanner-window {
            background: #fff; border-radius: 35px; padding: 3rem; width: 90%; max-width: 450px; text-align: center;
            animation: popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        @keyframes popIn { from { transform: scale(0.8); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .scanner-img { width: 100%; border-radius: 25px; margin-bottom: 2rem; border: 1px solid #eee; padding: 20px; }
        .btn-completed { background: var(--green); color: #fff; border: none; padding: 1.2rem; border-radius: 18px; font-weight: 800; width: 100%; cursor: pointer; font-size: 1.1rem; }
    </style>
</head>
<body>

    <div class="payment-card">
        <h1 style="font-size: 1.2rem; color: #94a3b8; font-weight: 700; margin-bottom: 2rem; letter-spacing: 2px;">PAYMENT SETTLEMENT</h1>
        
        <div class="total-display-box">
            <p style="margin:0; font-size: 0.9rem; font-weight: 700; opacity: 0.8; text-transform: uppercase;">Total Payable Amount</p>
            <div class="amount-display">
                <span style="font-size: 1.8rem; margin-top: 10px;">₹</span>
                <span id="finalVal">--</span>
            </div>
        </div>

        <div class="breakdown" style="grid-template-columns: repeat(3, 1fr);">
            <div class="breakdown-item">
                <small>Analyzation Fee</small>
                <b>₹ <span id="analyzationVal">0</span></b>
                <p id="kmText" style="margin:5px 0 0; font-size: 0.65rem; color: #94a3b8;">(0 km @ ₹5/km)</p>
            </div>
            <div class="breakdown-item">
                <small>Quotation Fee</small>
                <b>₹ <span id="quoteValDisplay">0</span></b>
            </div>
            <div class="breakdown-item">
                <small>GST (18%)</small>
                <b>₹ <span id="gstValDisplay">0</span></b>
            </div>
        </div>

        <div class="quote-input-group" style="display: none;">
            <label class="quote-label">Additional Quotation Amount:</label>
            <div class="input-wrapper">
                <input type="number" id="manualAmount" class="amount-input-box" placeholder="₹ 0.00">
                <button class="btn-apply" onclick="updateTotals()">Apply</button>
            </div>
        </div>

        <p style="text-align: left; font-weight: 800; color: var(--blue); margin-bottom: 1.2rem; font-size: 1rem;">Payment Mode:</p>
        <div class="method-grid">
            <div class="method-btn active" id="btnCash" onclick="selectMethod('cash', event)">
                <div class="method-icon"><i class="fas fa-money-bill-wave" style="color: #22c55e;"></i></div>
                <span class="method-name">Cash</span>
            </div>
            <div class="method-btn" onclick="selectMethod('gpay', event)">
                <div class="method-icon"><i class="fab fa-google-pay" style="color: #4285F4; font-size: 2rem;"></i></div>
                <span class="method-name">GPay</span>
            </div>
            <div class="method-btn" onclick="selectMethod('phonepe', event)">
                <div class="method-icon"><i class="fas fa-paper-plane" style="color: #6739B7;"></i></div>
                <span class="method-name">PhonePe</span>
            </div>
            <div class="method-btn" onclick="selectMethod('paytm', event)">
                <div class="method-icon"><i class="fas fa-wallet" style="color: #00b9f1;"></i></div>
                <span class="method-name">Paytm</span>
            </div>
            <div class="method-btn" onclick="selectMethod('navi', event)">
                <div class="method-icon"><i class="fas fa-university" style="color: #FF5722;"></i></div>
                <span class="method-name">Navi</span>
            </div>
        </div>

        <button class="btn-pay" id="payBtn" onclick="processPayment()">Confirm Payment</button>
    </div>

    <!-- Payment Confirmation Modal -->
    <div id="scannerModal">
        <div class="scanner-window">
             <h3 id="scannerTitle">Payment Redirection</h3>
             <div style="background: rgba(34, 197, 94, 0.05); border-radius: 25px; padding: 30px; margin-bottom: 2rem; border: 2px dashed var(--green);">
                <i class="fas fa-mobile-alt" style="font-size: 4rem; color: var(--green); margin-bottom: 15px;"></i>
                <p style="font-weight: 600; color: var(--blue);">We've redirected you to your payment app. Please complete the payment of ₹<span id="displayAmount">--</span> and come back here.</p>
             </div>
             <button class="btn-completed" onclick="finalizeMission()">I've Completed the Payment</button>
             <button style="margin-top:15px; background:none; border:none; color:#64748b; font-weight:700; cursor:pointer;" onclick="document.getElementById('scannerModal').style.display='none'">Go Back</button>
        </div>
    </div>

    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
        import { getFirestore, doc, getDoc, updateDoc, collection, addDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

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

        const urlParams = new URLSearchParams(window.location.search);
        const orderId = urlParams.get('orderId');

        let currentMethod = 'cash';
        let orderData = null;
        let analyzationFee = 0;
        let negotiatedAmount = 0;

        async function init() {
            if(!orderId) {
                alert("Order ID missing!");
                window.location.href = 'home.html';
                return;
            }
            const snap = await getDoc(doc(db, "orders", orderId));
            if (!snap.exists()) {
                alert("Order not found!");
                return;
            }
            orderData = snap.data();
            
            // 1. Calculate Distance-based Analyzation Fee (₹5/KM)
            let distance = 0;
            if (orderData.customer_lat && orderData.customer_lng && 
                orderData.engineer_start_lat && orderData.engineer_start_lng) {
                
                distance = calculateDistance(
                    orderData.customer_lat, orderData.customer_lng,
                    orderData.engineer_start_lat, orderData.engineer_start_lng
                );
                
                analyzationFee = Math.ceil(distance * 5); 
            } else {
                analyzationFee = 50; 
            }

            // 2. Fetch Negotiated Amount (from admin link entry)
            negotiatedAmount = orderData.negotiated_amount || 0;

            document.getElementById('analyzationVal').innerText = analyzationFee;
            document.getElementById('kmText').innerText = `(${distance.toFixed(2)} km @ ₹5/km)`;
            document.getElementById('quoteValDisplay').innerText = negotiatedAmount;
            
            // 3. Set Total based on Outcome
            updateTotals();
        }

        function calculateDistance(lat1, lon1, lat2, lon2) {
            const R = 6371;
            const dLat = (lat2 - lat1) * Math.PI / 180;
            const dLon = (lon2 - lon1) * Math.PI / 180;
            const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
                      Math.sin(dLon/2) * Math.sin(dLon/2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
            return R * c;
        }

        window.updateTotals = () => {
            let baseTotal = 0;
            if (orderData.outcome === 'pending') {
                baseTotal = analyzationFee;
                document.getElementById('quoteValDisplay').innerText = "0 (Work Pending)";
            } else {
                baseTotal = analyzationFee + negotiatedAmount;
            }
            
            const gst = baseTotal * 0.18;
            const final = Math.ceil(baseTotal + gst);
            
            document.getElementById('gstValDisplay').innerText = Math.round(gst);
            document.getElementById('finalVal').innerText = final;
        };

        window.selectMethod = (method, e) => {
            currentMethod = method;
            document.querySelectorAll('.method-btn').forEach(btn => btn.classList.remove('active'));
            if (e) {
                const btn = e.currentTarget.closest('.method-btn') || e.currentTarget;
                if (btn) btn.classList.add('active');
            } else if (method === 'cash') {
                const btn = document.getElementById('btnCash');
                if (btn) btn.classList.add('active');
            }
        };

        window.processPayment = async () => {
            const baseCharge = orderData.outcome === 'pending' ? analyzationFee : (analyzationFee + negotiatedAmount);
            const gstAmount = baseCharge * 0.18;
            const totalToPay = Math.ceil(baseCharge + gstAmount);
            
            if(totalToPay <= 0) { 
                alert("Total amount must be greater than 0!"); 
                return; 
            }

            const btn = document.getElementById('payBtn');
            btn.disabled = true;
            btn.innerText = "Processing...";

            const paymentLog = {
                orderId: orderId,
                customer_name: orderData.customer_name || 'Guest',
                customer_phone: orderData.customer_phone || orderData.phone || '',
                services: orderData.services || [],
                engineer_id: orderData.engineer_id || 'Unknown',
                method: currentMethod,
                amount: totalToPay,
                negotiated_amount: negotiatedAmount,
                analyzation_fee: analyzationFee,
                timestamp: new Date().toISOString()
            };

            try {
                await addDoc(collection(db, "accountant_dashboard"), paymentLog);
                const orderRef = doc(db, "orders", orderId);
                await updateDoc(orderRef, {
                    calculated_charge: totalToPay,
                    negotiated_amount: negotiatedAmount,
                    analyzation_fee: analyzationFee,
                    payment_method: currentMethod
                });

                if(currentMethod !== 'cash') {
                    initiateUPIPayment(currentMethod, totalToPay);
                } else {
                    await window.finalizeMission();
                }
            } catch (error) {
                console.error("PAYMENT: Error logging payment:", error);
                alert("Failed to process payment. Check connection.");
                btn.disabled = false;
                btn.innerText = "Confirm Payment";
            }
        };

        function initiateUPIPayment(method, total) {
            const upiIds = {
                phonepe: '7989141037-2@ibl',
                navi: '7989141037@naviaxis',
                paytm: '7989141037@ptyes',
                gpay: 'ujwalborra2224@okaxis'
            };

            const upiId = upiIds[method] || '7989141037-2@ibl';
            const formattedAmount = parseFloat(total).toFixed(2);
            const upiUri = `upi://pay?pa=${upiId}&pn=UGES&am=${formattedAmount}&cu=INR&tn=${encodeURIComponent('Payment to UGES for Service ' + orderId)}`;

            console.log("UPI Redirect:", upiUri);
            document.getElementById('displayAmount').innerText = formattedAmount;

            // Feedback alert
            alert(`Opening ${method.toUpperCase()} for ₹${formattedAmount}. Proceed to pay.`);

            try {
                window.location.assign(upiUri);
                document.getElementById('scannerModal').style.display = 'flex';
            } catch (err) {
                console.error("Deep link failed:", err);
                alert("Could not open " + method.toUpperCase() + ". Please manually pay to: " + upiId);
            }
        }

        window.finalizeMission = async () => {
            try {
                const orderRef = doc(db, "orders", orderId);
                await updateDoc(orderRef, {
                    status: 'archived',
                    payment_completed: true,
                    payment_method: currentMethod
                });
                
                alert("Payment Completed Successfully!");
                window.location.href = 'home.html';
            } catch (error) {
                console.error("PAYMENT: Error finalizing mission:", error);
                alert("Error finalizing settlement.");
            }
        };

        init();
    </script>
</body>
</html>

```

## Product Payment (product-payment.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Product Payment | UGES</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root { --primary: #FF2E63; --blue: #3498db; --bg: #f8fafc; }
        * { box-sizing: border-box; }
        body { font-family: 'Outfit', sans-serif; background: var(--bg); display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 20px; }
        .payment-card { background: #fff; padding: 30px; border-radius: 30px; box-shadow: 0 20px 50px rgba(0,0,0,0.1); width: 100%; max-width: 450px; text-align: center; }
        .header h1 { font-size: 1.8rem; color: var(--primary); margin-bottom: 5px; }
        .amount-display { font-size: 2.5rem; font-weight: 800; color: #1e293b; margin: 20px 0; background: #f1f5f9; padding: 15px; border-radius: 20px; }
        .method-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 25px; }
        .method-btn { padding: 15px; border-radius: 20px; border: 2px solid #e2e8f0; background: #fff; cursor: pointer; transition: 0.3s; font-weight: 700; display: flex; flex-direction: column; align-items: center; gap: 10px; }
        .method-btn:hover { border-color: var(--primary); transform: translateY(-3px); }
        .method-btn.active { border-color: var(--primary); background: rgba(255, 46, 99, 0.05); color: var(--primary); }
        .method-btn i { font-size: 1.5rem; }
        .btn-confirm { width: 100%; padding: 18px; background: var(--primary); color: white; border: none; border-radius: 18px; font-weight: 800; font-size: 1.1rem; cursor: pointer; transition: 0.3s; box-shadow: 0 4px 15px rgba(255, 46, 99, 0.2); text-transform: uppercase; }
        .btn-confirm:hover { transform: scale(1.02); filter: brightness(1.1); }
        .btn-confirm:disabled { opacity: 0.5; cursor: not-allowed; }
        
        /* Modal Style for Scanner */
        #scannerModal { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.8); backdrop-filter: blur(5px); z-index: 1000; align-items: center; justify-content: center; }
        .scanner-content { background: #fff; padding: 30px; border-radius: 30px; width: 95%; max-width: 400px; text-align: center; position: relative; margin: 0 10px; }
        .qr-placeholder { background: rgba(255, 46, 99, 0.05); width: 100%; padding: 25px; border-radius: 20px; margin-bottom: 25px; display: flex; flex-direction: column; align-items: center; justify-content: center; border: 2px dashed var(--primary); }
        .qr-placeholder i { font-size: 4rem; color: var(--primary); margin-bottom: 20px; }
        .qr-placeholder p { font-size: 0.95rem; color: #1e293b; font-weight: 600; line-height: 1.5; margin: 0; }
    </style>
</head>
<body>
    <div class="payment-card">
        <header class="header">
            <h1 id="itemName">Payment</h1>
            <p id="partnerName">Partner Store</p>
        </header>

        <div class="amount-display">₹<span id="finalVal">--</span></div>

        <div class="method-grid">
            <div class="method-btn active" onclick="selectMethod('gpay', this)">
                <i class="fab fa-google-pay" style="color:#4285F4"></i> <span>GPay</span>
            </div>
            <div class="method-btn" onclick="selectMethod('phonepe', this)">
                <i class="fas fa-paper-plane" style="color:#6739B7"></i> <span>PhonePe</span>
            </div>
            <div class="method-btn" onclick="selectMethod('navi', this)">
                <i class="fas fa-university" style="color:#FF5722"></i> <span>Navi</span>
            </div>
            <div class="method-btn" onclick="selectMethod('paytm', this)">
                <i class="fas fa-wallet" style="color:#00B9F1"></i> <span>Paytm</span>
            </div>
            <div class="method-btn" style="grid-column: span 2;" onclick="selectMethod('cash', this)">
                <i class="fas fa-money-bill-wave" style="color:#22C55E"></i> <span>Pay with Cash</span>
            </div>
        </div>

        <button class="btn-confirm" id="payBtn" onclick="initiatePayment()">Confirm & Proceed</button>
    </div>

    <!-- Scanner Modal -->
    <div id="scannerModal">
        <div class="scanner-content">
            <h2 id="scannerTitle">Payment in Progress</h2>
            <div class="qr-placeholder">
                <i class="fas fa-mobile-alt"></i>
                <p>We've redirected you to your payment app. Once the transaction is complete, please click the button below.</p>
            </div>
            <button class="btn-confirm" style="background:#25D366" onclick="completePayment()">I've Completed the Payment</button>
            <button style="margin-top:15px; background:none; border:none; color:#64748b; font-weight:700; cursor:pointer;" onclick="closeScanner()">Back to Methods</button>
        </div>
    </div>

    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
        import { getFirestore, doc, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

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

        const orderId = new URLSearchParams(window.location.search).get('orderId');
        let selectedMethod = 'gpay';
        let amount = 0;
        let orderData = null;

        window.selectMethod = (method, btn) => {
            selectedMethod = method;
            document.querySelectorAll('.method-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        };

        async function init() {
            if(!orderId) return;
            const snap = await getDoc(doc(db, "product_orders", orderId));
            if(snap.exists()) {
                orderData = snap.data();
                
                // Add GST
                const baseAmount = parseFloat(orderData.negotiated_amount || 0);
                const gst = baseAmount * 0.18;
                amount = Math.ceil(baseAmount + gst);
                
                document.getElementById('itemName').textContent = orderData.itemName;
                document.getElementById('partnerName').textContent = orderData.partnerName;
                document.getElementById('finalVal').textContent = amount;
            }
        }

        window.initiatePayment = async () => {
             if (selectedMethod === 'cash') {
                 completePayment();
                 return;
             }
 
             if (!orderData) {
                 alert("Payment details not fully loaded yet. Please wait a second and try again.");
                 return;
             }
 
             if (!amount || amount <= 0) {
                 alert("Invalid payment amount detected. Please refresh if problem persists.");
                 return;
             }
 
             const upiIds = {
                 phonepe: '7989141037-2@ibl',
                 navi: '7989141037@naviaxis',
                 paytm: '7989141037@ptyes',
                 gpay: 'ujwalborra2224@okaxis'
             };
 
            const upiId = upiIds[selectedMethod];
            const formattedAmount = parseFloat(amount).toFixed(2);
            // Cleaner URI construction for maximum app compatibility
            const upiUri = `upi://pay?pa=${upiId}&pn=${encodeURIComponent('UGES')}&am=${formattedAmount}&cu=INR&tn=${encodeURIComponent('Payment for ' + (orderData.itemName || 'Product'))}`;

            console.log("UPI Dispatch:", upiUri);
            
            // Redirection logic
            alert(`Opening ${selectedMethod.toUpperCase()} for ₹${formattedAmount}. If the app didn't open, ensure it is installed.`);
            
            try {
                window.location.href = upiUri;
                
                // Slight delay before showing modal to allow browser to handle deep link
                setTimeout(() => {
                    const modal = document.getElementById('scannerModal');
                    if(modal) modal.style.display = 'flex';
                }, 1000);
            } catch (err) {
                console.error("Redirection Error:", err);
                alert("Redirect failed. Manual UPI ID: " + upiId);
            }
        };

        window.closeScanner = () => document.getElementById('scannerModal').style.display = 'none';

        window.completePayment = async () => {
             // 1. WhatsApp to Admin for Screenshot & Update
             const adminPhone = "9346686110";
             const statusUpdateLink = `${window.location.origin}/admin-payment-status.html?orderId=${orderId}`;
             const message = `*UGES PRODUCT PAYMENT*\n\nOrder ID: ${orderId}\nItem: ${orderData.itemName}\nPartner: ${orderData.partnerName}\nAmount Paid: ₹${amount}\nMethod: ${selectedMethod.toUpperCase()}\n\n*Action Required:*\n1. Please send the payment screenshot for confirmation.\n2. Admin Link to update status:\n${statusUpdateLink}`;
             
             await updateDoc(doc(db, "product_orders", orderId), { 
                status: 'payment_submitted', 
                payment_method: selectedMethod,
                payment_timestamp: Date.now() 
             });

             window.open(`https://wa.me/${adminPhone}?text=${encodeURIComponent(message)}`, '_blank');
             alert("Thank you! Please send your payment screenshot to the WhatsApp chat. Redirecting...");
             window.location.href = 'home.html';
        };

        init();
    </script>
</body>
</html>

```

## Reset Password (reset-password.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UGES - Reset Password</title>
    <link rel="stylesheet" href="css/styles.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet">
</head>
<body>
    <div class="main-wrapper">
        <section class="login-section">
            <div class="login-card">
                <div class="logo-container">
                    <img src="assets/logo.png" alt="UGES Logo" class="card-logo">
                </div>
                <h2>Create New Password</h2>
                <p style="text-align: center; font-size: 0.85rem; color: #636e72; margin-bottom: 2rem;" id="resetStatus">
                    Enter a secure password for your account.
                </p>
                <form id="resetPasswordForm" novalidate>
                    <div class="input-group">
                        <label for="newPassword">New Password</label>
                        <input type="password" id="newPassword" placeholder="Enter new password" required>
                        <span class="error-msg" id="newPasswordError"></span>
                    </div>
                    <div class="input-group">
                        <label for="confirmNewPassword">Confirm Password</label>
                        <input type="password" id="confirmNewPassword" placeholder="Confirm new password" required>
                        <span class="error-msg" id="confirmNewPasswordError"></span>
                    </div>
                    <div class="button-row">
                        <button type="submit" class="btn btn-pink">Update Password</button>
                    </div>
                    <div style="margin-top: 1.5rem;">
                        <button type="button" class="btn btn-outline" style="width: 100%; border-radius: 10px;" onclick="window.location.href='index.html'">← Back to Portal</button>
                    </div>
                </form>
            </div>
        </section>

        <footer>
            <div class="footer-content">
                <div class="footer-info">
                    <p>&copy; 2026 Ujwal Global Engineering Services. All rights reserved.</p>
                </div>
                <div class="footer-social">
                    <a href="https://instagram.com/uges" target="_blank" class="social-icon">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" alt="Instagram">
                    </a>
                </div>
            </div>
        </footer>

        <div id="notificationArea" class="notification-container"></div>
    </div>

    <script type="module" src="js/script.js"></script>
</body>
</html>

```

## Signup (signup.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UGES - Customer Signup</title>
    <link rel="stylesheet" href="css/styles.css?v=1.4.2">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
</head>
<body>
    <div class="main-wrapper">
        <section class="login-section">
            <div class="login-card" style="width: 100%; max-width: 450px;">
                <div class="logo-container">
                    <img src="assets/logo.png" alt="UGES Logo" class="card-logo">
                </div>
                <h2>Create Account</h2>
                <form id="signupForm" novalidate>
                    <div class="input-group">
                        <label for="fullName">Full Name</label>
                        <input type="text" id="fullName" placeholder="Enter your full name" required>
                        <span class="error-msg" id="fullNameError"></span>
                    </div>
                    
                    <div class="input-row" style="display: flex; gap: 1rem;">
                        <div class="input-group" style="flex: 1;">
                            <label for="signupEmail">Email</label>
                            <input type="email" id="signupEmail" placeholder="Email address" required>
                            <span class="error-msg" id="signupEmailError"></span>
                        </div>
                        <div class="input-group" style="flex: 1;">
                            <label for="phone">Phone Number</label>
                            <input type="tel" id="phone" placeholder="Phone number" required>
                            <span class="error-msg" id="phoneError"></span>
                        </div>
                    </div>

                    <div class="input-group">
                        <label for="whatsapp">WhatsApp Number</label>
                        <input type="tel" id="whatsapp" placeholder="Enter WhatsApp number" required>
                        <span class="error-msg" id="whatsappError"></span>
                    </div>

                    <div class="input-group">
                        <label for="state">State</label>
                        <select id="state" required style="width: 100%; border: 1px solid #ddd; padding: 12px; border-radius: 8px; font-family: 'Poppins', sans-serif;">
                            <option value="" disabled selected>Select your state</option>
                            <optgroup label="States">
                                <option value="Andhra Pradesh">Andhra Pradesh</option>
                                <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                                <option value="Assam">Assam</option>
                                <option value="Bihar">Bihar</option>
                                <option value="Chhattisgarh">Chhattisgarh</option>
                                <option value="Goa">Goa</option>
                                <option value="Gujarat">Gujarat</option>
                                <option value="Haryana">Haryana</option>
                                <option value="Himachal Pradesh">Himachal Pradesh</option>
                                <option value="Jharkhand">Jharkhand</option>
                                <option value="Karnataka">Karnataka</option>
                                <option value="Kerala">Kerala</option>
                                <option value="Madhya Pradesh">Madhya Pradesh</option>
                                <option value="Maharashtra">Maharashtra</option>
                                <option value="Manipur">Manipur</option>
                                <option value="Meghalaya">Meghalaya</option>
                                <option value="Mizoram">Mizoram</option>
                                <option value="Nagaland">Nagaland</option>
                                <option value="Odisha">Odisha</option>
                                <option value="Punjab">Punjab</option>
                                <option value="Rajasthan">Rajasthan</option>
                                <option value="Sikkim">Sikkim</option>
                                <option value="Tamil Nadu">Tamil Nadu</option>
                                <option value="Telangana">Telangana</option>
                                <option value="Tripura">Tripura</option>
                                <option value="Uttar Pradesh">Uttar Pradesh</option>
                                <option value="Uttarakhand">Uttarakhand</option>
                                <option value="West Bengal">West Bengal</option>
                            </optgroup>
                            <optgroup label="Union Territories">
                                <option value="Andaman and Nicobar Islands">Andaman and Nicobar Islands</option>
                                <option value="Chandigarh">Chandigarh</option>
                                <option value="Dadra and Nagar Haveli and Daman and Diu">Dadra and Nagar Haveli and Daman and Diu</option>
                                <option value="Delhi (National Capital Territory)">Delhi (National Capital Territory)</option>
                                <option value="Jammu and Kashmir">Jammu and Kashmir</option>
                                <option value="Ladakh">Ladakh</option>
                                <option value="Lakshadweep">Lakshadweep</option>
                                <option value="Puducherry">Puducherry</option>
                            </optgroup>
                        </select>
                        <span class="error-msg" id="stateError"></span>
                    </div>

                    <div class="input-row" style="display: flex; gap: 1rem;">
                        <div class="input-group" style="flex: 1;">
                            <label for="signupPassword">Password</label>
                            <input type="password" id="signupPassword" placeholder="Create password" required>
                            <span class="error-msg" id="signupPasswordError"></span>
                        </div>
                        <div class="input-group" style="flex: 1;">
                            <label for="confirmPassword">Confirm Password</label>
                            <input type="password" id="confirmPassword" placeholder="Confirm password" required>
                            <span class="error-msg" id="confirmPasswordError"></span>
                        </div>
                    </div>

                    <div class="button-row" style="margin-top: 1rem;">
                        <button type="submit" class="btn btn-pink">Register</button>
                        <button type="button" class="btn btn-outline" onclick="window.location.href='main-login.html'">Login</button>
                    </div>
                    <div style="margin-top: 1.5rem;">
                        <button type="button" class="btn btn-outline" style="width: 100%; border-radius: 10px;" onclick="window.location.href='index.html'">← Back to Portal</button>
                    </div>
                </form>
            </div>
        </section>

        <footer>
            <div class="footer-content">
                <div class="footer-section footer-brand">
                    <div class="footer-logo-text">
                        <img src="assets/logo.png" alt="UGES">
                        <span>UGES</span>
                    </div>
                    <p>PRECISION. SCALABILITY. EXCELLENCE. Bridging the gap between users and engineering.</p>
                </div>
                
                <div class="footer-section footer-contact">
                    <h3>Contact Us</h3>
                    <p><i class="fas fa-envelope"></i> <a href="mailto:uges24.7customerssupport@gmail.com">uges24.7customerssupport@gmail.com</a></p>
                    <p><i class="fas fa-map-marker-alt"></i> 1-28, Keerthirayuni Gudem, Chandrala, Mylavaram, Krishna District – 521230, Andhra Pradesh, India</p>
                </div>
                
                <div class="footer-section footer-social">
                    <h3>Follow Us</h3>
                    <div class="social-links">
                        <a href="https://www.facebook.com/share/1bjsV27gtU/" target="_blank"><i class="fab fa-facebook-f"></i></a>
                        <a href="https://x.com/ujwal24883" target="_blank"><i class="fab fa-x-twitter"></i></a>
                        <a href="https://www.instagram.com/uges.2224?utm_source=qr&igsh=bXQybTF4bmMzMThs" target="_blank"><i class="fab fa-instagram"></i></a>
                        <a href="https://www.linkedin.com/in/ujwal-borra-257131317?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank"><i class="fab fa-linkedin-in"></i></a>
                        <a href="https://youtube.com/@uges.2224?si=MRIBSp_SHrb0wROQ" target="_blank" title="YouTube"><i class="fab fa-youtube"></i></a>
                        <a href="https://wa.me/919346686110" target="_blank" title="WhatsApp"><i class="fab fa-whatsapp"></i></a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 UJWAL GLOBAL ENGINEERING SERVICES. All rights reserved.</p>
            </div>
        </footer>

        <div id="notificationArea" class="notification-container"></div>
    </div>

    <script type="module" src="js/script.js"></script>
</body>
</html>

```

## Supplier Dashboard (supplier-dashboard.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UGES | Partner Dashboard</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --primary: #FF2E63;
            --blue: #3498db;
            --dark: #0f172a;
            --white: #ffffff;
            --bg-light: #f8fafc;
            --border: rgba(0, 0, 0, 0.06);
            --text-main: #1e293b;
            --text-dim: #64748b;
        }

        /* --- DARK MODE --- */
        [data-theme="dark"] {
            --bg-light: #0f172a;
            --white: #1e293b;
            --text-main: #f1f5f9;
            --text-dim: #94a3b8;
            --border: rgba(255, 255, 255, 0.1);
        }

        [data-theme="dark"] .navbar, 
        [data-theme="dark"] .item-card, 
        [data-theme="dark"] .modal,
        [data-theme="dark"] .dropdown-menu {
            background: #1e293b !important;
            color: #f1f5f9;
        }

        [data-theme="dark"] .dropdown-item {
            color: #f1f5f9;
        }

        [data-theme="dark"] .dropdown-item:hover {
            background: rgba(255,255,255,0.05);
        }

        [data-theme="dark"] input, 
        [data-theme="dark"] textarea,
        [data-theme="dark"] select {
            background: #0f172a;
            color: #fff;
            border-color: var(--border);
        }
        
        [data-theme="dark"] .history-table th {
            background: #1e293b;
            color: #f1f5f9;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Outfit', sans-serif;
        }

        body {
            background-color: var(--bg-light);
            color: var(--text-main);
            min-height: 100vh;
        }

        /* --- NAVBAR --- */
        .navbar {
            background: #fff;
            padding: 15px 5%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
            position: sticky;
            top: 0;
            z-index: 1000;
        }

        .nav-left {
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .nav-logo {
            width: 40px;
            height: 40px;
        }

        .nav-title {
            font-size: 1.5rem;
            font-weight: 800;
            color: var(--dark);
            text-transform: uppercase;
            letter-spacing: 2px;
        }

        .nav-right {
            position: relative;
        }

        .profile-trigger {
            display: flex;
            align-items: center;
            gap: 10px;
            cursor: pointer;
            padding: 8px 15px;
            border-radius: 30px;
            transition: background 0.3s;
        }

        .profile-trigger:hover {
            background: #f1f5f9;
        }

        .profile-img {
            width: 35px;
            height: 35px;
            border-radius: 50%;
            object-fit: cover;
            border: 2px solid var(--primary);
        }

        .dropdown-menu {
            position: absolute;
            top: 120%;
            right: 0;
            background: #fff;
            width: 200px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            display: none;
            overflow: hidden;
            border: 1px solid var(--border);
        }

        .dropdown-menu.active {
            display: block;
            animation: slideDown 0.3s ease;
        }

        @keyframes slideDown {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .dropdown-item {
            padding: 12px 20px;
            display: flex;
            align-items: center;
            gap: 12px;
            color: var(--text-main);
            text-decoration: none;
            transition: background 0.3s;
        }

        .dropdown-item:hover {
            background: #f8fafc;
            color: var(--primary);
        }

        /* --- DASHBOARD CONTENT --- */
        .container {
            padding: 40px 5%;
            max-width: 1400px;
            margin: 0 auto;
        }

        .header-section {
            margin-bottom: 40px;
        }

        .org-name {
            font-size: 2.5rem;
            font-weight: 800;
            color: var(--dark);
            margin-bottom: 5px;
        }

        .industry-tag {
            font-size: 1.1rem;
            color: var(--primary);
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        .action-bar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 30px;
        }

        .btn-add {
            background: var(--primary);
            color: #fff;
            border: none;
            padding: 12px 25px;
            border-radius: 12px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 5px 15px rgba(255, 46, 99, 0.2);
            transition: all 0.3s;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .btn-add:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(255, 46, 99, 0.3);
        }

        /* --- ITEMS GRID --- */
        .items-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
            gap: 25px;
        }

        .item-card {
            background: #fff;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 4px 15px rgba(0,0,0,0.04);
            transition: transform 0.3s;
            position: relative;
        }

        .item-card:hover {
            transform: translateY(-8px);
        }

        .item-img {
            width: 100%;
            height: 180px;
            object-fit: cover;
        }

        .item-content {
            padding: 15px;
        }

        .item-title {
            font-size: 1.1rem;
            font-weight: 700;
            margin-bottom: 5px;
        }

        .item-desc {
            font-size: 0.9rem;
            color: var(--text-dim);
            line-height: 1.4;
            margin-bottom: 12px;
            height: 2.8rem;
            overflow: hidden;
        }

        .item-price {
            font-size: 1rem;
            font-weight: 800;
            color: var(--primary);
        }

        /* --- MODAL --- */
        .modal-overlay {
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.6);
            backdrop-filter: blur(8px);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 2000;
        }

        .modal {
            background: #fff;
            width: 100%;
            max-width: 500px;
            border-radius: 20px;
            padding: 30px;
            animation: zoomIn 0.3s ease;
        }

        @keyframes zoomIn {
            from { transform: scale(0.9); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }

        .input-group {
            margin-bottom: 20px;
        }

        .input-group label {
            display: block;
            font-size: 0.9rem;
            font-weight: 600;
            margin-bottom: 8px;
            color: var(--text-main);
        }

        .input-group input, .input-group textarea {
            width: 100%;
            padding: 12px;
            border: 1px solid var(--border);
            border-radius: 10px;
            font-size: 1rem;
        }

        .price-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
        }

        .modal-footer {
            margin-top: 30px;
            display: flex;
            gap: 15px;
        }

        .btn-submit {
            flex: 1;
            background: var(--primary);
            color: #fff;
            border: none;
            padding: 12px;
            border-radius: 10px;
            font-weight: 600;
            cursor: pointer;
        }

        .btn-cancel {
            flex: 1;
            background: #f1f5f9;
            color: var(--text-main);
            border: none;
            padding: 12px;
            border-radius: 10px;
            font-weight: 600;
            cursor: pointer;
        }

        /* Placeholder image */
        .img-placeholder {
            width: 100%;
            height: 150px;
            background: #f1f5f9;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 2px dashed var(--border);
            cursor: pointer;
            overflow: hidden;
            margin-bottom: 15px;
        }

        .img-placeholder img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: none;
        }

        /* History Modal */
        #historyModal .modal {
            max-width: 800px;
        }

        .history-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
        }

        .history-table th, .history-table td {
            text-align: left;
            padding: 12px;
            border-bottom: 1px solid var(--border);
        }

        .history-table th {
            font-weight: 700;
            background: #f8fafc;
        }
    </style>
</head>
<body>
    <nav class="navbar">
        <div class="nav-left">
            <img src="assets/logo.png" alt="Logo" class="nav-logo">
            <span class="nav-title">UGES</span>
        </div>
        <div class="nav-right">
            <div class="profile-trigger" id="profileTrigger">
                <img src="https://via.placeholder.com/35" class="profile-img" id="navProfilePhoto" alt="Profile">
                <i class="fas fa-chevron-down"></i>
            </div>
            <div class="dropdown-menu" id="navDropdown">
                <a href="#" class="dropdown-item" id="historyLink" data-lang="nav_history"><i class="fas fa-history"></i> History</a>
                <a href="#" class="dropdown-item" id="settingsLink" data-lang="nav_settings"><i class="fas fa-cog"></i> Settings</a>
                <a href="#" class="dropdown-item" id="profileLink" data-lang="nav_profile"><i class="fas fa-user"></i> Profile</a>
                <a href="#" class="dropdown-item" id="logoutBtn" style="color: var(--primary);" data-lang="nav_logout"><i class="fas fa-sign-out-alt"></i> Logout</a>
            </div>
        </div>
    </nav>

    <div class="container">
        <header class="header-section">
            <h1 class="org-name" id="displayOrgName">Organization Name</h1>
            <p class="industry-tag" id="displayIndustry">Industry Type</p>
        </header>

        <div class="action-bar">
            <h2>Our Inventory</h2>
            <button class="btn-add" id="addItemBtn">
                <i class="fas fa-plus"></i> Add your suppliable items
            </button>
        </div>

        <div class="items-grid" id="itemsGrid">
            <!-- Items populated here via JS -->
            <div style="grid-column: 1/-1; text-align: center; color: var(--text-dim); padding-top: 50px;">
                <i class="fas fa-box-open" style="font-size: 4rem; opacity: 0.2; display: block; margin-bottom: 20px;"></i>
                <p>No items added yet. Click the button above to start.</p>
            </div>
        </div>
    </div>

    <!-- ADD ITEM MODAL -->
    <div class="modal-overlay" id="addItemModal">
        <div class="modal">
            <h3>Add New Item</h3>
            <p style="color: var(--text-dim); font-size: 0.85rem; margin-bottom: 20px;">Fill in the details for your new product offering.</p>
            
            <form id="itemForm">
                <input type="file" id="itemPhotoInput" accept="image/*" style="display: none;">
                <div class="img-placeholder" id="photoPlaceholder">
                    <i class="fas fa-camera"></i>
                    <span>Click to upload photo</span>
                    <img id="itemPhotoPreview" src="">
                </div>

                <div class="input-group">
                    <label>Item Title *</label>
                    <input type="text" id="itemTitle" placeholder="Enter item name" required>
                </div>

                <div class="input-group">
                    <label>Short Description *</label>
                    <textarea id="itemDesc" rows="3" placeholder="Tell customers about this item..." required></textarea>
                </div>

                <div class="input-group">
                    <label>Price Range *</label>
                    <div class="price-row">
                        <input type="number" id="minPrice" placeholder="Min Price" required>
                        <input type="number" id="maxPrice" placeholder="Max Price" required>
                    </div>
                </div>

                <div class="modal-footer">
                    <button type="button" class="btn-cancel" id="cancelBtn">Cancel</button>
                    <button type="submit" class="btn-submit">Add Item</button>
                </div>
            </form>
        </div>
    </div>

    <!-- PROFILE MODAL -->
    <div class="modal-overlay" id="profileModal">
        <div class="modal">
            <h3 style="margin-bottom: 20px;">Business Profile</h3>
            <div style="text-align: center; margin-bottom: 20px;">
                <img id="pPhoto" src="" style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover; border: 4px solid var(--primary);">
            </div>
            <div id="profileDetails" style="line-height: 1.8;">
                <!-- Filled via JS -->
            </div>
            <button class="btn-submit" style="margin-top: 20px; width: 100%;" onclick="document.getElementById('profileModal').style.display='none'">Close</button>
        </div>
    </div>

    <!-- HISTORY MODAL -->
    <div class="modal-overlay" id="historyModal">
        <div class="modal" style="max-height: 80vh; overflow-y: auto;">
            <h3 style="margin-bottom: 10px;">Purchase History</h3>
            <p style="color: var(--text-dim); font-size: 0.9rem;">Review recent interactions with customers.</p>
            <table class="history-table">
                <thead>
                    <tr>
                        <th>Item ID</th>
                        <th>Item Name</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Payment Status</th>
                    </tr>
                </thead>
                <tbody id="historyBody">
                    <tr><td colspan="5" style="text-align: center;">No history found.</td></tr>
                </tbody>
            </table>
            <button class="btn-submit" style="margin-top: 20px; width: 100%;" onclick="document.getElementById('historyModal').style.display='none'">Close</button>
        </div>
    </div>

    <!-- SETTINGS MODAL -->
    <div class="modal-overlay" id="settingsModal">
        <div class="modal">
            <h3 style="margin-bottom: 20px;" data-lang="settings_title">Account Settings</h3>
            
            <div class="input-group">
                <label data-lang="setting_lang">Choose Language</label>
                <select id="langSelect" style="width: 100%; padding: 12px; border-radius: 10px; border: 1px solid var(--border);">
                    <option value="en">English</option>
                    <option value="te">తెలుగు (Telugu)</option>
                    <option value="hi">हिन्दी (Hindi)</option>
                </select>
            </div>

            <div class="input-group">
                <label data-lang="setting_theme">Personalize Theme</label>
                <select id="themeSelect" style="width: 100%; padding: 12px; border-radius: 10px; border: 1px solid var(--border);">
                    <option value="light" data-lang="theme_white">White</option>
                    <option value="dark" data-lang="theme_dark">Dark</option>
                    <option value="default" data-lang="theme_default">Default</option>
                </select>
            </div>

            <div class="input-group">
                <label>Security</label>
                <button class="btn-cancel" style="width: 100%; text-align: left; display: flex; align-items: center; justify-content: space-between;" onclick="window.location.href='supplier-forgot-password.html'">
                    <span>Reset Password</span>
                    <i class="fas fa-key"></i>
                </button>
            </div>
            <button class="btn-submit" style="margin-top: 20px; width: 100%;" onclick="document.getElementById('settingsModal').style.display='none'">Save & Close</button>
        </div>
    </div>

    <div id="notificationArea" class="notification-container"></div>

    <script type="module" src="js/script.js"></script>
    <script src="js/i18n.js"></script>
    <script>
        // Localization & Theme initialization
        document.addEventListener('DOMContentLoaded', () => {
            if (window.applyGlobalLang) {
                window.applyGlobalLang();
                
                // Set initial values in selects
                document.getElementById('langSelect').value = localStorage.getItem('uges_lang') || 'en';
                document.getElementById('themeSelect').value = localStorage.getItem('uges_theme') || 'light';
            }
        });

        document.getElementById('langSelect').addEventListener('change', (e) => {
            localStorage.setItem('uges_lang', e.target.value);
            if (window.applyGlobalLang) window.applyGlobalLang();
        });

        document.getElementById('themeSelect').addEventListener('change', (e) => {
            localStorage.setItem('uges_theme', e.target.value);
            if (window.applyGlobalLang) window.applyGlobalLang();
        });

        // Financial Compliance: Day-wise Payment Lock
        async function checkFinancialCompliance(partnerName) {
            try {
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                const dateStr = yesterday.toISOString().split('T')[0];

                const { getDocs, query, collection, where, onSnapshot, getFirestore } = await import("https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js");
                const { getApp } = await import("https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js");
                const db = getFirestore(getApp());
                
                const q = query(collection(db, `suppliers/${partnerId}/history`));
                const snap = await getDocs(q);
                
                let dayTotal = 0;
                snap.forEach(docSnap => {
                    const data = docSnap.data();
                    if(data.timestamp && new Date(data.timestamp).toISOString().startsWith(dateStr)) {
                        dayTotal += parseFloat(data.amount || 0);
                    }
                });

                if (dayTotal > 0) {
                    const due = (dayTotal * 0.10).toFixed(2);
                    const pq = query(collection(db, "maintenance_charges"), 
                        where("engineer_id", "==", partnerId), 
                        where("date", "==", dateStr)
                    );
                    
                    onSnapshot(pq, (pSnap) => {
                        const isPaid = pSnap.docs.some(d => d.data().status === 'completed');
                        if (isPaid) {
                            const lock = document.getElementById('complianceLock');
                            if (lock) lock.remove();
                        } else if (pSnap.empty || pSnap.docs.every(d => d.data().status !== 'completed')) {
                            if (!document.getElementById('complianceLock')) {
                                showLockOverlay(dateStr, dayTotal.toFixed(2), due, partnerName);
                            }
                        }
                    });
                }
            } catch (err) {
                console.error("Compliance Check Error:", err);
            }
        }

        function showLockOverlay(date, total, due, name) {
            const overlay = document.createElement('div');
            overlay.id = "complianceLock";
            overlay.style = "position:fixed; inset:0; background:rgba(15, 23, 42, 0.98); z-index:9999; display:flex; align-items:center; justify-content:center; padding:20px; color:#fff; text-align:center; backdrop-filter:blur(10px);";
            overlay.innerHTML = `
                <div style="max-width:450px; background:#fff; color:#1e293b; padding:40px; border-radius:30px; box-shadow:0 20px 60px rgba(0,0,0,0.5);">
                    <img src="assets/logo.png" width="80" style="margin-bottom:20px;">
                    <h2 style="color:#FF2E63; font-size:1.8rem; margin-bottom:10px;">Maintenance Charge Required</h2>
                    <p style="color:#64748b; margin-bottom:20px;">Platform usage fee for <b>${date}</b> is pending.</p>
                    
                    <div style="background:#f1f5f9; padding:20px; border-radius:15px; margin-bottom:25px;">
                        <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
                            <span>Yesterday's Sales:</span>
                            <span style="font-weight:700">₹${total}</span>
                        </div>
                        <div style="display:flex; justify-content:space-between; color:#FF2E63; font-weight:800; font-size:1.2rem; border-top:1px solid #e2e8f0; padding-top:10px;">
                            <span>10% UGES Charge:</span>
                            <span>₹${due}</span>
                        </div>
                    </div>

                    <p style="font-size:0.9rem; color:#475569; margin-bottom:20px;">Pay to <b>9346686110</b> via GPay/PhonePe and send screenshot to UGES Admin.</p>
                    
                    <button style="width:100%; padding:15px; border-radius:12px; font-weight:700; background:#FF2E63; color:#fff; border:none; cursor:pointer;" onclick="contactAdminForMaintenance('${date}', '${due}', '${name}')">
                        <i class="fab fa-whatsapp"></i> PAY & NOTIFY ADMIN
                    </button>
                    <p style="font-size:0.75rem; color:#94a3b8; margin-top:15px;">Dashboard access will be restored after admin verifies your payment.</p>
                </div>
            `;
            document.body.appendChild(overlay);
        }

        window.contactAdminForMaintenance = async (date, due, name) => {
            try {
                const { collection, addDoc, getDocs, query, where, getFirestore } = await import("https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js");
                const { getApp } = await import("https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js");
                const db = getFirestore(getApp());

                const q = query(collection(db, "maintenance_charges"), 
                    where("engineer_id", "==", partnerId), 
                    where("date", "==", date)
                );
                const existing = await getDocs(q);
                let requestId = "";
                
                if (existing.empty) {
                    const docRef = await addDoc(collection(db, "maintenance_charges"), {
                        engineer_id: partnerId,
                        engineer_name: name,
                        date: date,
                        amount: due,
                        status: 'pending',
                        timestamp: new Date().toISOString(),
                        type: 'supplier'
                    });
                    requestId = docRef.id;
                } else {
                    requestId = existing.docs[0].id;
                }

                const verifyUrl = `${window.location.origin}/admin-verify.html?type=maintenance&id=${requestId}`;
                const waMsg = `Maintenance Payment Confirmation - UGES Partner
Partner: ${name} (ID: ${partnerId})
Date: ${date}
Amount to Pay: ₹${due}
-----------------------------
ADMIN ACTION REQUIRED: 
Verify screenshot and update status: ${verifyUrl}
-----------------------------
Note: Please send your payment screenshot to confirm your payment with the admin.`;
                
                window.open(`https://wa.me/919346686110?text=${encodeURIComponent(waMsg)}`, '_blank');
            } catch (err) {
                console.error(err);
                alert("Error connecting to admin.");
            }
        };

        loadDashboard();

        // UI Controls
        document.getElementById('profileTrigger').addEventListener('click', () => {
            document.getElementById('navDropdown').classList.toggle('active');
        });

        document.getElementById('addItemBtn').addEventListener('click', () => {
            document.getElementById('addItemModal').style.display = 'flex';
        });

        document.getElementById('cancelBtn').addEventListener('click', () => {
            document.getElementById('addItemModal').style.display = 'none';
        });

        document.getElementById('photoPlaceholder').addEventListener('click', () => {
            document.getElementById('itemPhotoInput').click();
        });

        document.getElementById('itemPhotoInput').addEventListener('change', function(e) {
            const file = e.target.files[0];
            if(file) {
                const reader = new FileReader();
                reader.onload = (ev) => {
                    const img = document.getElementById('itemPhotoPreview');
                    img.src = ev.target.result;
                    img.style.display = 'block';
                    document.getElementById('photoPlaceholder').querySelector('i').style.display = 'none';
                    document.getElementById('photoPlaceholder').querySelector('span').style.display = 'none';
                };
                reader.readAsDataURL(file);
            }
        });

        // Close on outside click
        window.onclick = function(e) {
            if (e.target.classList.contains('modal-overlay')) {
                e.target.style.display = 'none';
            }
            if (!e.target.closest('.nav-right')) {
                document.getElementById('navDropdown').classList.remove('active');
            }
        };
    </script>
</body>
</html>

```

## Supplier Forgot Password (supplier-forgot-password.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UGES - Partner/Supplier Forgot Password</title>
    <link rel="stylesheet" href="css/styles.css?v=1.0.1">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet">
</head>
<body>
    <div class="main-wrapper">
        <section class="login-section">
            <div class="login-card" style="width: 100%; max-width: 450px;">
                <div class="logo-container">
                    <img src="assets/logo.png" alt="UGES Logo" class="card-logo">
                </div>
                <h2>Reset Password</h2>
                <p style="text-align: center; color: #64748b; margin-bottom: 25px;">Enter your registered email address to receive a password reset link.</p>
                
                <form id="supplierForgotForm" novalidate>
                    <div class="input-group">
                        <label for="resetEmail">Business Email Address</label>
                        <input type="email" id="resetEmail" placeholder="Enter your business email" required>
                        <span class="error-msg" id="resetEmailError"></span>
                    </div>

                    <div class="button-row" style="margin-top: 1.5rem;">
                        <button type="submit" class="btn btn-pink" style="width: 100%;" id="sendResetBtn">Send Reset Link</button>
                    </div>
                    
                    <div style="margin-top: 1.5rem;">
                        <button type="button" class="btn btn-outline" style="width: 100%; border-radius: 10px;" onclick="window.location.href='main-login.html'">← Back to Login</button>
                    </div>
                </form>
            </div>
        </section>

        <footer>
            <div class="footer-content">
                <div class="footer-info">
                    <p>&copy; 2026 Ujwal Global Engineering Services. All rights reserved.</p>
                </div>
            </div>
        </footer>

        <div id="notificationArea" class="notification-container"></div>
    </div>

    <script type="module" src="js/script.js"></script>
</body>
</html>

```

## Supplier Signup (supplier-signup.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UGES - Supplier & Dealer Registration</title>
    <link rel="stylesheet" href="css/styles.css?v=1.0.2">
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <style>
        .dynamic-section { display: none; }
        .dynamic-section.active { display: block; animation: zoomIn 0.5s ease; }

        /* ID Card Modal */
        .id-modal-overlay {
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0,0,0,0.8);
            backdrop-filter: blur(10px);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 9999;
        }

        .id-card-container {
            background: #ffffff;
            width: 340px;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 15px 40px rgba(0,0,0,0.4);
            text-align: center;
            animation: zoomIn 0.4s ease-out;
            position: relative;
            border: 1px solid rgba(255,255,255,0.2);
        }

        .id-card-header {
            background: linear-gradient(135deg, #FF2E63, #e91e63);
            color: #ffffff;
            padding: 25px 15px 45px;
            text-transform: uppercase;
            font-size: 0.95rem;
            font-weight: 700;
            letter-spacing: 1.5px;
            position: relative;
        }

        .id-card-logo-container {
            position: absolute;
            top: 100%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 70px;
            height: 70px;
            background: #ffffff;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            border: 3px solid #ffffff;
            z-index: 2;
        }

        .id-card-logo {
            width: 50px;
            height: auto;
        }

        .id-card-content-body {
            padding: 45px 20px 25px;
            background: #ffffff;
            position: relative;
            z-index: 1;
        }

        .id-card-photo {
            width: 110px;
            height: 110px;
            object-fit: cover;
            border-radius: 12px;
            border: 2px solid #edeff2;
            margin: 0 auto 15px;
            display: block;
            box-shadow: 0 4px 10px rgba(0,0,0,0.05);
        }

        .id-card-name {
            font-size: 1.4rem;
            color: #0f172a;
            font-weight: 700;
            margin-bottom: 4px;
        }

        .id-card-subtext {
            color: #FF2E63;
            font-weight: 600;
            font-size: 0.95rem;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 15px;
        }

        .id-card-id {
            background: #f8f9fa;
            color: #0f172a;
            border: 1px dashed #dcdde1;
            padding: 6px 15px;
            border-radius: 8px;
            display: inline-block;
            font-weight: 600;
            font-size: 1.1rem;
            letter-spacing: 2px;
            margin-bottom: 15px;
        }

        .modal-close {
            position: absolute;
            top: 15px;
            right: 15px;
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            z-index: 10;
        }

        /* Subscription & Payment Styles */
        .subscription-container {
            margin-top: 2rem;
            padding: 1.5rem;
            background: #f8fafc;
            border-radius: 15px;
            border: 1px solid #e2e8f0;
        }

        .sub-options {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
            margin-top: 1rem;
        }

        .sub-card {
            background: #fff;
            border: 2px solid #e2e8f0;
            padding: 1rem;
            border-radius: 12px;
            cursor: pointer;
            transition: all 0.3s ease;
            text-align: center;
        }

        .sub-card.active {
            border-color: #FF2E63;
            background: #fff5f7;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(255, 46, 99, 0.1);
        }

        .sub-card h4 {
            margin: 0;
            color: #0f172a;
            font-size: 1.2rem;
        }

        .sub-card p {
            margin: 5px 0 0;
            color: #64748b;
            font-size: 0.9rem;
        }

        .payment-methods {
            margin-top: 1.5rem;
            display: none;
            grid-template-columns: repeat(2, 1fr);
            gap: 10px;
        }

        .pay-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            padding: 12px;
            border: 1px solid #e2e8f0;
            border-radius: 10px;
            background: #fff;
            cursor: pointer;
            font-weight: 600;
            transition: all 0.2s;
        }

        .pay-btn:hover {
            border-color: #FF2E63;
            background: #fdf2f8;
        }

        .pay-btn i { font-size: 1.2rem; }

        .btn-payment-done {
            width: 100%;
            margin-top: 1rem;
            background: #22c55e;
            color: white;
            border: none;
            padding: 12px;
            border-radius: 10px;
            font-weight: 700;
            cursor: pointer;
            display: none;
        }

        .btn-locked {
            opacity: 0.5;
            cursor: not-allowed !important;
            filter: grayscale(1);
        }

        .status-badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
            margin-top: 5px;
        }
        .status-pending { background: #fef3c7; color: #92400e; }
        .status-completed { background: #dcfce7; color: #166534; }
    </style>
</head>
<body class="portal-body">
    <div class="main-wrapper">
        <section class="login-section">
            <div class="login-card" style="width: 100%; max-width: 650px; display: block;">
                <div class="logo-container">
                    <img src="assets/logo.png" alt="UGES Logo" class="card-logo">
                </div>
                <h2>Supplier & Dealer Registration</h2>
                <form id="supplierSignupForm" novalidate>
                    
                    <!-- Role Selection -->
                    <div class="input-group">
                        <label for="supplierRole">Select Your Role *</label>
                        <select id="supplierRole" required>
                            <option value="">-- Choose Role --</option>
                            <option value="supplier">Supplier</option>
                            <option value="distributor">Dealer / Distributor</option>
                            <option value="partner">Business Partner</option>
                        </select>
                        <span class="error-msg" id="supplierRoleError"></span>
                    </div>

                    <!-- ============================================== -->
                    <!--             SUPPLIER SECTION                   -->
                    <!-- ============================================== -->
                    <div id="supplierFields" class="dynamic-section">
                        <h3 style="margin: 1.5rem 0 1rem; border-bottom: 2px solid #f0f0f0; padding-bottom: 0.5rem;">Supplier Details</h3>
                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="supOrgName">Organization/Company Name *</label>
                                <input type="text" id="supOrgName" placeholder="Legal entity name">
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="supContactName">Contact Person Name *</label>
                                <input type="text" id="supContactName" placeholder="First and last name">
                            </div>
                        </div>

                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="supEmail">Business Email Address * (Mandatory)</label>
                                <input type="email" id="supEmail" placeholder="Primary communication channel">
                                <span class="error-msg" id="supEmailError"></span>
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="supPhone">Phone Number *</label>
                                <input type="tel" id="supPhone" placeholder="Office or mobile line">
                            </div>
                        </div>

                        <div class="input-group">
                            <label for="supCategory">Supplier Category/Industry *</label>
                            <select id="supCategory">
                                <option value="">-- Select Industry --</option>
                                <option>Cook/Chef</option>
                                <option>Herbals</option>
                                <option>Medical(Human's/ Vitanary)</option>
                                <option>Fashion</option>
                                <option>Foods</option>
                                <option>Cabs</option>
                                <option>Electricals</option>
                                <option>Electronics</option>
                                <option>Cleaning service</option>
                                <option>Furniture</option>
                                <option>Beauty</option>
                                <option>Home decors</option>
                                <option>Appliances</option>
                                <option>Auto accessories</option>
                                <option>IT and digital services</option>
                                <option>Digital marketing</option>
                                <option>Priest</option>
                                <option>All type Transportation</option>
                                <option>Toys</option>
                                <option>Education</option>
                                <option>Export and import</option>
                                <option>Pre-crop booking facility (Agriculture)</option>
                                <option>All types of Drones services</option>
                                <option>Computer couching</option>
                                <option>Online tution facility</option>
                                <option>Marriage bureaus</option>
                                <option>Sports</option>
                                <option>Dance</option>
                                <option>Flower's market</option>
                                <option>Construction raw material suppliers</option>
                                <option>Pets</option>
                                <option>Online Documentation service</option>
                                <option>Salons</option>
                                <option>Tourism</option>
                                <option>Automobiles</option>
                                <option>Milk Dairy</option>
                                <option>Fertilizers</option>
                                <option>Non-veg products</option>
                                <option>Vegetables</option>
                                <option>Event managers</option>
                                <option>Consultancy</option>
                                <option>Photography</option>
                                <option>Fruits</option>
                                <option>Recycling materials</option>
                                <option>Others</option>
                            </select>
                        </div>

                        <div class="input-group">
                            <label for="supAddress">Company Address *</label>
                            <input type="text" id="supAddress" placeholder="Street, City, Postal Code">
                        </div>

                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="supCountry">Country/Region *</label>
                                <input type="text" id="supCountry" placeholder="Location for compliance">
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="supTaxId">Tax ID / Company Registration Number * (Mandatory)</label>
                                <input type="text" id="supTaxId" placeholder="Legal identifier">
                            </div>
                        </div>

                        <div class="input-group">
                            <label for="supWebsite">Website URL (Optional)</label>
                            <input type="url" id="supWebsite" placeholder="https://">
                        </div>

                        <div class="input-group">
                            <label for="supLocation">Supply Location * (Mandatory)</label>
                            <input type="text" id="supLocation" placeholder="e.g. Vijayawada" required>
                        </div>

                        <div class="input-group">
                            <label for="supPhoto">Company Logo / Photo *</label>
                            <input type="file" id="supPhoto" accept=".jpg, .jpeg, .png">
                        </div>
                    </div>

                    <!-- ============================================== -->
                    <!--             DISTRIBUTOR SECTION                -->
                    <!-- ============================================== -->
                    <div id="distributorFields" class="dynamic-section">
                        <h3 style="margin: 1.5rem 0 1rem; border-bottom: 2px solid #f0f0f0; padding-bottom: 0.5rem;">Distributor Details</h3>
                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="distName">Company Name *</label>
                                <input type="text" id="distName" placeholder="Full legal name of the business">
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="distContactName">Contact Person Name *</label>
                                <input type="text" id="distContactName" placeholder="Name of authorized representative">
                            </div>
                        </div>

                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="distEmail">Email Address *</label>
                                <input type="email" id="distEmail" placeholder="Primary business email">
                                <span class="error-msg" id="distEmailError"></span>
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="distPhone">Phone/Mobile Number * (Mandatory)</label>
                                <input type="tel" id="distPhone" placeholder="Primary contact number">
                            </div>
                        </div>

                        <div class="input-group">
                            <label for="distAddress">Business Address *</label>
                            <input type="text" id="distAddress" placeholder="Physical location of the distributor">
                        </div>

                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="distTaxId">Tax ID/License Number * (Mandatory)</label>
                                <input type="text" id="distTaxId" placeholder="Tax/VAT number for invoicing">
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="distWebsite">Company Website (Optional)</label>
                                <input type="url" id="distWebsite" placeholder="Official website URL">
                            </div>
                        </div>

                        <div class="input-group">
                            <label for="distCategory">Industry/Sector *</label>
                            <select id="distCategory">
                                <option value="">-- Select Industry --</option>
                                <option>Cook/Chef</option>
                                <option>Herbals</option>
                                <option>Medical(Human's/ Vitanary)</option>
                                <option>Fashion</option>
                                <option>Foods</option>
                                <option>Cabs</option>
                                <option>Electricals</option>
                                <option>Electronics</option>
                                <option>Cleaning service</option>
                                <option>Furniture</option>
                                <option>Beauty</option>
                                <option>Home decors</option>
                                <option>Appliances</option>
                                <option>Auto accessories</option>
                                <option>IT and digital services</option>
                                <option>Digital marketing</option>
                                <option>Priest</option>
                                <option>All type Transportation</option>
                                <option>Toys</option>
                                <option>Education</option>
                                <option>Export and import</option>
                                <option>Pre-crop booking facility (Agriculture)</option>
                                <option>All types of Drones services</option>
                                <option>Computer couching</option>
                                <option>Online tution facility</option>
                                <option>Marriage bureaus</option>
                                <option>Sports</option>
                                <option>Dance</option>
                                <option>Flower's market</option>
                                <option>Construction raw material suppliers</option>
                                <option>Pets</option>
                                <option>Online Documentation service</option>
                                <option>Salons</option>
                                <option>Tourism</option>
                                <option>Automobiles</option>
                                <option>Milk Dairy</option>
                                <option>Fertilizers</option>
                                <option>Non-veg products</option>
                                <option>Vegetables</option>
                                <option>Event managers</option>
                                <option>Consultancy</option>
                                <option>Photography</option>
                                <option>Fruits</option>
                                <option>Recycling materials</option>
                                <option>Others</option>
                            </select>
                        </div>

                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="distRevenue">Annual Revenue/Company Size</label>
                                <input type="text" id="distRevenue" placeholder="Used for segmentation">
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="distRegion">Geographical Territory/Region (Optional)</label>
                                <input type="text" id="distRegion" placeholder="e.g., North Region">
                            </div>
                        </div>

                        <div class="input-group">
                            <label for="distLocation">Supply Location * (Mandatory)</label>
                            <input type="text" id="distLocation" placeholder="e.g. Vijayawada" required>
                        </div>

                        <div class="input-group">
                            <label for="distPhoto">Company Logo / Photo *</label>
                            <input type="file" id="distPhoto" accept=".jpg, .jpeg, .png">
                        </div>
                    </div>

                    <!-- ============================================== -->
                    <!--             BUSINESS PARTNER SECTION           -->
                    <!-- ============================================== -->
                    <div id="partnerFields" class="dynamic-section">
                        <h3 style="margin: 1.5rem 0 1rem; border-bottom: 2px solid #f0f0f0; padding-bottom: 0.5rem;">Business Partner Details</h3>
                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="partOrgName">Organization Name *</label>
                                <input type="text" id="partOrgName" placeholder="Business name">
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="partContactName">Partner Name *</label>
                                <input type="text" id="partContactName" placeholder="Key contact person">
                            </div>
                        </div>

                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="partEmail">Partner Email *</label>
                                <input type="email" id="partEmail" placeholder="Official email">
                                <span class="error-msg" id="partEmailError"></span>
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="partPhone">Phone Number *</label>
                                <input type="tel" id="partPhone" placeholder="Mobile/Office">
                            </div>
                        </div>

                        <div class="input-group">
                            <label for="partAddress">Headquarters Address *</label>
                            <input type="text" id="partAddress" placeholder="Street, City, ZIP">
                        </div>

                        <div class="input-row" style="display: flex; gap: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="partTaxId">PAN/GST Number *</label>
                                <input type="text" id="partTaxId" placeholder="Tax registration identifier">
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 280px;">
                                <label for="partLocation">Operation Location *</label>
                                <input type="text" id="partLocation" placeholder="Primary city of operation">
                            </div>
                        </div>

                        <div class="input-group">
                            <label for="partCategory">Service Sector *</label>
                            <select id="partCategory">
                                <option value="">-- Choose Category --</option>
                                <option>Technical Maintenance</option>
                                <option>Logistics Solutions</option>
                                <option>Financial services</option>
                                <option>Digital Marketing</option>
                                <option>Consultancy</option>
                                <option>Salons</option>
                                <option>Tourism</option>
                                <option>Automobiles</option>
                                <option>Milk Dairy</option>
                                <option>Fertilizers</option>
                                <option>Non-veg products</option>
                                <option>Vegetables</option>
                                <option>Event managers</option>
                                <option>Photography</option>
                                <option>Fruits</option>
                                <option>Recycling materials</option>
                                <option>Others</option>
                            </select>
                        </div>

                        <div class="input-group">
                            <label for="partPhoto">Partner Photo / Logo *</label>
                            <input type="file" id="partPhoto" accept=".jpg, .jpeg, .png">
                        </div>
                    </div>

                    <!-- Common Passwords -->
                    <div id="passwordSection" style="display: none;">
                        <div class="input-row" style="display: flex; gap: 1rem; margin-top: 1rem; flex-wrap: wrap;">
                            <div class="input-group" style="flex: 1; min-width: 250px;">
                                <label for="signupPassword">Create Password *</label>
                                <input type="password" id="signupPassword" placeholder="Strong password">
                                <span class="error-msg" id="signupPasswordError"></span>
                            </div>
                            <div class="input-group" style="flex: 1; min-width: 250px;">
                                <label for="confirmPassword">Confirm Password *</label>
                                <input type="password" id="confirmPassword" placeholder="Confirm password">
                                <span class="error-msg" id="confirmPasswordError"></span>
                            </div>
                        </div>

                        <div class="subscription-container">
                            <h3 style="font-size: 1rem; margin-bottom: 0.5rem; color: #0f172a;">Select Subscription Plan *</h3>
                            <div class="sub-options">
                                <div class="sub-card" onclick="selectPlan(49, event)">
                                    <h4>₹49</h4>
                                    <p>6 Months Plan</p>
                                </div>
                                <div class="sub-card" onclick="selectPlan(99, event)">
                                    <h4>₹99</h4>
                                    <p>1 Year Plan</p>
                                </div>
                            </div>

                            <div id="paymentArea" style="margin-top: 1.5rem; display: none;">
                                <p style="font-size: 0.9rem; font-weight: 600; margin-bottom: 0.8rem;">Choose Payment App:</p>
                                <div class="payment-methods" style="display: grid;">
                                    <button type="button" class="pay-btn" onclick="payVia('phonepe')">
                                        <i class="fas fa-paper-plane" style="color: #6739B7;"></i> PhonePe
                                    </button>
                                    <button type="button" class="pay-btn" onclick="payVia('gpay')">
                                        <i class="fab fa-google-pay" style="color: #4285F4;"></i> GPay
                                    </button>
                                    <button type="button" class="pay-btn" onclick="payVia('navi')">
                                        <i class="fas fa-university" style="color: #FF5722;"></i> Navi
                                    </button>
                                    <button type="button" class="pay-btn" onclick="payVia('paytm')">
                                        <i class="fas fa-wallet" style="color: #00b9f1;"></i> Paytm
                                    </button>
                                </div>
                                <button type="button" id="paymentCompletedBtn" class="btn-payment-done" onclick="notifyAdminPayment()">
                                    <i class="fas fa-check-circle"></i> Payment Completed
                                </button>
                                <p id="paymentStatusText" style="margin-top: 10px; font-size: 0.85rem; text-align: center; color: #64748b; font-weight: 500;"></p>
                            </div>
                        </div>

                        <div class="button-row" style="margin-top: 1.5rem;">
                            <button type="submit" id="registerBtn" class="btn btn-pink btn-locked" disabled title="Complete payment to unlock">Register</button>
                            <button type="button" class="btn btn-outline" onclick="window.location.href='main-login.html'">Login Instead</button>
                        </div>
                    </div>

                    <div style="margin-top: 1.5rem;">
                        <button type="button" class="btn btn-outline" style="width: 100%; border-radius: 10px;" onclick="window.location.href='index.html'">← Back to Portal</button>
                    </div>
                </form>
            </div>
        </section>

        <!-- ID Card Modal -->
        <div class="id-modal-overlay" id="supplierIdModalOverlay">
            <div class="id-card-container">
                <button class="modal-close" onclick="document.getElementById('supplierIdModalOverlay').style.display='none'"><i class="fas fa-times"></i></button>
                <div class="id-card-header">
                    UGES Partner Network
                    <div class="id-card-logo-container">
                        <img src="assets/logo.png" class="id-card-logo" alt="Logo">
                    </div>
                </div>
                <div class="id-card-content-body">
                    <img src="https://via.placeholder.com/150" class="id-card-photo" id="supplierIdPhotoPreview" alt="Profile">
                    <div class="id-card-name" id="supplierIdNamePreview">-</div>
                    <div class="id-card-subtext" id="supplierIdRolePreview">-</div>
                    <div class="id-card-id" id="supplierIdNumPreview">ID: 000000</div>
                    <p style="font-size: 0.8rem; color:#a4b0be; margin-top: 10px;">Official UGES Authorized Partner</p>
                    <button type="button" class="btn btn-pink" style="margin-top: 20px; width: 100%; border-radius: 8px; font-weight: 500;" id="supplierLoginBtn">Proceed to Login</button>
                </div>
            </div>
        </div>

        <footer>
            <div class="footer-content">
                <div class="footer-section footer-brand">
                    <div class="footer-logo-text">
                        <img src="assets/logo.png" alt="UGES">
                        <span>UGES</span>
                    </div>
                    <p>PRECISION. SCALABILITY. EXCELLENCE. Bridging the gap between users and engineering.</p>
                </div>
                
                <div class="footer-section footer-contact">
                    <h3>Contact Us</h3>
                    <p><i class="fas fa-envelope"></i> <a href="mailto:uges24.7customerssupport@gmail.com">uges24.7customerssupport@gmail.com</a></p>
                    <p><i class="fas fa-map-marker-alt"></i> 1-28, Keerthirayuni Gudem, Chandrala, Mylavaram, Krishna District – 521230, Andhra Pradesh, India</p>
                </div>
                
                <div class="footer-section footer-social">
                    <h3>Follow Us</h3>
                    <div class="social-links">
                        <a href="https://www.facebook.com/share/1bjsV27gtU/" target="_blank"><i class="fab fa-facebook-f"></i></a>
                        <a href="https://x.com/ujwal24883" target="_blank"><i class="fab fa-x-twitter"></i></a>
                        <a href="https://www.instagram.com/uges.2224?utm_source=qr&igsh=bXQybTF4bmMzMThs" target="_blank"><i class="fab fa-instagram"></i></a>
                        <a href="https://www.linkedin.com/in/ujwal-borra-257131317?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank"><i class="fab fa-linkedin-in"></i></a>
                        <a href="https://youtube.com/@uges.2224?si=MRIBSp_SHrb0wROQ" target="_blank" title="YouTube"><i class="fab fa-youtube"></i></a>
                        <a href="https://wa.me/919346686110" target="_blank" title="WhatsApp"><i class="fab fa-whatsapp"></i></a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 UJWAL GLOBAL ENGINEERING SERVICES. All rights reserved.</p>
            </div>
        </footer>

        <div id="notificationArea" class="notification-container"></div>
    </div>

    <script type="module">
        import { db, doc, onSnapshot, setDoc } from "./js/script.js";

        let selectedAmount = 0;
        let registrationStatusListener = null;
        let currentSignupId = null;

        window.selectPlan = (amount, event) => {
            selectedAmount = amount;
            document.querySelectorAll('.sub-card').forEach(card => card.classList.remove('active'));
            if (event && event.currentTarget) {
                event.currentTarget.classList.add('active');
            }
            document.getElementById('paymentArea').style.display = 'block';
            document.getElementById('paymentCompletedBtn').style.display = 'block';
        };

        window.payVia = (appType) => {
            if (!selectedAmount) return alert("Please select a plan first!");

            const upiIds = {
                phonepe: '7989141037-2@ibl',
                gpay: 'ujwalborra2224@okaxis',
                navi: '7989141037@naviaxis',
                paytm: '7989141037@ptyes'
            };

            const upiId = upiIds[appType];
            const upiUri = `upi://pay?pa=${upiId}&pn=UGES&am=${selectedAmount}&cu=INR&tn=${encodeURIComponent('UGES Subscription')}`;
            
            // Adding an alert to confirm the redirection
            alert(`Opening ${appType.toUpperCase()}. Please complete the payment of ₹${selectedAmount} to UGES.`);
            
            try {
                window.location.assign(upiUri);
            } catch (err) {
                console.error("Deep link failed:", err);
                window.location.href = upiUri;
            }
        };

        window.notifyAdminPayment = async () => {
            const role = document.getElementById('supplierRole').value;
            let name = "";
            let phone = "";
            let email = "";

            if (role === 'supplier') {
                name = document.getElementById('supContactName').value;
                phone = document.getElementById('supPhone').value;
                email = document.getElementById('supEmail').value;
            } else if (role === 'distributor') {
                name = document.getElementById('distContactName').value;
                phone = document.getElementById('distPhone').value;
                email = document.getElementById('distEmail').value;
            } else if (role === 'partner') {
                name = document.getElementById('partContactName').value;
                phone = document.getElementById('partPhone').value;
                email = document.getElementById('partEmail').value;
            }

            if (!name || !phone || !email) {
                alert("Please fill in your contact details (Name, Phone, Email) before confirming payment.");
                return;
            }

            // Create a unique ID for this signup session based on email/timestamp
            currentSignupId = `signup_${Date.now()}_${email.split('@')[0]}`;
            
            // Create a record in Firestore for admin to update status
            try {
                await setDoc(doc(db, "pending_partner_payments", currentSignupId), {
                    id: currentSignupId,
                    name: name,
                    phone: phone,
                    email: email,
                    role: role,
                    amount: selectedAmount,
                    status: 'pending',
                    timestamp: new Date().toISOString()
                });

                // Start listening for status change
                startStatusListener(currentSignupId);

                const adminVerifyLink = `${window.location.origin}/admin-verify-payment.html?sid=${currentSignupId}`;
                const message = `Hello UGES Admin,\n\nI have completed the payment for my UGES subscription.\n\n*Partner Details:*\nName: ${name}\nRole: ${role}\nPlan: ₹${selectedAmount}\n\n*Note:* please send youre payment screenshot of youre subscription plan to confirm youre payment by uges\n\n*Admin Verification Link:*\n${adminVerifyLink}`;
                
                const whatsappUrl = `https://wa.me/917989141037?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, '_blank');

                document.getElementById('paymentStatusText').innerHTML = `<span class="status-badge status-pending">Waiting for Admin Approval...</span><br><small>Click "Register" once admin approves.</small>`;
                alert("Sent notification to admin! Please wait for approval to unlock the Register button.");
            } catch (error) {
                console.error("Firestore Error:", error);
                alert("Error connecting to server. Please try again.");
            }
        };

        function startStatusListener(sid) {
            if (registrationStatusListener) registrationStatusListener();
            
            registrationStatusListener = onSnapshot(doc(db, "pending_partner_payments", sid), (docSnap) => {
                if (docSnap.exists() && docSnap.data().status === 'completed') {
                    const regBtn = document.getElementById('registerBtn');
                    regBtn.disabled = false;
                    regBtn.classList.remove('btn-locked');
                    regBtn.title = "Register Now!";
                    document.getElementById('paymentStatusText').innerHTML = `<span class="status-badge status-completed">Payment Verified! Registration Unlocked.</span>`;
                    
                    // Stop listening once verified
                    registrationStatusListener();
                }
            });
        }

        document.getElementById('supplierRole').addEventListener('change', function() {
            document.querySelectorAll('.dynamic-section').forEach(el => el.classList.remove('active'));
            document.getElementById('passwordSection').style.display = 'none';
            
            const val = this.value;
            if (val === 'supplier') {
                document.getElementById('supplierFields').classList.add('active');
                document.getElementById('passwordSection').style.display = 'block';
            } else if (val === 'distributor') {
                document.getElementById('distributorFields').classList.add('active');
                document.getElementById('passwordSection').style.display = 'block';
            } else if (val === 'partner') {
                document.getElementById('partnerFields').classList.add('active');
                document.getElementById('passwordSection').style.display = 'block';
            }
        });

        // Set up the login button to pre-fill
        document.getElementById('supplierLoginBtn').addEventListener('click', function() {
            const rawIdText = document.getElementById('supplierIdNumPreview').textContent;
            const id = rawIdText.replace('ID: ', '').trim();
            const actualRole = document.getElementById('supplierRole').value;
            sessionStorage.setItem('prefilled_id', id);
            sessionStorage.setItem('prefilled_role', actualRole === 'partner' ? 'partner' : 'supplier');
            window.location.href = 'main-login.html';
        });
    </script>
    <script type="module" src="js/script.js"></script>
</body>
</html>

```

## Track_customer (track_customer.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Customer Transit Tracking | UGES</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
    <style>
        :root {
            --blue: #1e293b;
            --pink: #FF2E63;
            --green: #22c55e;
            --border: #e2e8f0;
        }

        body { font-family: 'Outfit', sans-serif; margin: 0; background: #ffffff; overflow-x: hidden; }
        
        .transmitter-card {
            width: 100%;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        #map {
            width: 100%;
            height: 50vh;
            background: #e5e7eb;
            z-index: 1;
        }

        .status-badge {
            position: absolute;
            top: 15px;
            left: 15px;
            z-index: 1000;
            background: var(--blue);
            color: #fff;
            padding: 8px 16px;
            border-radius: 30px;
            font-size: 0.8rem;
            font-weight: 600;
            letter-spacing: 0.5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }

        /* Stats Panel */
        .stats-panel {
            width: 100%;
            padding: 2rem 5%;
            background: #fff;
            border-radius: 30px 30px 0 0;
            margin-top: -30px;
            position: relative;
            z-index: 5;
            text-align: center;
            box-shadow: 0 -10px 30px rgba(0,0,0,0.05);
        }

        .loc-data {
            font-weight: 700;
            color: var(--blue);
            font-size: 1.2rem;
            margin-bottom: 0.3rem;
        }

        .sub-data {
            color: #64748b;
            font-size: 0.85rem;
            margin-bottom: 1.5rem;
            line-height: 1.4;
        }

        #Stats { 
            display: flex; 
            justify-content: center; 
            gap: 40px; 
            margin-bottom: 2rem; 
            background: #f8fafc;
            padding: 15px;
            border-radius: 20px;
        }
        
        #Stats div small { font-size: 0.7rem; color: #94a3b8; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; }
        #Stats div b { font-size: 1.3rem; color: var(--blue); }

        /* Arrived Slider */
        .slider-container {
            width: 100%;
            max-width: 350px;
            background: #f1f5f9;
            height: 60px;
            border-radius: 30px;
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            border: 1px solid var(--border);
            margin: 1rem auto 2rem;
        }

        .slider-text { color: #94a3b8; font-weight: 600; font-size: 0.9rem; pointer-events: none; z-index: 1; }
        #sliderBtn {
            position: absolute;
            left: 4px;
            width: 52px;
            height: 52px;
            background: var(--green);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fff;
            font-size: 1.2rem;
            cursor: pointer;
            z-index: 2;
            box-shadow: 0 4px 12px rgba(34, 197, 94, 0.3);
            touch-action: none;
            user-select: none;
        }

        .slider-fill { position: absolute; left: 0; top: 0; bottom: 0; background: var(--green); width: 0; opacity: 0.1; pointer-events: none; }
    </style>
</head>
<body>

    <div class="transmitter-card">
        <div class="status-badge"><i class="fas fa-satellite-dish"></i> LIVE TRANSMISSION</div>
        <div id="map"></div>
        
        <div class="stats-panel">
            <div class="loc-data">Mission In Progress</div>
            <p class="sub-data">Directly navigating to customer's requested location. Your position is visible to the client.</p>

            <div id="Stats">
               <div><small>Distance</small><br><b id="distText">-- km</b></div>
               <div><small>Estimated</small><br><b id="estText">-- mins</b></div>
            </div>

            <p style="font-size:0.8rem; color:#94a3b8; font-weight: 600; margin-bottom: 0.5rem;">SLIDE WHEN ARRIVED AT CUSTOMER DOORSTEP</p>
            <div class="slider-container" id="sliderArea">
                <div class="slider-fill" id="sliderFill"></div>
                <span class="slider-text">SLIDE TO ARRIVE</span>
                <div id="sliderBtn"><i class="fas fa-arrow-right"></i></div>
            </div>
        </div>
    </div>

    <!-- Step 2: GPS Transmitter Logic -->
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
        import { getFirestore, doc, updateDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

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

        const urlParams = new URLSearchParams(window.location.search);
        const orderId = urlParams.get('orderId');

        if (!orderId) {
            alert("No Order ID found!");
            window.location.href = 'engineer-dashboard.html';
        }

        // Initialize Map
        const map = L.map('map', { zoomControl: false }).setView([20, 78], 5);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap'
        }).addTo(map);

        const engIcon = L.icon({
            iconUrl: 'https://img.icons8.com/color/48/scooter.png',
            iconSize: [40, 40],
            iconAnchor: [20, 20]
        });

        const custIcon = L.icon({
            iconUrl: 'https://img.icons8.com/color/48/marker.png',
            iconSize: [40, 40],
            iconAnchor: [20, 40]
        });

        let engMarker = L.marker([0, 0], { icon: engIcon }).addTo(map);
        let custMarker = L.marker([0, 0], { icon: custIcon }).addTo(map);
        let mapInitialized = false;

        // Step 1: Initialize Database Listener (Always active)
        const orderRef = doc(db, "orders", orderId);
        let customerCoords = null;
        
        onSnapshot(orderRef, (snapshot) => {
            const data = snapshot.data();
            if (data && data.customer_lat && data.customer_lng) {
                customerCoords = { lat: data.customer_lat, lng: data.customer_lng };
                custMarker.setLatLng([customerCoords.lat, customerCoords.lng]);
                
                if (!mapInitialized) {
                    map.setView([customerCoords.lat, customerCoords.lng], 15);
                    mapInitialized = true;
                }
                fitBounds();
            }
        });

        function fitBounds() {
            if (engMarker.getLatLng().lat !== 0 && custMarker.getLatLng().lat !== 0) {
                const group = L.featureGroup([engMarker, custMarker]);
                map.fitBounds(group.getBounds().pad(0.3));
            }
        }

        // Step 2: Start GPS Transmitter
        if ("geolocation" in navigator) {
            navigator.geolocation.watchPosition((pos) => {
                const { latitude, longitude } = pos.coords;
                engMarker.setLatLng([latitude, longitude]);
                
                // Update Firestore
                updateDoc(orderRef, {
                    engineer_lat: latitude,
                    engineer_lng: longitude,
                    last_update: new Date().toISOString()
                });

                // Update UI Distances
                if (customerCoords) {
                    const dist = calculateDistance(latitude, longitude, customerCoords.lat, customerCoords.lng);
                    document.getElementById('distText').innerText = `${dist.toFixed(2)} km`;
                    
                    // Simple ETA (Assuming 30km/h average)
                    const mins = Math.ceil((dist / 30) * 60);
                    document.getElementById('estText').innerText = `${mins} mins`;
                    fitBounds();
                }

            }, (err) => {
                console.warn("GPS Error:", err.message);
            }, {
                enableHighAccuracy: true,
                maximumAge: 0,
                timeout: 15000
            });
        } else {
            console.error("GPS Transmitter: Geolocation not supported");
        }

        // Haversine Implementation
        function calculateDistance(lat1, lon1, lat2, lon2) {
            const R = 6371; // Earth's radius in km
            const dLat = (lat2 - lat1) * Math.PI / 180;
            const dLon = (lon2 - lon1) * Math.PI / 180;
            const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
                      Math.sin(dLon/2) * Math.sin(dLon/2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
            return R * c;
        }

        // SLIDER LOGIC


        // 🚒 THE DEFINITIVE SLIDER ENGINE (Pointer Capture Edition)
        const sliderBtn = document.getElementById('sliderBtn');
        const sliderArea = document.getElementById('sliderArea');
        const sliderFill = document.getElementById('sliderFill');
        let isMoving = false;
        let x0 = 0;
        let leftBase = 5;

        sliderBtn.onpointerdown = (e) => {
            isMoving = true;
            x0 = e.clientX;
            sliderBtn.setPointerCapture(e.pointerId);
            sliderBtn.style.transition = 'none';
            console.log("SLIDER: Interaction Started");
        };

        sliderBtn.onpointermove = (e) => {
            if (!isMoving) return;
            const dx = e.clientX - x0;
            const range = sliderArea.offsetWidth - sliderBtn.offsetWidth - 10;
            
            let val = dx;
            if (val < 0) val = 0;
            if (val > range) val = range;

            sliderBtn.style.left = (val + leftBase) + 'px';
            sliderFill.style.width = (val + 30) + 'px';

            if (val >= range) {
                isMoving = false;
                sliderBtn.releasePointerCapture(e.pointerId);
                console.log("SLIDER: Success! Processing Arrival...");
                arrivedAtCustomer();
            }
        };

        sliderBtn.onpointerup = (e) => {
            if (!isMoving) return;
            isMoving = false;
            sliderBtn.releasePointerCapture(e.pointerId);
            sliderBtn.style.transition = 'left 0.4s cubic-bezier(0.18, 0.89, 0.32, 1.28)';
            sliderBtn.style.left = leftBase + 'px';
            sliderFill.style.width = '0px';
        };

        async function arrivedAtCustomer() {
             const statusRef = doc(db, "orders", orderId);
             try {
                // Show loader or disable UI
                sliderBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
                
                await updateDoc(statusRef, {
                    status: 'arrived',
                    arrived_at: new Date().toISOString()
                });
                
                window.location.href = `work-pre-inspection.html?orderId=${orderId}`;
             } catch (err) {
                 console.error("Critical Sync Error:", err);
                 alert("Communication Link Failure. Check Internet.");
                 // Reset slider
                 sliderBtn.innerHTML = '<i class="fas fa-arrow-right"></i>';
                 sliderBtn.style.left = leftBase + 'px';
                 sliderFill.style.width = '0px';
             }
        }
    </script>
</body>
</html>

```

## Work Outcome (work-outcome.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Work Outcome | UGES</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root { --blue: #1e293b; --green: #22c55e; --pink: #FF2E63; }
        body { font-family: 'Outfit', sans-serif; margin: 0; background: #f8fafc; padding: 2rem; }
        .card { background: #fff; padding: 2.5rem; border-radius: 24px; box-shadow: 0 10px 40px rgba(0,0,0,0.05); text-align: center; max-width: 500px; margin: 0 auto; }
        h1 { font-size: 1.8rem; color: var(--blue); margin-bottom: 2rem; }
        
        .outcome-options { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 2.5rem; }
        .option-card {
            border: 2px solid #e2e8f0;
            padding: 1.5rem;
            border-radius: 16px;
            cursor: pointer;
            transition: all 0.3s;
        }
        .option-card i { font-size: 2rem; margin-bottom: 10px; display: block; }
        .option-card.active { border-color: var(--blue); background: rgba(30, 41, 59, 0.05); transform: translateY(-5px); }
        .option-card.active i { color: var(--blue); }

        #remarkBox { display: none; margin-bottom: 2rem; }
        textarea { width: 100%; height: 100px; border-radius: 12px; border: 1px solid #e2e8f0; padding: 15px; font-family: inherit; }

        .btn-submit {
            background: var(--blue);
            color: #fff;
            padding: 1.2rem;
            border: none;
            border-radius: 12px;
            font-weight: 700;
            width: 100%;
            cursor: pointer;
            font-size: 1.1rem;
        }
    </style>
</head>
<body>

    <div class="card">
        <h1>Outcome Analysis</h1>
        <p style="color: #64748b; margin-bottom: 2rem;">Was the service successfully completed?</p>

        <div class="outcome-options">
            <div class="option-card" id="optCompleted" onclick="selectOutcome('completed')">
                <i class="fas fa-check-circle" style="color:var(--green)"></i>
                <b>Work Completed</b>
            </div>
            <div class="option-card" id="optPending" onclick="selectOutcome('pending')">
                <i class="fas fa-clock" style="color:#f59e0b"></i>
                <b>Work Pending</b>
            </div>
        </div>

        <div id="remarkBox">
            <p style="text-align: left; font-size: 0.9rem; margin-bottom: 10px; color: var(--blue);">Reason for Pending Status:</p>
            <textarea id="remarks" placeholder="Explain the issue (e.g. Parts not available, requires visit from senior, etc.)"></textarea>
        </div>

        <button class="btn-submit" id="submitBtn" onclick="submitOutcome()" disabled>Finalize Status</button>
    </div>

    <!-- Firebase -->
    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
        import { getFirestore, doc, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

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

        const urlParams = new URLSearchParams(window.location.search);
        const orderId = urlParams.get('orderId');

        let selectedOutcome = null;

        window.selectOutcome = (outcome) => {
            selectedOutcome = outcome;
            document.getElementById('optCompleted').classList.remove('active');
            document.getElementById('optPending').classList.remove('active');
            
            if(outcome === 'completed') {
                document.getElementById('optCompleted').classList.add('active');
                document.getElementById('remarkBox').style.display = 'none';
            } else {
                document.getElementById('optPending').classList.add('active');
                document.getElementById('remarkBox').style.display = 'block';
            }
            document.getElementById('submitBtn').disabled = false;
        };

        window.submitOutcome = async () => {
            const remarkText = document.getElementById('remarks').value;
            const btn = document.getElementById('submitBtn');
            btn.disabled = true;
            btn.innerText = "Processing...";

            const orderRef = doc(db, "orders", orderId);

            try {
                await updateDoc(orderRef, {
                    status: 'payment_pending',
                    outcome: selectedOutcome,
                    remarks: selectedOutcome === 'pending' ? remarkText : 'Success',
                    completedAt: new Date().toISOString()
                });
                window.location.href = `payment-page.html?orderId=${orderId}`;
            } catch (err) {
                console.error("Error updating outcome:", err);
                alert("Failed to finalize status.");
                btn.disabled = false;
                btn.innerText = "Finalize Status";
            }
        };

        function calculateDistance(lat1, lon1, lat2, lon2) {
            const R = 6371;
            const dLat = (lat2 - lat1) * Math.PI / 180;
            const dLon = (lon2 - lon1) * Math.PI / 180;
            const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
                      Math.sin(dLon/2) * Math.sin(dLon/2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
            return R * c;
        }
    </script>
</body>
</html>

```

## Work Pre Inspection (work-pre-inspection.html)

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pre-Service Inspection | UGES</title>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root { --blue: #1e293b; --green: #22c55e; --pink: #FF2E63; }
        body { font-family: 'Outfit', sans-serif; margin: 0; background: #f8fafc; padding: 2rem; }
        .card { background: #fff; padding: 2rem; border-radius: 24px; box-shadow: 0 10px 40px rgba(0,0,0,0.05); text-align: center; max-width: 500px; margin: 0 auto; }
        .icon-box { font-size: 3rem; color: var(--blue); margin-bottom: 1rem; }
        h1 { font-size: 1.5rem; color: var(--blue); margin-bottom: 1rem; }
        p { color: #64748b; margin-bottom: 2rem; }
        
        .upload-area {
            border: 2px dashed #e2e8f0;
            padding: 2rem;
            border-radius: 12px;
            margin-bottom: 2rem;
            cursor: pointer;
            transition: all 0.3s;
        }
        .upload-area:hover { border-color: var(--blue); background: #f1f5f9; }
        
        #preview {
            width: 100%;
            height: 200px;
            object-fit: contain;
            display: none;
            margin-bottom: 1rem;
            border-radius: 12px;
        }

        .btn-upload {
            background: var(--blue);
            color: #fff;
            padding: 1rem 2rem;
            border: none;
            border-radius: 12px;
            font-weight: 700;
            width: 100%;
            cursor: pointer;
        }
    </style>
</head>
<body>

    <div class="card">
        <div class="icon-box"><i class="fas fa-camera"></i></div>
        <h1>Step 1: Inspect Problem</h1>
        <p>Please upload a clear photo of the issue or the location before starting work.</p>

        <input type="file" id="fileInput" accept="image/*" style="display: none;">
        <div class="upload-area" onclick="document.getElementById('fileInput').click()">
            <img id="preview" src="">
            <div id="placeholder">
                <i class="fas fa-cloud-upload-alt fa-2x"></i>
                <p style="margin: 10px 0 0 0;">Tap to Capture Photo</p>
            </div>
        </div>

        <button class="btn-upload" id="submitBtn" onclick="uploadAndNext()" disabled>Submit & Proceed</button>
    </div>

    <script type="module">
        import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
        import { getFirestore, doc, updateDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";
        import { getAuth } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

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
        const auth = getAuth(app); // Ensure auth is initialized

        const urlParams = new URLSearchParams(window.location.search);
        const orderId = urlParams.get('orderId');

        const fileInput = document.getElementById('fileInput');
        const preview = document.getElementById('preview');
        const placeholder = document.getElementById('placeholder');
        const submitBtn = document.getElementById('submitBtn');

        let base64Image = null;

        // Image compression helper
        const compressImage = async (dataUrl, maxWidth = 800, maxHeight = 800, quality = 0.6) => {
            return new Promise((resolve, reject) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    let width = img.width;
                    let height = img.height;

                    if (width > height) {
                        if (width > maxWidth) {
                            height *= maxWidth / width;
                            width = maxWidth;
                        }
                    } else {
                        if (height > maxHeight) {
                            width *= maxHeight / height;
                            height = maxHeight;
                        }
                    }

                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, width, height);
                    resolve(canvas.toDataURL('image/jpeg', quality));
                };
                img.onerror = () => reject(new Error("Failed to process your photo."));
                img.src = dataUrl;
            });
        };

        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (re) => {
                    base64Image = re.target.result;
                    preview.src = base64Image;
                    preview.style.display = 'block';
                    placeholder.style.display = 'none';
                    submitBtn.disabled = false;
                };
                reader.readAsDataURL(file);
            }
        });

        window.uploadAndNext = async () => {
            if (!orderId) {
                alert("Order ID missing!");
                return;
            }
            submitBtn.disabled = true;
            submitBtn.innerText = "Processing Image...";
            
            try {
                // Step 1: Compress image before Firestore update (Firestore limit is 1MB)
                const optimizedImage = await compressImage(base64Image);
                
                submitBtn.innerText = "Finishing Sync...";
                const orderRef = doc(db, "orders", orderId);
                await updateDoc(orderRef, {
                    problem_photo: optimizedImage,
                    status: 'inspecting'
                });
                window.location.href = `work-outcome.html?orderId=${orderId}`;
            } catch (err) {
                console.error("Firestore Upload Error:", err);
                const errorMsg = (err.code === 'permission-denied') 
                    ? "Upload denied. Please check your Firestore Rules (Engineer ID must match order)." 
                    : "Upload failed. Image might be too large or internet is slow.";
                alert(errorMsg);
                submitBtn.disabled = false;
                submitBtn.innerText = "Submit & Proceed";
            }
        };
    </script>
</body>
</html>

```

