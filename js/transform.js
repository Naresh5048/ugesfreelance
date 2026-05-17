import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-analytics.js";
import { getFirestore, doc, setDoc, getDoc, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBz_Sw2rxsJHE82wwyMinmsLxaLsf8_eik",
    authDomain: "uges-bc814.firebaseapp.com",
    projectId: "uges-bc814",
    storageBucket: "uges-bc814.firebasestorage.app",
    messagingSenderId: "257287676579",
    appId: "1:257287676579:web:99647b04bcaacd49a81516",
    measurementId: "G-FDJH86S7QX"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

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
        toast.className = `toast toast-${type === 'success' ? 'green' : 'yellow'}`;
        toast.textContent = message;
        area.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };

    // Function to read file as Data URL
    const readAsDataURL = (fileInput) => {
        return new Promise((resolve, reject) => {
            if (fileInput && fileInput.files && fileInput.files[0]) {
                const reader = new FileReader();
                reader.onload = (e) => resolve(e.target.result);
                reader.onerror = (e) => reject(e);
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
                    const safeEmail = email.value.replace(/\./g, '_');
                    const userData = {
                        name: name.value,
                        email: email.value,
                        phone: phone.value,
                        whatsapp: whatsapp.value,
                        password: password.value,
                        role: 'customer'
                    };
                    
                    await withTimeout(setDoc(doc(db, "customers", safeEmail), userData));
                    
                    showNotification('Account created successfully! Redirecting to login...', 'success');
                    setTimeout(() => window.location.href = 'main-login.html', 2000);
                } catch (error) {
                console.error(error);
                    showNotification('Error creating account. ' + error.message, 'error');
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
                    const safeEmail = email.value.replace(/\./g, '_');
                    const snapshot = await withTimeout(getDoc(doc(db, "customers", safeEmail)));
                    
                    if (snapshot.exists()) {
                        const parsedUser = snapshot.data();
                        if (parsedUser.password === password.value) {
                            showNotification('Welcome back! Logging in...', 'success');
                            setTimeout(() => alert('Successfully Logged in! Moving to Landing Page...'), 1000);
                        } else {
                            showNotification('Invalid email or password', 'error');
                            showError(password, 'customerPasswordError', 'Incorrect credentials');
                        }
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
                generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
                
                showNotification(`Generating OTP for ${phoneVal}...`, 'success');
                
                setTimeout(() => {
                    document.getElementById('phoneSection').style.opacity = '0.5';
                    document.getElementById('otpSection').style.display = 'block';
                    
                    const area = document.getElementById('notificationArea');
                    const toast = document.createElement('div');
                    toast.className = 'toast toast-yellow';
                    toast.style.color = '#000';
                    toast.innerHTML = `
                        <div style="font-weight:600; margin-bottom: 5px;">SMS Received!</div>
                        <div style="font-size: 0.85rem;">Your UGES Verification Code is: <strong style="font-size: 1.1rem; color: var(--pink);">${generatedOtp}</strong></div>
                    `;
                    area.appendChild(toast);
                    showNotification('OTP sent to your mobile.', 'success');
                }, 1000);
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

    // Engineer Signup Handler
    const engSignupForm = document.getElementById('engineerSignupForm');
    if (engSignupForm) {
        engSignupForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const domain = document.getElementById('engineerDomain').value;
            if (!domain) {
                showNotification('Please select a domain category first', 'error');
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

            const submitBtn = engSignupForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Processing...';
            submitBtn.disabled = true;

            const engineerId = Math.floor(100000 + Math.random() * 900000).toString();
            let userData = {
                id: engineerId,
                role: 'engineer',
                domain: domain,
                password: password.value,
                timestamp: Date.now()
            };

            let photoFile = null;

            try {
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
                    userData.licenses = document.getElementById('comLicenses').value;
                    
                    const services = Array.from(document.querySelectorAll('input[name="comServices"]:checked')).map(cb => cb.value);
                    userData.services = services;
                    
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
                    userData.idProofType = document.getElementById('hospIdType').value;
                    userData.idProofNum = document.getElementById('hospIdNum').value;
                }

                showNotification('Registering Engineer profile...', 'success');
                const photoDataUrl = await readAsDataURL(photoFile);
                userData.photo = photoDataUrl;

                await withTimeout(setDoc(doc(db, "engineers", engineerId), userData));

                // Populate ID Card modal
                const modal = document.getElementById('idModalOverlay');
                document.getElementById('idPhotoPreview').src = photoDataUrl;
                document.getElementById('idNamePreview').textContent = userData.name;
                document.getElementById('idNumPreview').textContent = `ID: ${engineerId}`;
                
                const subtext = document.getElementById('idSubtextPreview');
                if (domain === 'residential') {
                    subtext.textContent = `Residential Specialist | Experience: ${userData.experience || 0} Yrs`;
                } else if (domain === 'commercial') {
                    subtext.textContent = `Commercial Services | License: ${userData.licenses || 'Verified'}`;
                } else if (domain === 'hospitality') {
                    subtext.textContent = `Hospitality Support | Ph: ${userData.phone}`;
                }

                showNotification('Registration Successful! Generating ID Card...', 'success');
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

    // Engineer Login Handler
    if (engineerForm) {
        engineerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const engId = document.getElementById('engineerId').value;
            const pass = document.getElementById('engineerPassword').value;
            
            const submitBtn = engineerForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Logging in...';
            submitBtn.disabled = true;

            try {
                const snapshot = await withTimeout(getDoc(doc(db, "engineers", engId)));
                if(snapshot.exists()) {
                    const parsedUser = snapshot.data();
                    if (parsedUser.password === pass) {
                        showNotification('Engineer Authenticated! Moving to Dashboard...', 'success');
                        setTimeout(() => alert('Successfully Logged in!'), 1000);
                    } else {
                        showNotification('Invalid password.', 'error');
                    }
                } else {
                    showNotification('Engineer ID not found. Please sign up.', 'error');
                }
            } catch (error) {
                console.error(error);
                showNotification('Error during login.', 'error');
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
                    const snapshot = await withTimeout(get(child(ref(db), 'engineers')));
                    let foundKey = null;
                    
                    if (snapshot.exists()) {
                        const engineers = snapshot.val();
                        for (const key in engineers) {
                            if (engineers[key].domain === domain && engineers[key][searchField] === searchValue) {
                                foundKey = key;
                                break;
                            }
                        }
                    }

                    if (!foundKey) {
                        showNotification('No engineer found with those details in this domain.', 'error');
                        return;
                    }

                    authIdData = foundKey;
                    genEngOtp = Math.floor(100000 + Math.random() * 900000).toString();
                    
                    showNotification(`Generating OTP for verification...`, 'success');
                    setTimeout(() => {
                        document.getElementById('engPhoneSection').style.opacity = '0.5';
                        document.getElementById('engOtpSection').style.display = 'block';
                        
                        const area = document.getElementById('notificationArea');
                        const toast = document.createElement('div');
                        toast.className = 'toast toast-yellow';
                        toast.style.color = '#000';
                        toast.innerHTML = `
                            <div style="font-weight:600; margin-bottom: 5px;">UGES SMS Received!</div>
                            <div style="font-size: 0.85rem;">Your Engineer Verification OTP is: <strong style="font-size: 1.1rem; color: var(--pink);">${genEngOtp}</strong></div>
                        `;
                        area.appendChild(toast);
                    }, 1000);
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
                    const snapshot = await withTimeout(get(child(ref(db), `engineers/${engKeyToReset}`)));
                    if (snapshot.exists()) {
                        const parsedUser = snapshot.data();
                        parsedUser.password = newPass.value;
                        await withTimeout(set(ref(db, `engineers/${engKeyToReset}`), parsedUser));
                        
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

    // Admin Signup Handler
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

            if (!name || !mobile || !password.value || !photoFile.files[0]) {
                showNotification('Please complete all mandatory common fields and upload photo.', 'error');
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

            const adminId = Math.floor(100000 + Math.random() * 900000).toString();
            let adminData = {
                id: adminId,
                roleContext: role,
                name: name,
                mobile: mobile,
                password: password.value,
                timestamp: Date.now()
            };

            try {
                if (role === 'Accountant') {
                    const idType = document.getElementById('adminIdType').value;
                    const idNum = document.getElementById('adminIdNum').value;
                    if (!idType || !idNum) {
                        throw new Error('Accountants must provide full identity proof.');
                    }
                    adminData.idType = idType;
                    adminData.idNum = idNum;
                    adminData.whatsapp = document.getElementById('adminWhatsapp').value;
                    adminData.email = document.getElementById('adminEmail').value;
                } else if (role === 'Manager') {
                    adminData.whatsapp = document.getElementById('adminWhatsapp').value;
                    adminData.email = document.getElementById('adminEmail').value;
                } else if (role === 'Assistant') {
                    adminData.phone = document.getElementById('adminPhone').value;
                    adminData.email = document.getElementById('adminEmail').value;
                } else if (role === 'Admin') {
                    adminData.phone = document.getElementById('adminPhone').value;
                    adminData.whatsapp = document.getElementById('adminWhatsapp').value;
                    adminData.email = document.getElementById('adminEmail').value;
                }

                showNotification('Registering Administration profile...', 'success');
                const photoDataUrl = await readAsDataURL(photoFile);
                adminData.photo = photoDataUrl;

                await withTimeout(set(ref(db, `admins/${adminId}`), adminData));

                // Populate Modal
                const modal = document.getElementById('adminIdModalOverlay');
                document.getElementById('adminIdPhotoPreview').src = photoDataUrl;
                document.getElementById('adminIdNamePreview').textContent = adminData.name;
                document.getElementById('adminIdRolePreview').textContent = adminData.roleContext.toUpperCase();
                document.getElementById('adminIdNumPreview').textContent = `ID: ${adminId}`;

                showNotification('Personnel Registration Successful! Generating Access ID Card...', 'success');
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

    // Admin Login Handler
    if (adminForm) {
        adminForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const roleId = document.getElementById('roleId').value;
            const pass = document.getElementById('adminPassword').value;
            
            const submitBtn = adminForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Logging in...';
            submitBtn.disabled = true;

            try {
                const snapshot = await withTimeout(get(child(ref(db), `admins/${roleId}`)));
                if (snapshot.exists()) {
                    const parsedAdmin = snapshot.val();
                    if (parsedAdmin.password === pass) {
                        showNotification('Official Authenticated! Moving to Administration Dashboard...', 'success');
                        setTimeout(() => alert('Successfully Logged in as Admin!'), 1000);
                    } else {
                        showNotification('Invalid access password.', 'error');
                    }
                } else {
                    showNotification('Personnel ID not found. Verify access.', 'error');
                }
            } catch (error) {
                console.error(error);
                showNotification('Error logging in.', 'error');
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
                    const snapshot = await withTimeout(get(child(ref(db), `admins/${regId}`)));
                    if (!snapshot.exists()) {
                        showNotification('Personnel ID not found in system.', 'error');
                        return;
                    }

                    const parsedData = snapshot.val();
                    if (parsedData.roleContext !== role) {
                        showNotification(`ID exists but does not match role: ${role}`, 'error');
                        return;
                    }

                    adminAuthData = regId;
                    genAdminOtp = Math.floor(100000 + Math.random() * 900000).toString();

                    showNotification('Generating verification OTP...', 'success');
                    setTimeout(() => {
                        document.getElementById('adminPhoneSection').style.opacity = '0.5';
                        document.getElementById('adminOtpSection').style.display = 'block';
                        
                        const area = document.getElementById('notificationArea');
                        const toast = document.createElement('div');
                        toast.className = 'toast toast-yellow';
                        toast.style.color = '#000';
                        toast.innerHTML = `
                            <div style="font-weight:600; margin-bottom: 5px;">UGES SMS Received!</div>
                            <div style="font-size: 0.85rem;">Administration OTP is: <strong style="font-size: 1.1rem; color: var(--pink);">${genAdminOtp}</strong></div>
                        `;
                        area.appendChild(toast);
                    }, 1000);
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
                const snapshot = await withTimeout(get(child(ref(db), `admins/${adminKeyToReset}`)));
                if (snapshot.exists()) {
                    const parsedUser = snapshot.data();
                    parsedUser.password = newPass.value;
                    await withTimeout(set(ref(db, `admins/${adminKeyToReset}`), parsedUser));
                    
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
});
