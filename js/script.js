import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-analytics.js";
import { getFirestore, doc, setDoc, getDoc, collection, getDocs, query, where, updateDoc, onSnapshot, addDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBz_Sw2rxsJHE82wwyMinmsLxaLsf8_eik",
    authDomain: "uges-bc814.firebaseapp.com",
    projectId: "uges-bc814",
    storageBucket: "uges-bc814.firebasestorage.app",
    messagingSenderId: "257287676579",
    appId: "1:257287676579:web:99647b04bcaacd49a81516",
    measurementId: "G-FDJH86S7QX"
};

export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app);
export { doc, setDoc, getDoc, collection, getDocs, query, where, updateDoc, onSnapshot, addDoc, deleteDoc, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail };


document.addEventListener('DOMContentLoaded', () => {
    // Select all forms
    const customerForm = document.getElementById('customerLoginForm');
    const engineerForm = document.getElementById('engineerLoginForm');
    const adminForm = document.getElementById('adminLoginForm');
    const signupForm = document.getElementById('signupForm');
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');

    // Email & Phone regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[0-9\s-]{10,15}$/;

    // Helper functions
    const withTimeout = (promise, ms=15000) => {
        return Promise.race([
            promise,
            new Promise((_, reject) => setTimeout(() => reject(new Error("Operation timed out. Please check your data or permissions.")), ms))
        ]);
    };
    
    const showError = (input, errorId, message) => {
        const errorElement = document.getElementById(errorId);
        if (errorElement) {
            errorElement.textContent = message;
            input.classList.add('input-error');
        }
    };

    const clearError = (input, errorId) => {
        const errorElement = document.getElementById(errorId);
        if (errorElement) {
            errorElement.textContent = '';
            input.classList.remove('input-error');
        }
    };

    const showNotification = (message, type) => {
        const area = document.getElementById('notificationArea');
        if (!area) return;
        const toast = document.createElement('div');
        toast.className = `toast toast-${type === 'success' ? 'green' : (type === 'error' ? 'red' : 'yellow')}`;
        // Ensure message is never empty, and handle diverse error types
        const safeMessage = typeof message === 'string' ? message : (message?.message || String(message) || 'System notification received');
        toast.textContent = safeMessage;
        area.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };

    // --- Block Check Logic ---
    const isBlocked = async (email, phone, whatsapp) => {
        try {
            const identifiers = [email, phone, whatsapp].filter(x => x && x.trim() !== '');
            for (let id of identifiers) {
                const blockSnap = await getDoc(doc(db, "blocked_data", id.trim()));
                if (blockSnap.exists()) return true;
            }
            // Also check if any doc in blocked_data has these values as fields
            const qEmail = query(collection(db, "blocked_data"), where("email", "==", email || '-'));
            const qPhone = query(collection(db, "blocked_data"), where("phone", "==", phone || '-'));
            const [snapE, snapP] = await Promise.all([getDocs(qEmail), getDocs(qPhone)]);
            if (!snapE.empty || !snapP.empty) return true;
            
            return false;
        } catch (e) {
            console.warn("Block check failed, proceeding...", e);
            return false;
        }
    };

    // Image processing: resizes & compresses images for Firestore 1MB limit
    const compressImage = async (dataUrl, maxWidth = 800, maxHeight = 800, quality = 0.7) => {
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
            img.onerror = () => reject(new Error("Failed to process your photo. Please ensure it's a valid image file."));
            img.src = dataUrl;
        });
    };

    // Function to read file as Data URL
    const readAsDataURL = (fileInput) => {
        return new Promise((resolve, reject) => {
            if (fileInput && fileInput.files && fileInput.files[0]) {
                const reader = new FileReader();
                reader.onload = (e) => resolve(e.target.result);
                reader.onerror = (e) => reject(new Error("File reader error. Your file might be corrupted."));
                reader.readAsDataURL(fileInput.files[0]);
            } else {
                resolve('https://via.placeholder.com/150'); // fallback default
            }
        });
    };

    // Customer Signup Handler
    if (signupForm) {
        signupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            let isValid = true;

            const name = document.getElementById('fullName');
            const email = document.getElementById('signupEmail');
            const phone = document.getElementById('phone');
            const whatsapp = document.getElementById('whatsapp');
            const state = document.getElementById('state');
            const password = document.getElementById('signupPassword');
            const confirmPassword = document.getElementById('confirmPassword');

            // Validation logic
            if (!name.value) { showError(name, 'fullNameError', 'Name is mandatory'); isValid = false; }
            else { clearError(name, 'fullNameError'); }

            if (!email.value) { showError(email, 'signupEmailError', 'Email is mandatory'); isValid = false; }
            else if (!emailRegex.test(email.value)) { showError(email, 'signupEmailError', 'Invalid email format'); isValid = false; }
            else { clearError(email, 'signupEmailError'); }

            if (!phone.value) { showError(phone, 'phoneError', 'Phone number is mandatory'); isValid = false; }
            else if (!phoneRegex.test(phone.value)) { showError(phone, 'phoneError', 'Invalid phone number'); isValid = false; }
            else { clearError(phone, 'phoneError'); }

            if (!whatsapp.value) { showError(whatsapp, 'whatsappError', 'WhatsApp number is mandatory'); isValid = false; }
            else { clearError(whatsapp, 'whatsappError'); }

            if (!state.value) { showError(state, 'stateError', 'Please select your state'); isValid = false; }
            else { clearError(state, 'stateError'); }

            if (!password.value) { showError(password, 'signupPasswordError', 'Password is mandatory'); isValid = false; }
            else { clearError(password, 'signupPasswordError'); }

            if (password.value !== confirmPassword.value) { showError(confirmPassword, 'confirmPasswordError', 'Passwords do not match'); isValid = false; }
            else if (!confirmPassword.value) { showError(confirmPassword, 'confirmPasswordError', 'Confirm password is mandatory'); isValid = false; }
            else { clearError(confirmPassword, 'confirmPasswordError'); }

            if (isValid) {
                const submitBtn = signupForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Registering...';
                submitBtn.disabled = true;

                try {
                    const trimmedEmail = email.value.trim();
                    const trimmedPhone = phone.value.trim();
                    const trimmedWhatsapp = whatsapp.value.trim();
                    const trimmedPass = password.value.trim();

                    // Check if blocked
                    if (await isBlocked(trimmedEmail, trimmedPhone, trimmedWhatsapp)) {
                        throw new Error('Access Denied: This email or phone is restricted from UGES services.');
                    }
                    
                    const userData = {
                        name: name.value.trim(),
                        email: trimmedEmail,
                        phone: phone.value.trim(),
                        whatsapp: whatsapp.value.trim(),
                        state: state.value,
                        password: trimmedPass,
                        role: 'customer',
                        createdAt: new Date().toISOString()
                    };

                    // Step 1: Create Auth User
                    const userCredential = await createUserWithEmailAndPassword(auth, trimmedEmail, trimmedPass);
                    
                    // Step 2: Store in Firestore
                    await withTimeout(setDoc(doc(db, "customers", trimmedEmail), userData));
                    
                    showNotification('Account created successfully! Redirecting...', 'success');
                    
                    // Automatically store profile for immediate booking flow
                    localStorage.setItem('uges_auth_token', userCredential.user.accessToken);
                    localStorage.setItem('uges_customer_email', trimmedEmail);
                    localStorage.setItem('uges_customer_name', userData.name);
                    localStorage.setItem('uges_customer_phone', userData.phone);
                    localStorage.setItem('uges_customer_whatsapp', userData.whatsapp);
                    localStorage.setItem('uges_customer_state', userData.state);

                    setTimeout(() => {
                        const pending = sessionStorage.getItem('pending_booking_item');
                        window.location.href = pending ? 'booking-execution.html' : 'home.html';
                    }, 2000);

                } catch (error) {
                    console.error("Signup Error Stack:", error);
                    let userMsg = error.message;
                    if (error.code === 'auth/email-already-in-use') userMsg = "This email is already registered.";
                    if (error.code === 'auth/weak-password') userMsg = "Password is too weak (min 6 characters).";
                    if (error.code === 'auth/operation-not-allowed') {
                        alert('ACTION REQUIRED: Firebase Email/Password is disabled in Console.');
                    }
                    showNotification('Signup Failed: ' + userMsg, 'error');
                } finally {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }
            }
        });
    }

    // Customer Login Handler
    if (customerForm) {
        customerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            let isValid = true;
            const email = document.getElementById('customerEmail');
            const password = document.getElementById('customerPassword');

            if (!email.value) { showError(email, 'customerEmailError', 'Email is mandatory'); isValid = false; }
            else { clearError(email, 'customerEmailError'); }

            if (!password.value) { showError(password, 'customerPasswordError', 'Password is mandatory'); isValid = false; }
            else { clearError(password, 'customerPasswordError'); }

            if (isValid) {
                const submitBtn = customerForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Logging in...';
                submitBtn.disabled = true;

                try {
                    // Block check
                    if (await isBlocked(email.value.trim())) {
                        throw new Error('Account Blocked: Access restricted by administration.');
                    }
                    const snapshot = await withTimeout(getDoc(doc(db, "customers", email.value)));
                    
                    if (snapshot.exists()) {
                        const parsedUser = snapshot.data();
                        const userCredential = await signInWithEmailAndPassword(auth, email.value, password.value);
                        localStorage.setItem('uges_auth_token', userCredential.user.accessToken);
                        localStorage.setItem('uges_customer_email', email.value);
                        localStorage.setItem('uges_customer_name', parsedUser.name || 'UGES Client');
                        localStorage.setItem('uges_customer_phone', parsedUser.phone || '');
                        localStorage.setItem('uges_customer_whatsapp', parsedUser.whatsapp || '');
                        localStorage.setItem('uges_customer_state', parsedUser.state || '');
                        
                        showNotification('Welcome back! Logging in...', 'success');
                        
                        const pending = sessionStorage.getItem('pending_booking_item');
                        const redirect = sessionStorage.getItem('login_redirect');
                        setTimeout(() => {
                            if (redirect) {
                                sessionStorage.removeItem('login_redirect');
                                window.location.href = redirect;
                            } else if (pending) {
                                window.location.href = 'home.html'; // Logic in home.html will handle the rest
                            } else {
                                window.location.href = 'home.html';
                            }
                        }, 1000);
                    } else {
                        showNotification('User not found. Please sign up.', 'error');
                        showError(email, 'customerEmailError', 'User record not found');
                    }
                } catch (error) {
                console.error(error);
                    showNotification('Login error. ' + error.message, 'error');
                } finally {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }
            }
        });
    }

    // Forgot Password Handler (OTP Flow)
    if (forgotPasswordForm) {
        let generatedOtp = null;
        let registeredEmailKey = null;

        forgotPasswordForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const phoneInput = document.getElementById('resetPhone');
            const phoneVal = phoneInput.value;

            if (!phoneVal) {
                showError(phoneInput, 'resetPhoneError', 'Phone number is required');
                return;
            } else {
                clearError(phoneInput, 'resetPhoneError');
            }

            const submitBtn = forgotPasswordForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Verifying...';
            submitBtn.disabled = true;

            try {
                const snapshot = await withTimeout(getDocs(collection(db, "customers")));
                let foundKey = null;
                snapshot.forEach((docSnap) => {
                    const data = docSnap.data();
                    if (data.phone === phoneVal) {
                        foundKey = docSnap.id;
                    }
                });

                if (!foundKey) {
                    showNotification('No account found with this phone number.', 'error');
                    showError(phoneInput, 'resetPhoneError', 'Phone number not registered');
                    return;
                }

                registeredEmailKey = foundKey;
                await sendPasswordResetEmail(auth, foundKey);
                
                showNotification('Password reset link has been sent to your registered email address!', 'success');
                setTimeout(() => window.location.href = 'main-login.html', 3000);
            } catch (error) {
                console.error(error);
                showNotification('Error finding user. ' + error.message, 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });

        const verifyBtn = document.getElementById('verifyOtpBtn');
        if (verifyBtn) {
            verifyBtn.addEventListener('click', () => {
                const otpInput = document.getElementById('otpInput');
                if (otpInput.value === generatedOtp) {
                    showNotification('OTP Verified Successfully!', 'success');
                    sessionStorage.setItem('resetting_email', registeredEmailKey);
                    setTimeout(() => window.location.href = 'reset-password.html', 1000);
                } else {
                    showError(otpInput, 'otpError', 'Invalid OTP. Please try again.');
                    showNotification('Incorrect OTP entered.', 'error');
                }
            });
        }
    }

    // Reset Password Handler
    const resetForm = document.getElementById('resetPasswordForm');
    if (resetForm) {
        const emailToReset = sessionStorage.getItem('resetting_email');
        if (!emailToReset) {
            window.location.href = 'main-login.html'; 
        }

        resetForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const newPass = document.getElementById('newPassword');
            const confirmPass = document.getElementById('confirmNewPassword');
            let isValid = true;

            if (!newPass.value) { showError(newPass, 'newPasswordError', 'New password is required'); isValid = false; }
            else { clearError(newPass, 'newPasswordError'); }

            if (newPass.value !== confirmPass.value) { 
                showError(confirmPass, 'confirmNewPasswordError', 'Passwords do not match'); 
                isValid = false; 
            } else if (!confirmPass.value) {
                showError(confirmPass, 'confirmNewPasswordError', 'Please confirm your password');
                isValid = false;
            } else {
                clearError(confirmPass, 'confirmNewPasswordError');
            }

            if (isValid) {
                const submitBtn = resetForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Updating...';
                submitBtn.disabled = true;

                try {
                    const snapshot = await withTimeout(getDoc(doc(db, "customers", emailToReset)));
                    if (snapshot.exists()) {
                        const parsedUser = snapshot.data();
                        parsedUser.password = newPass.value;
                        await withTimeout(setDoc(doc(db, "customers", emailToReset), parsedUser));
                        
                        showNotification('Password updated successfully!', 'success');
                        sessionStorage.removeItem('resetting_email');
                        setTimeout(() => window.location.href = 'main-login.html', 2000);
                    }
                } catch (error) {
                    console.error(error);
                    showNotification('Error updating password. ' + error.message, 'error');
                } finally {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }
            }
        });
    }

    // Supplier & Partner Dashboard Logic
    if (window.location.pathname.includes('supplier-dashboard.html') || window.location.pathname.includes('business-partner-dashboard.html')) {
        const partnerId = localStorage.getItem('uges_partner_id');
        if (!partnerId) {
            window.location.href = 'main-login.html';
        }

        const loadDashboard = async () => {
            try {
                const snapshot = await getDoc(doc(db, "suppliers", partnerId));
                if (snapshot.exists()) {
                    const data = snapshot.data();
                    document.getElementById('displayOrgName').textContent = data.name;
                    document.getElementById('displayIndustry').textContent = data.category;
                    document.getElementById('navProfilePhoto').src = data.photo || 'https://via.placeholder.com/35';

                    // Profile Modal
                    document.getElementById('pPhoto').src = data.photo;
                    document.getElementById('profileDetails').innerHTML = `
                        <p><strong>Partner ID:</strong> ${data.id}</p>
                        <p><strong>Contact Person:</strong> ${data.contactPerson}</p>
                        <p><strong>Email:</strong> ${data.email}</p>
                        <p><strong>Phone:</strong> ${data.phone}</p>
                        <p><strong>Category:</strong> ${data.role.toUpperCase()}</p>
                        <p><strong>Industry:</strong> ${data.category}</p>
                        <p><strong>Location:</strong> ${data.location}</p>
                        <p><strong>Address:</strong> ${data.address}</p>
                        <p><strong>Tax ID:</strong> ${data.taxId}</p>
                    `;

                    loadItems();
                    loadHistory();
                    
                    // Unified Financial Compliance for Suppliers
                    if(typeof checkFinancialCompliance === "function") {
                        checkFinancialCompliance(data.name);
                    }
                }
            } catch (err) {
                console.error(err);
            }
        };

        const loadItems = async () => {
            const grid = document.getElementById('itemsGrid');
            try {
                const itemsSnap = await getDocs(collection(db, `suppliers/${partnerId}/items`));
                if (itemsSnap.empty) {
                    grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-dim); padding-top: 50px;"><i class="fas fa-box-open" style="font-size: 4rem; opacity: 0.2; display: block; margin-bottom: 20px;"></i><p>No items added yet.</p></div>`;
                    return;
                }
                grid.innerHTML = '';
                itemsSnap.forEach(docSnap => {
                    const item = docSnap.data();
                    const card = document.createElement('div');
                    card.className = 'item-card';
                    card.innerHTML = `
                        <img src="${item.photo}" class="item-img" alt="${item.title}">
                        <div class="item-content">
                            <h3 class="item-title">${item.title}</h3>
                            <p class="item-desc">${item.description}</p>
                            <p class="item-price">Range: ₹${item.minPrice} - ₹${item.maxPrice}</p>
                            <p style="font-size: 0.7rem; color: #94a3b8; margin-top:10px;">ID: ${item.id}</p>
                        </div>
                    `;
                    grid.appendChild(card);
                });
            } catch (err) {
                console.error(err);
            }
        };

        const loadHistory = async () => {
            const historyBody = document.getElementById('historyBody');
            try {
                const historySnap = await getDocs(collection(db, `suppliers/${partnerId}/history`));
                historyBody.innerHTML = '';

                // Maintenance Summary in History
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                const dateStr = yesterday.toISOString().split('T')[0];
                let dayTotal = 0;
                
                if (!historySnap.empty) {
                    historySnap.docs.forEach(docSnap => {
                        const h = docSnap.data();
                        if(h.timestamp && new Date(h.timestamp).toISOString().startsWith(dateStr)) {
                            dayTotal += parseFloat(h.amount || 0);
                        }
                    });

                    if (dayTotal > 0) {
                        const due = (dayTotal * 0.10).toFixed(2);
                        const pq = query(collection(db, "maintenance_charges"), 
                            where("engineer_id", "==", partnerId), 
                            where("date", "==", dateStr),
                            where("status", "==", "completed")
                        );
                        const pSnap = await getDocs(pq);
                        if (pSnap.empty) {
                            const infoRow = document.createElement('tr');
                            infoRow.innerHTML = `
                                <td colspan="5" style="background: rgba(255,46,99,0.05); padding: 15px;">
                                    <div style="display:flex; justify-content:space-between; align-items:center;">
                                        <b style="color:var(--primary)">Pending Maintenance (Yesterday): ₹${due}</b>
                                        <button class="btn-submit" style="padding: 5px 15px; width:auto; margin:0;" onclick="contactAdminForMaintenance('${dateStr}', '${due}', document.getElementById('displayOrgName').textContent)">PAY NOW</button>
                                    </div>
                                </td>
                            `;
                            historyBody.appendChild(infoRow);
                        } else {
                            const infoRow = document.createElement('tr');
                            infoRow.innerHTML = `
                                <td colspan="5" style="background: rgba(16,185,129,0.05); padding: 15px;">
                                    <div style="display:flex; align-items:center; gap: 10px; color:#059669;">
                                        <i class="fas fa-check-circle"></i>
                                        <b>Your payment status of 10% to UGES is up to date</b>
                                    </div>
                                </td>
                            `;
                            historyBody.appendChild(infoRow);
                        }
                    }

                    historySnap.forEach(docSnap => {
                        const h = docSnap.data();
                        const row = document.createElement('tr');
                        const statusColor = h.payment_status === 'completed' ? '#10b981' : '#f59e0b';
                        const statusText = h.payment_status === 'completed' ? 'Completed' : 'Pending';
                        row.innerHTML = `
                            <td>${h.itemId || h.id || 'N/A'}</td>
                            <td>${h.itemName}</td>
                            <td>${h.customerName} (${h.customerPhone})</td>
                            <td>${new Date(h.timestamp || Date.now()).toLocaleDateString()}</td>
                            <td><span style="background:${statusColor}; color:white; padding:4px 10px; border-radius:15px; font-size:0.8rem; font-weight:700;">${statusText}</span></td>
                        `;
                        historyBody.appendChild(row);
                    });
                } else {
                    historyBody.innerHTML = '<tr><td colspan="5" style="text-align: center;">No history found.</td></tr>';
                }
            } catch (err) {
                console.error(err);
            }
        };

        document.getElementById('itemForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = e.target.querySelector('button[type="submit"]');
            btn.disabled = true;
            btn.textContent = 'Adding...';

            try {
                const title = document.getElementById('itemTitle').value;
                const desc = document.getElementById('itemDesc').value;
                const min = document.getElementById('minPrice').value;
                const max = document.getElementById('maxPrice').value;
                const photoInput = document.getElementById('itemPhotoInput');
                
                if(!photoInput.files[0]) throw new Error('Item photo is mandatory');
                const photoData = await readAsDataURL(photoInput);
                
                const itemId = partnerId + "-" + Math.floor(1000 + Math.random() * 9000);
                const newItem = {
                    id: itemId,
                    title,
                    description: desc,
                    minPrice: min,
                    maxPrice: max,
                    photo: photoData,
                    timestamp: Date.now()
                };

                await setDoc(doc(db, `suppliers/${partnerId}/items`, itemId), newItem);
                showNotification('Item added successfully!', 'success');
                document.getElementById('addItemModal').style.display = 'none';
                e.target.reset();
                document.getElementById('itemPhotoPreview').style.display = 'none';
                loadItems();
            } catch (err) {
                showNotification(err.message, 'error');
            } finally {
                btn.disabled = false;
                btn.textContent = 'Add Item';
            }
        });

        document.getElementById('profileLink').addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('profileModal').style.display = 'flex';
        });

        document.getElementById('historyLink').addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('historyModal').style.display = 'flex';
        });

        document.getElementById('settingsLink').addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('settingsModal').style.display = 'flex';
        });

        document.getElementById('logoutBtn').addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.clear();
            sessionStorage.clear();
            window.location.href = 'index.html';
        });

        loadDashboard();
    }

    // Engineer Signup Logic
    const engSignupForm = document.getElementById('engineerSignupForm');
    let engineerWorks = {
        res: [],
        com: [],
        hosp: []
    };

    const renderWorks = (prefix) => {
        const list = document.getElementById(`${prefix}WorksList`);
        if (!list) return;
        list.innerHTML = '';
        engineerWorks[prefix].forEach((work, index) => {
            const tag = document.createElement('span');
            tag.className = 'work-tag';
            tag.innerHTML = `${work} <span class="remove-work" data-index="${index}" data-prefix="${prefix}">&times;</span>`;
            list.appendChild(tag);
        });

        list.querySelectorAll('.remove-work').forEach(btn => {
            btn.onclick = (e) => {
                const idx = e.target.getAttribute('data-index');
                const pref = e.target.getAttribute('data-prefix');
                engineerWorks[pref].splice(idx, 1);
                renderWorks(pref);
            };
        });
    };

    const setupWorkListeners = (prefix) => {
        const addBtn = document.getElementById(`${prefix}AddWorkBtn`);
        const input = document.getElementById(`${prefix}WorkInput`);
        if (addBtn && input) {
            addBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const val = input.value.trim();
                if (val && !engineerWorks[prefix].includes(val)) {
                    engineerWorks[prefix].push(val);
                    input.value = '';
                    renderWorks(prefix);
                }
            });
            input.addEventListener('keypress', (e) => {
                if(e.key === 'Enter') {
                    e.preventDefault();
                    addBtn.click();
                }
            });
        }
    };

    if (engSignupForm) {
        setupWorkListeners('res');
        setupWorkListeners('com');
        setupWorkListeners('hosp');
    }

    if (engSignupForm) {
        engSignupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const domain = document.getElementById('engineerDomain').value;
            if (!domain) {
                showNotification('Please select a domain category first', 'error');
                return;
            }

            const passwordElem = document.getElementById('signupPassword');
            const confirmPassElem = document.getElementById('confirmPassword');
            
            if (!passwordElem || !confirmPassElem || !passwordElem.value || passwordElem.value !== confirmPassElem.value) {
                if (confirmPassElem) showError(confirmPassElem, 'confirmPasswordError', 'Passwords must match and cannot be empty');
                showNotification('Invalid Passwords or security field missing', 'error');
                return;
            } else {
                clearError(confirmPassElem, 'confirmPasswordError');
            }

            const password = passwordElem.value;

            const submitBtn = engSignupForm.querySelector('button[type="submit"]') || document.getElementById('regProfessionalBtn');
            const originalText = submitBtn ? submitBtn.textContent : 'Submit';
            if (submitBtn) {
                submitBtn.textContent = 'Processing...';
                submitBtn.disabled = true;
            }

            const plan = document.querySelector('input[name="subPlan"]:checked')?.value;
            const expiryDate = new Date();
            if (plan === '6months') expiryDate.setMonth(expiryDate.getMonth() + 6);
            else if (plan === '1year') expiryDate.setFullYear(expiryDate.getFullYear() + 1);

            const engineerId = Math.floor(100000 + Math.random() * 900000).toString();
            let userData = {
                id: engineerId,
                role: 'engineer',
                domain: domain,
                plan: plan,
                expiryDate: expiryDate.toISOString(),
                password: password,
                timestamp: Date.now()
            };

            let photoFile = null;

            try {
                // Block check
                const emailCheckElem = (domain === 'residential') ? document.getElementById('resEmail') : 
                                       (domain === 'commercial') ? document.getElementById('comEmail') : 
                                       document.getElementById('hospEmail');
                const phoneCheckElem = (domain === 'residential') ? document.getElementById('resPhone') : 
                                       (domain === 'commercial') ? document.getElementById('comCompanyContact') : 
                                       document.getElementById('hospPhone');
                
                const emailCheck = emailCheckElem ? emailCheckElem.value : '';
                const phoneCheck = phoneCheckElem ? phoneCheckElem.value : '';

                if (await isBlocked(emailCheck, phoneCheck)) {
                    throw new Error('Security Restriction: These credentials cannot be used for registration.');
                }

                if (domain === 'residential') {
                    const name = document.getElementById('resName').value;
                    const email = document.getElementById('resEmail').value;
                    const phone = document.getElementById('resPhone').value;
                    photoFile = document.getElementById('resPhoto');

                    if (!name || !email || !phone || !photoFile.files[0]) {
                        throw new Error('Please fill all mandatory residential fields and upload photo');
                    }

                    userData.name = name;
                    userData.email = email;
                    userData.phone = phone;
                    userData.whatsapp = document.getElementById('resWhatsapp').value;
                    userData.experience = document.getElementById('resExperience').value;
                    userData.works = engineerWorks.res;
                    userData.location = {
                        state: document.getElementById('resState').value,
                        district: document.getElementById('resDistrict').value,
                        city: document.getElementById('resCity').value,
                        village: document.getElementById('resVillage').value
                    };
                    userData.idProofType = document.getElementById('resIdType').value;
                    userData.idProofNum = document.getElementById('resIdNum').value;
                    
                } else if (domain === 'commercial') {
                    const company = document.getElementById('comCompany').value;
                    const email = document.getElementById('comEmail').value;
                    photoFile = document.getElementById('comLogo');

                    if (!company || !email || !photoFile.files[0]) {
                        throw new Error('Please fill mandatory company fields and upload photo/logo');
                    }

                    userData.name = company;
                    userData.email = email;
                    userData.ceo = document.getElementById('comCeo').value;
                    userData.companyContact = document.getElementById('comCompanyContact').value;
                    userData.personalContact = document.getElementById('comPersonalContact').value;
                    userData.website = document.getElementById('comUrl').value;
                    userData.account = document.getElementById('comAccount').value;
                    userData.employees = document.getElementById('comEmployees').value;
                    userData.experience = document.getElementById('comExperience').value;
                    userData.works = engineerWorks.com;
                    userData.licenses = document.getElementById('comLicenses').value;
                    
                    userData.hasTrademark = document.getElementById('comTrademarkYes').value;
                    if(userData.hasTrademark === 'Yes') {
                        userData.trademarkDetails = document.getElementById('comTrademarkDetails').value;
                    }

                } else if (domain === 'hospitality') {
                    const name = document.getElementById('hospName').value;
                    const email = document.getElementById('hospEmail').value;
                    const phone = document.getElementById('hospPhone').value;
                    photoFile = document.getElementById('hospPhoto');

                    if (!name || !email || !phone || !photoFile.files[0]) {
                        throw new Error('Please fill mandatory hospitality fields and upload photo');
                    }

                    userData.name = name;
                    userData.email = email;
                    userData.phone = phone;
                    userData.whatsapp = document.getElementById('hospWhatsapp').value;
                    userData.experience = document.getElementById('hospExperience').value;
                    userData.works = engineerWorks.hosp;
                    userData.idProofType = document.getElementById('hospIdType').value;
                    userData.idProofNum = document.getElementById('hospIdNum').value;
                }

                // UNIFIED SERVICE CODE COLLECTION
                const checkedCodes = [];
                const checkedNames = [];
                document.querySelectorAll('input[name="engineerServiceCodes"]:checked').forEach(cb => {
                    checkedCodes.push(cb.value);
                    const nameSpan = cb.parentElement.querySelector('span:not(.service-code-tag)');
                    if (nameSpan) checkedNames.push(nameSpan.innerText);
                });

                userData.services = checkedCodes;
                if (domain === 'residential') userData.works = [...new Set([...checkedNames, ...(engineerWorks.res || [])])];
                else if (domain === 'commercial') userData.works = [...new Set([...checkedNames, ...(engineerWorks.com || [])])];
                else if (domain === 'hospitality') userData.works = [...new Set([...checkedNames, ...(engineerWorks.hosp || [])])];

                showNotification('Registering profile...', 'success');
                const photoDataUrl = await readAsDataURL(photoFile);
                userData.photo = photoDataUrl;

                await createUserWithEmailAndPassword(auth, userData.email, password);
                await withTimeout(setDoc(doc(db, "engineers", engineerId), userData));

                const modal = document.getElementById('idModalOverlay');
                document.getElementById('idPhotoPreview').src = photoDataUrl;
                document.getElementById('idNamePreview').textContent = userData.name;
                document.getElementById('idNumPreview').textContent = `ID: ${engineerId}`;
                
                const subtext = document.getElementById('idSubtextPreview');
                if (domain === 'residential') subtext.textContent = `Residential Specialist | Experience: ${userData.experience || 0} Yrs`;
                else if (domain === 'commercial') subtext.textContent = `Commercial Services | Experience: ${userData.experience || 0} Yrs`;
                else if (domain === 'hospitality') subtext.textContent = `Hospitality Support | Experience: ${userData.experience || 0} Yrs`;

                showNotification('Registration successful! Generating ID Card...', 'success');
                setTimeout(() => {
                    modal.style.display = 'flex';
                }, 500);

                // Setup modal redirect
                const loginBtn = document.getElementById('engineerLoginBtn');
                if (loginBtn) {
                    loginBtn.onclick = () => {
                        // Pre-fill login info for main-login.html
                        sessionStorage.setItem('prefilled_role', 'engineer');
                        sessionStorage.setItem('prefilled_id', engineerId);
                        window.location.href = `main-login.html`;
                    };
                }

            } catch (err) {
                console.error("Signup Error:", err);
                showNotification(err.message || 'Error occurred during registration', 'error');
            } finally {
                if (submitBtn) {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }
            }
        });
    }

    // Engineer Login Handler
    if (engineerForm) {
        engineerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const engId = document.getElementById('engineerId').value.trim();
            const pass = document.getElementById('engineerPassword').value.trim();
            
            if (!engId || !pass) {
                showNotification('Please enter BOTH Engineer ID and Password.', 'yellow');
                return;
            }

            const submitBtn = engineerForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Logging in...';
            submitBtn.disabled = true;

            try {
                const snapshot = await withTimeout(getDoc(doc(db, "engineers", engId)));
                if(snapshot.exists()) {
                    const parsedUser = snapshot.data();

                    // Block check
                    if (await isBlocked(parsedUser.email, parsedUser.phone)) {
                        throw new Error('Access Revoked: Your engineer profile has been restricted.');
                    }
                    
                    // Authentication via Email stored in profile
                    const userCredential = await signInWithEmailAndPassword(auth, parsedUser.email, pass);
                    
                    showNotification('Engineer Authenticated! Opening Dashboard...', 'success');
                    
                    // Save session details
                    localStorage.setItem('uges_auth_token', userCredential.user.accessToken);
                    localStorage.setItem('uges_engineer_id', engId);
                    localStorage.setItem('uges_engineer_email', parsedUser.email);

                    setTimeout(() => {
                        window.location.href = 'engineer-dashboard.html';
                    }, 1200);
                } else {
                    showNotification('Engineer ID (' + engId + ') not found in our records.', 'error');
                }
            } catch (error) {
                console.error("Engineer Login Error:", error);
                let userMsg = "Login failed.";
                if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') userMsg = "Incorrect password.";
                if (error.code === 'auth/user-not-found') userMsg = "Account not found.";
                showNotification(userMsg + " (" + error.message + ")", 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // Engineer Forgot Password Logic
    const engForgotForm = document.getElementById('engineerForgotForm');
    if (engForgotForm) {
        let genEngOtp = null;
        let authIdData = null; 
        
        const engSendOtpBtn = document.getElementById('engSendOtpBtn');
        const engVerifyOtpBtn = document.getElementById('engVerifyOtpBtn');

        if(engSendOtpBtn) {
            engSendOtpBtn.addEventListener('click', async (e) => {
                e.preventDefault();
                const domain = document.getElementById('engForgotDomain').value;
                let searchValue = null;
                let searchField = null; 
                
                if (domain === 'residential') {
                    searchValue = document.getElementById('engResId').value;
                    searchField = 'id';
                } else if (domain === 'commercial') {
                    searchValue = document.getElementById('engComEmail').value;
                    searchField = 'email';
                } else if (domain === 'hospitality') {
                    searchValue = document.getElementById('engHospPhone').value;
                    searchField = 'phone';
                }

                if (!searchValue) {
                    showNotification('Please enter the required verification detail', 'error');
                    return;
                }

                engSendOtpBtn.textContent = 'Searching...';
                engSendOtpBtn.disabled = true;

                try {
                    const snapshot = await withTimeout(getDocs(collection(db, "engineers")));
                    let foundKey = null;
                    snapshot.forEach((docSnap) => {
                        const data = docSnap.data();
                        if (data.domain === domain && data[searchField] === searchValue) {
                            foundKey = docSnap.id;
                        }
                    });

                    if (!foundKey) {
                        showNotification('No engineer found with those details in this domain.', 'error');
                        return;
                    }

                    authIdData = foundKey;
                    
                    let userEmailToReset = null;
                    snapshot.forEach((docSnap) => {
                        const data = docSnap.data();
                        if (data.domain === domain && data[searchField] === searchValue) {
                            userEmailToReset = data.email;
                        }
                    });

                    await sendPasswordResetEmail(auth, userEmailToReset);
                    showNotification('Password reset link has been sent to your registered email address!', 'success');
                    setTimeout(() => window.location.href = 'main-login.html', 3000);
                } catch (error) {
                console.error(error);
                    showNotification('Error finding engineer.', 'error');
                } finally {
                    engSendOtpBtn.textContent = 'Send OTP';
                    engSendOtpBtn.disabled = false;
                }
            });
        }

        if(engVerifyOtpBtn) {
            engVerifyOtpBtn.addEventListener('click', () => {
                const otpInput = document.getElementById('engOtpInput').value;
                if (otpInput === genEngOtp) {
                    showNotification('Engineer Identity Verified!', 'success');
                    sessionStorage.setItem('resetting_eng_key', authIdData);
                    setTimeout(() => window.location.href = 'engineer-reset-password.html', 1500);
                } else {
                    showNotification('Invalid OTP. Please try again.', 'error');
                }
            });
        }
    }

    // Engineer Reset Password Handler
    const engResetForm = document.getElementById('engResetPasswordForm');
    if (engResetForm) {
        const engKeyToReset = sessionStorage.getItem('resetting_eng_key');
        if (!engKeyToReset) {
            window.location.href = 'main-login.html'; 
        }

        engResetForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const newPass = document.getElementById('engNewPassword');
            const confirmPass = document.getElementById('engConfirmNewPassword');
            let isValid = true;

            if (!newPass.value) { showError(newPass, 'engNewPasswordError', 'New password is required'); isValid = false; }
            else { clearError(newPass, 'engNewPasswordError'); }

            if (newPass.value !== confirmPass.value) { 
                showError(confirmPass, 'engConfirmNewPasswordError', 'Passwords do not match'); 
                isValid = false; 
            } else if (!confirmPass.value) {
                showError(confirmPass, 'engConfirmNewPasswordError', 'Please confirm your password');
                isValid = false;
            } else {
                clearError(confirmPass, 'engConfirmNewPasswordError');
            }

            if (isValid) {
                const submitBtn = engResetForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Updating...';
                submitBtn.disabled = true;

                try {
                    const snapshot = await withTimeout(getDoc(doc(db, "engineers", engKeyToReset)));
                    if (snapshot.exists()) {
                        const parsedUser = snapshot.data();
                        parsedUser.password = newPass.value;
                        await withTimeout(setDoc(doc(db, "engineers", engKeyToReset), parsedUser));
                        
                        showNotification('Engineer Password updated successfully!', 'success');
                        sessionStorage.removeItem('resetting_eng_key');
                        setTimeout(() => window.location.href = 'main-login.html', 2000);
                    }
                } catch (error) {
                console.error(error);
                    showNotification('Error updating password.', 'error');
                } finally {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }
            }
        });
    }

    const adminSignupForm = document.getElementById('adminSignupForm');
    if (adminSignupForm) {
        adminSignupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const role = document.getElementById('adminRole').value;
            if (!role) {
                showNotification('Please select an administration role.', 'error');
                return;
            }

            const name = document.getElementById('adminName').value;
            const mobile = document.getElementById('adminMobile').value;
            const password = document.getElementById('adminSignupPass');
            const confirmPass = document.getElementById('adminConfirmPass');
            const photoFile = document.getElementById('adminPassportPhoto');
            const adminEmail = document.getElementById('adminEmail').value;

            if (!name || !mobile || !password.value || !photoFile.files[0] || !adminEmail) {
                showNotification('Please complete all mandatory common fields including your Email.', 'error');
                return;
            }

            if (password.value !== confirmPass.value) {
                showError(confirmPass, 'adminConfirmPassError', 'Passwords must match');
                showNotification('Passwords do not match.', 'error');
                return;
            } else {
                clearError(confirmPass, 'adminConfirmPassError');
            }

            const submitBtn = adminSignupForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Processing...';
            submitBtn.disabled = true;

            try {
                // Block check
                if (await isBlocked(adminEmail, mobile)) {
                    throw new Error('Administrative Restriction: This identity is blocked.');
                }

                const adminId = Math.floor(100000 + Math.random() * 900000).toString();
                let adminData = {
                    id: adminId,
                    roleContext: role,
                    name: name,
                    email: adminEmail,
                    mobile: mobile,
                    password: password.value,
                    timestamp: Date.now()
                };

                if (role === 'Accountant') {
                    const idType = document.getElementById('adminIdType').value;
                    const idNum = document.getElementById('adminIdNum').value;
                    if (!idType || !idNum) {
                        throw new Error('Accountants must provide full identity proof.');
                    }
                    adminData.idType = idType;
                    adminData.idNum = idNum;
                    adminData.whatsapp = document.getElementById('adminWhatsapp').value;
                } else if (role === 'Manager') {
                    adminData.whatsapp = document.getElementById('adminWhatsapp').value;
                } else if (role === 'Assistant') {
                    adminData.phone = document.getElementById('adminPhone').value;
                } else if (role === 'Admin') {
                    adminData.phone = document.getElementById('adminPhone').value;
                    adminData.whatsapp = document.getElementById('adminWhatsapp').value;
                }

                showNotification('Processing identity photo for secure storage...', 'success');
                const rawPhotoData = await readAsDataURL(photoFile);
                const compressedPhoto = await compressImage(rawPhotoData, 600, 600, 0.6); // 600x600px, 60% quality is plenty for ID
                adminData.photo = compressedPhoto;

                let userCredential;
                try {
                    userCredential = await createUserWithEmailAndPassword(auth, adminData.email, password.value);
                } catch (authErr) {
                    if (authErr.code === 'auth/email-already-in-use') {
                        // Attempt to recover if the Firestore record is missing
                        try {
                            userCredential = await signInWithEmailAndPassword(auth, adminData.email, password.value);
                            const existingDoc = await getDoc(doc(db, "admins", adminId));
                            if (existingDoc.exists()) {
                                throw new Error('This personnel email is already fully registered. Please proceed to login.');
                            }
                        } catch (recoveryErr) {
                            if (recoveryErr.message.includes('fully registered')) throw recoveryErr;
                            throw new Error('This email is already registered but the record is incomplete. Please ensure you are using the correct password or contact technical support.');
                        }
                    } else {
                        throw authErr;
                    }
                }

                await withTimeout(setDoc(doc(db, "admins", adminId), adminData));

                // Populate Modal with the COMPRESSED preview to ensure consistency
                const modal = document.getElementById('adminIdModalOverlay');
                document.getElementById('adminIdPhotoPreview').src = compressedPhoto;
                document.getElementById('adminIdNamePreview').textContent = adminData.name;
                document.getElementById('adminIdRolePreview').textContent = adminData.roleContext.toUpperCase();
                document.getElementById('adminIdNumPreview').textContent = `ID: ${adminId}`;

                showNotification('Personnel Registration Successful! Generating Access ID Card...', 'success');
                setTimeout(() => {
                    modal.style.display = 'flex';
                }, 500);
            } catch (err) {
                console.error("ADMIN SIGNUP REJECTION:", err);
                const finalMsg = err.message || (typeof err === 'string' ? err : 'Operation failed');
                showNotification(`Registration Error: ${finalMsg}`, 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // Admin Login Handler
    if (adminForm) {
        adminForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const roleId = document.getElementById('roleId').value.trim();
            const pass = document.getElementById('adminPassword').value.trim();
            
            if (!roleId || !pass) {
                showNotification('Please enter BOTH Personnel ID and Password.', 'yellow');
                return;
            }

            const submitBtn = adminForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Logging in...';
            submitBtn.disabled = true;

            try {
                const snapshot = await withTimeout(getDoc(doc(db, "admins", roleId)));
                if (snapshot.exists()) {
                    const parsedAdmin = snapshot.data();

                    // Block check
                    if (await isBlocked(parsedAdmin.email, parsedAdmin.mobile || parsedAdmin.phone)) {
                        throw new Error('Administrative Restriction: This account is disabled.');
                    }
                    
                    // Auth via stored email
                    const userCredential = await signInWithEmailAndPassword(auth, parsedAdmin.email, pass);
                    
                    showNotification('Official Authenticated! Opening Dashboard...', 'success');
                    
                    // Session Persistence
                    localStorage.setItem('uges_auth_token', userCredential.user.accessToken);
                    localStorage.setItem('uges_admin_id', roleId);
                    localStorage.setItem('uges_role', parsedAdmin.roleContext);

                    setTimeout(() => {
                        // Activity Tracking
                        updateDoc(doc(db, "admins", roleId), { lastActive: Date.now() }).catch(() => {});
                        
                        if (parsedAdmin.roleContext === 'Accountant') {
                            window.location.href = 'accountant-dashboard.html';
                        } else if (parsedAdmin.roleContext === 'Manager') {
                            showNotification(`Manager Access Granted. Opening Analytics Terminal...`, 'success');
                            window.location.href = 'manager-dashboard.html';
                        } else {
                            showNotification(`Welcome, ${parsedAdmin.roleContext}! Redirecting to Command Center...`, 'success');
                            window.location.href = 'admin-dashboard.html';
                        }
                    }, 1500);
                } else {
                    showNotification('Personnel ID (' + roleId + ') not found in system.', 'error');
                }
            } catch (error) {
                console.error("Admin Login Error:", error);
                let userMsg = "Login failed.";
                if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') userMsg = "Incorrect password.";
                showNotification(userMsg + " (" + error.message + ")", 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // Admin Forgot Password Handler
    const adminForgotForm = document.getElementById('adminForgotForm');
    if (adminForgotForm) {
        let genAdminOtp = null;
        let adminAuthData = null;

        const sendBtn = document.getElementById('adminSendOtpBtn');
        const verifyBtn = document.getElementById('adminVerifyOtpBtn');

        if (sendBtn) {
            sendBtn.addEventListener('click', async (e) => {
                e.preventDefault();
                const role = document.getElementById('adminForgotRole').value;
                const regId = document.getElementById('adminForgotId').value;

                if (!role || !regId) {
                    showNotification('Please enter the registration ID.', 'error');
                    return;
                }

                sendBtn.textContent = 'Searching...';
                sendBtn.disabled = true;

                try {
                    const snapshot = await withTimeout(getDoc(doc(db, "admins", regId)));
                    if (!snapshot.exists()) {
                        showNotification('Personnel ID not found in system.', 'error');
                        return;
                    }

                    const parsedData = snapshot.data();
                    if (parsedData.roleContext !== role) {
                        showNotification(`ID exists but does not match role: ${role}`, 'error');
                        return;
                    }

                    adminAuthData = regId;

                    await sendPasswordResetEmail(auth, parsedData.email);
                    showNotification('Password reset link has been sent to your registered email address!', 'success');
                    setTimeout(() => window.location.href = 'main-login.html', 3000);
                } catch (error) {
                console.error(error);
                    showNotification('Error checking user.', 'error');
                } finally {
                    sendBtn.textContent = 'Send OTP';
                    sendBtn.disabled = false;
                }
            });
        }

        if (verifyBtn) {
            verifyBtn.addEventListener('click', () => {
                const otpInput = document.getElementById('adminOtpInput').value;
                if (otpInput === genAdminOtp) {
                    showNotification('Personnel Identity Verified!', 'success');
                    sessionStorage.setItem('resetting_admin_key', adminAuthData);
                    setTimeout(() => window.location.href = 'admin-reset-password.html', 1500);
                } else {
                    showNotification('Invalid OTP.', 'error');
                }
            });
        }
    }

    // Admin Reset Password Handler
    const adminResetForm = document.getElementById('adminResetPasswordForm');
    if (adminResetForm) {
        const adminKeyToReset = sessionStorage.getItem('resetting_admin_key');
        if (!adminKeyToReset) {
            window.location.href = 'main-login.html';
        }

        adminResetForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const newPass = document.getElementById('adminNewPassword');
            const confirmPass = document.getElementById('adminConfirmNewPassword');

            if (!newPass.value || newPass.value !== confirmPass.value) {
                showNotification('Passwords missing or do not match.', 'error');
                showError(confirmPass, 'adminConfirmNewPasswordError', 'Mismatch');
                return;
            }

            const submitBtn = adminResetForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Updating...';
            submitBtn.disabled = true;

            try {
                const snapshot = await withTimeout(getDoc(doc(db, "admins", adminKeyToReset)));
                if (snapshot.exists()) {
                    const parsedUser = snapshot.data();
                    parsedUser.password = newPass.value;
                    await withTimeout(setDoc(doc(db, "admins", adminKeyToReset), parsedUser));
                    
                    showNotification('System Password updated successfully!', 'success');
                    sessionStorage.removeItem('resetting_admin_key');
                    setTimeout(() => window.location.href = 'main-login.html', 2000);
                }
            } catch (error) {
                console.error(error);
                showNotification('Error updating password.', 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // Supplier Signup Handler
    const supplierSignupForm = document.getElementById('supplierSignupForm');
    if (supplierSignupForm) {
        supplierSignupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const role = document.getElementById('supplierRole').value;
            if (!role) {
                showNotification('Please select your role (Supplier or Distributor).', 'error');
                return;
            }

            const password = document.getElementById('signupPassword');
            const confirmPass = document.getElementById('confirmPassword');
            
            if (!password.value || password.value !== confirmPass.value) {
                showError(confirmPass, 'confirmPasswordError', 'Passwords must match and cannot be empty');
                showNotification('Invalid Passwords', 'error');
                return;
            } else {
                clearError(confirmPass, 'confirmPasswordError');
            }

            const submitBtn = supplierSignupForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Processing...';
            submitBtn.disabled = true;

            const partnerId = "PART-" + Math.floor(100000 + Math.random() * 900000).toString();
            let partnerData = {
                id: partnerId,
                role: role,
                password: password.value,
                timestamp: Date.now()
            };

            let photoFile = null;

            try {
                // Block check
                const emailCheck = (role === 'supplier') ? document.getElementById('supEmail').value : 
                                   (role === 'distributor') ? document.getElementById('distEmail').value : 
                                   document.getElementById('partEmail').value;
                const phoneCheck = (role === 'supplier') ? document.getElementById('supPhone').value : 
                                   (role === 'distributor') ? document.getElementById('distPhone').value : 
                                   document.getElementById('partPhone').value;

                if (await isBlocked(emailCheck, phoneCheck)) {
                    throw new Error('Security Restriction: Credentials blocked by UGES.');
                }

                if (role === 'supplier') {
                    const orgName = document.getElementById('supOrgName').value;
                    const contactName = document.getElementById('supContactName').value;
                    const email = document.getElementById('supEmail').value;
                    const phone = document.getElementById('supPhone').value;
                    const taxId = document.getElementById('supTaxId').value;
                    photoFile = document.getElementById('supPhoto');

                    if (!orgName || !contactName || !email || !phone || !taxId || !photoFile.files[0]) {
                        throw new Error('Please fill all mandatory supplier fields including logo');
                    }

                    partnerData.name = orgName;
                    partnerData.contactPerson = contactName;
                    partnerData.email = email;
                    partnerData.phone = phone;
                    partnerData.category = document.getElementById('supCategory').value;
                    partnerData.address = document.getElementById('supAddress').value;
                    partnerData.country = document.getElementById('supCountry').value;
                    partnerData.taxId = taxId;
                    partnerData.website = document.getElementById('supWebsite').value;
                    
                    const locVal = document.getElementById('supLocation').value.trim();
                    if(!locVal) throw new Error('Location is mandatory');
                    partnerData.location = locVal.toLowerCase().split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '); 
                    
                } else if (role === 'distributor') {
                    const compName = document.getElementById('distName').value;
                    const contactName = document.getElementById('distContactName').value;
                    const email = document.getElementById('distEmail').value;
                    const phone = document.getElementById('distPhone').value;
                    const taxId = document.getElementById('distTaxId').value;
                    photoFile = document.getElementById('distPhoto');

                    if (!compName || !contactName || !email || !phone || !taxId || !photoFile.files[0]) {
                        throw new Error('Please fill all mandatory distributor fields including logo');
                    }

                    partnerData.name = compName;
                    partnerData.contactPerson = contactName;
                    partnerData.email = email;
                    partnerData.phone = phone;
                    partnerData.category = document.getElementById('distCategory').value;
                    partnerData.address = document.getElementById('distAddress').value;
                    partnerData.taxId = taxId;
                    partnerData.website = document.getElementById('distWebsite').value;
                    partnerData.revenue = document.getElementById('distRevenue').value;
                    partnerData.region = document.getElementById('distRegion').value;

                    const locVal = document.getElementById('distLocation').value.trim();
                    if(!locVal) throw new Error('Location is mandatory');
                    partnerData.location = locVal.toLowerCase().split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
                } else if (role === 'partner') {
                    const partOrgName = document.getElementById('partOrgName').value;
                    const partContactName = document.getElementById('partContactName').value;
                    const partEmail = document.getElementById('partEmail').value;
                    const partPhone = document.getElementById('partPhone').value;
                    const partTaxId = document.getElementById('partTaxId').value;
                    photoFile = document.getElementById('partPhoto');

                    if (!partOrgName || !partContactName || !partEmail || !partPhone || !partTaxId || !photoFile.files[0]) {
                        throw new Error('Please fill all mandatory Business Partner fields including logo');
                    }

                    partnerData.name = partOrgName;
                    partnerData.contactPerson = partContactName;
                    partnerData.email = partEmail;
                    partnerData.phone = partPhone;
                    partnerData.category = document.getElementById('partCategory').value;
                    partnerData.address = document.getElementById('partAddress').value;
                    partnerData.taxId = partTaxId;

                    const locVal = document.getElementById('partLocation').value.trim();
                    if(!locVal) throw new Error('Location is mandatory');
                    partnerData.location = locVal.toLowerCase().split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
                }

                showNotification('Registering Partner profile...', 'success');
                const photoDataUrl = await readAsDataURL(photoFile);
                partnerData.photo = photoDataUrl;

                await createUserWithEmailAndPassword(auth, partnerData.email, password.value);
                await withTimeout(setDoc(doc(db, "suppliers", partnerId), partnerData));

                // Populate Modal
                const modal = document.getElementById('supplierIdModalOverlay');
                document.getElementById('supplierIdPhotoPreview').src = photoDataUrl;
                document.getElementById('supplierIdNamePreview').textContent = partnerData.name;
                document.getElementById('supplierIdRolePreview').textContent = partnerData.role.toUpperCase();
                document.getElementById('supplierIdNumPreview').textContent = `ID: ${partnerId}`;

                showNotification('Partner Registration Successful! Generating Unique ID Card...', 'success');
                setTimeout(() => {
                    modal.style.display = 'flex';
                }, 500);

            } catch (err) {
                console.error(err);
                showNotification(err.message || 'Error occurred during registration', 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // Supplier Login Handler
    const supplierLoginForm = document.getElementById('supplierLoginForm');
    if (supplierLoginForm) {
        supplierLoginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const partnerId = document.getElementById('supplierId').value.trim();
            const pass = document.getElementById('supplierPassword').value.trim();
            
            if (!partnerId || !pass) {
                showNotification('Please enter BOTH Partner ID and Password.', 'yellow');
                return;
            }

            const submitBtn = supplierLoginForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Logging in...';
            submitBtn.disabled = true;

            try {
                const snapshot = await withTimeout(getDoc(doc(db, "suppliers", partnerId)));
                if (snapshot.exists()) {
                    const parsedPartner = snapshot.data();
                    
                    if (await isBlocked(parsedPartner.email, parsedPartner.phone)) {
                        throw new Error('Access Revoked: Contact administration.');
                    }

                    const userCredential = await signInWithEmailAndPassword(auth, parsedPartner.email, pass);
                    
                    showNotification('Partner Authenticated! Opening Dashboard...', 'success');
                    
                    localStorage.setItem('uges_auth_token', userCredential.user.accessToken);
                    localStorage.setItem('uges_partner_id', partnerId);
                    localStorage.setItem('uges_partner_role', parsedPartner.role);

                    setTimeout(() => {
                        if (parsedPartner.role === 'partner') {
                            window.location.href = 'business-partner-dashboard.html';
                        } else {
                            window.location.href = 'supplier-dashboard.html';
                        }
                    }, 1500);
                } else {
                    showNotification('Supplier ID not found.', 'error');
                }
            } catch (error) {
                console.error(error);
                showNotification('Login failed: ' + error.message, 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // Business Partner Login Handler
    const partnerLoginForm = document.getElementById('partnerLoginForm');
    if (partnerLoginForm) {
        partnerLoginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const partnerId = document.getElementById('partnerId').value.trim();
            const pass = document.getElementById('partnerPassword').value.trim();
            
            if (!partnerId || !pass) {
                showNotification('Please enter BOTH Partner ID and Password.', 'yellow');
                return;
            }

            const submitBtn = partnerLoginForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Logging in...';
            submitBtn.disabled = true;

            try {
                const snapshot = await withTimeout(getDoc(doc(db, "suppliers", partnerId)));
                if (snapshot.exists()) {
                    const parsedPartner = snapshot.data();

                    if (await isBlocked(parsedPartner.email, parsedPartner.phone)) {
                        throw new Error('Access Revoked: Contact administration.');
                    }

                    const userCredential = await signInWithEmailAndPassword(auth, parsedPartner.email, pass);
                    
                    showNotification('Partner Authenticated! Opening Dashboard...', 'success');
                    
                    localStorage.setItem('uges_auth_token', userCredential.user.accessToken);
                    localStorage.setItem('uges_partner_id', partnerId);
                    localStorage.setItem('uges_partner_role', parsedPartner.role);

                    setTimeout(() => {
                        if (parsedPartner.role === 'partner') {
                            window.location.href = 'business-partner-dashboard.html';
                        } else {
                            window.location.href = 'supplier-dashboard.html';
                        }
                    }, 1500);
                } else {
                    showNotification('Partner ID not found.', 'error');
                }
            } catch (error) {
                console.error(error);
                showNotification('Login failed: ' + error.message, 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // Supplier Forgot Password Handler
    const supplierForgotForm = document.getElementById('supplierForgotForm');
    if (supplierForgotForm) {
        supplierForgotForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('resetEmail');
            const email = emailInput.value.trim();

            if (!email) {
                showError(emailInput, 'resetEmailError', 'Email address is required');
                return;
            } else {
                clearError(emailInput, 'resetEmailError');
            }

            const submitBtn = document.getElementById('sendResetBtn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            try {
                await sendPasswordResetEmail(auth, email);
                showNotification('Password reset link has been sent to your email address!', 'success');
                setTimeout(() => window.location.href = 'main-login.html', 3000);
            } catch (error) {
                console.error(error);
                showNotification('Error sending reset link. ' + error.message, 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }
});
