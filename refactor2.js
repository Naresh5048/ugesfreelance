const fs = require('fs');
let code = fs.readFileSync('c:/UGES/js/script.js', 'utf8');

// 1. imports
code = code.replace(
    'import { getFirestore, doc, setDoc, getDoc, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";',
    'import { getFirestore, doc, setDoc, getDoc, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";\nimport { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";'
);

code = code.replace(
    'const db = getFirestore(app);',
    'const db = getFirestore(app);\nconst auth = getAuth(app);'
);

// 2. Customer Signup Handler
// Before: await withTimeout(setDoc(doc(db, "customers", safeEmail), userData));
// After: await createUserWithEmailAndPassword(auth, email.value, password.value); await withTimeout(setDoc...)
code = code.replace(
    /await withTimeout\(setDoc\(doc\(db, "customers", safeEmail\), userData\)\);/g,
    'await createUserWithEmailAndPassword(auth, email.value, password.value);\n                    await withTimeout(setDoc(doc(db, "customers", safeEmail), userData));'
);

// 3. Customer Login Handler
// Before:
// if (parsedUser.password === password.value) {
//     showNotification('Welcome back! Logging in...', 'success');
// After:
// await signInWithEmailAndPassword(auth, email.value, password.value);
// showNotification('Welcome back! Logging in...', 'success');
code = code.replace(
    /if \(parsedUser\.password === password\.value\) \{\s*showNotification\('Welcome back! Logging in\.\.\.', 'success'\);\s*setTimeout\(\(\) => alert\('Successfully Logged in! Moving to Landing Page\.\.\.'\), 1000\);\s*\} else \{\s*showNotification\('Invalid email or password', 'error'\);\s*showError\(password, 'customerPasswordError', 'Incorrect credentials'\);\s*\}/g,
    `await signInWithEmailAndPassword(auth, email.value, password.value);
                            showNotification('Welcome back! Logging in...', 'success');
                            setTimeout(() => alert('Successfully Logged in! Moving to Landing Page...'), 1000);`
);

// Wait, what if signInWithEmailAndPassword throws?
// It will be caught by the existing catch block:
// catch (error) { showNotification('Login error. ' + error.message, 'error'); console.error(error); }
// BUT, parsedUser.password is no longer checked. That's fine! 
// Let's actually adjust it:

// 4. Customer Forgot Password Handler (OTP Flow -> Email Flow)
code = code.replace(
    /generatedOtp = Math\.floor\(100000 \+ Math\.random\(\) \* 900000\)\.toString\(\);\s*showNotification\(`Generating OTP for \$\{phoneVal\}\.\.\.`, 'success'\);\s*setTimeout\(\(\) => \{.+?toast\.innerHTML = `.+?\$\{generatedOtp\}.+?`;\s*area\.appendChild\(toast\);\s*showNotification\('OTP sent to your mobile\.', 'success'\);\s*\}, 1000\);/gs,
    `const emailStr = foundKey.replace(/_/g, '.'); // Convert safeEmail back to email
                await sendPasswordResetEmail(auth, emailStr);
                showNotification('Password reset link has been sent to your registered email address!', 'success');
                setTimeout(() => window.location.href = 'main-login.html', 3000);`
);

// We need to disable the verify OTP button or just ignore it. The user will be redirected so it's fine.

// 5. Engineer Signup Handler
// Before: await withTimeout(setDoc(doc(db, "engineers", engineerId), userData));
code = code.replace(
    /await withTimeout\(setDoc\(doc\(db, "engineers", engineerId\), userData\)\);/g,
    'await createUserWithEmailAndPassword(auth, userData.email, password.value);\n                await withTimeout(setDoc(doc(db, "engineers", engineerId), userData));'
);

// 6. Engineer Login Handler
// const parsedUser = snapshot.data();
// if (parsedUser.password === pass) { ...
code = code.replace(
    /if \(parsedUser\.password === pass\) \{\s*showNotification\('Engineer Authenticated! Moving to Dashboard\.\.\.', 'success'\);\s*setTimeout\(\(\) => alert\('Successfully Logged in!'\), 1000\);\s*\} else \{\s*showNotification\('Invalid password\.', 'error'\);\s*\}/g,
    `await signInWithEmailAndPassword(auth, parsedUser.email, pass);
                        showNotification('Engineer Authenticated! Moving to Dashboard...', 'success');
                        setTimeout(() => alert('Successfully Logged in!'), 1000);`
);

// 7. Engineer Forgot Password Handler
code = code.replace(
    /genEngOtp = Math\.floor\(100000 \+ Math\.random\(\) \* 900000\)\.toString\(\);\s*showNotification\(`Generating OTP for verification\.\.\.`, 'success'\);\s*setTimeout\(\(\) => \{.+?toast\.innerHTML = `.+?\$\{genEngOtp\}.+?`;\s*area\.appendChild\(toast\);\s*\}, 1000\);/gs,
    `let userEmailToReset = null;
                    snapshot.forEach((docSnap) => {
                        const data = docSnap.data();
                        if (data.domain === domain && data[searchField] === searchValue) {
                            userEmailToReset = data.email;
                        }
                    });
                    await sendPasswordResetEmail(auth, userEmailToReset);
                    showNotification('Password reset link has been sent to your registered email address!', 'success');
                    setTimeout(() => window.location.href = 'main-login.html', 3000);`
);


// 8. Admin Signup Handler
// Before: await withTimeout(setDoc(doc(db, "admins", adminId), adminData));
code = code.replace(
    /await withTimeout\(setDoc\(doc\(db, "admins", adminId\), adminData\)\);/g,
    'await createUserWithEmailAndPassword(auth, adminData.email, password.value);\n                await withTimeout(setDoc(doc(db, "admins", adminId), adminData));'
);

// 9. Admin Login Handler
// const parsedAdmin = snapshot.data();
// if (parsedAdmin.password === pass) { ...
code = code.replace(
    /if \(parsedAdmin\.password === pass\) \{\s*showNotification\('Official Authenticated! Moving to Administration Dashboard\.\.\.', 'success'\);\s*setTimeout\(\(\) => alert\('Successfully Logged in as Admin!'\), 1000\);\s*\} else \{\s*showNotification\('Invalid access password\.', 'error'\);\s*\}/g,
    `await signInWithEmailAndPassword(auth, parsedAdmin.email, pass);
                        showNotification('Official Authenticated! Moving to Administration Dashboard...', 'success');
                        setTimeout(() => alert('Successfully Logged in as Admin!'), 1000);`
);

// 10. Admin Forgot Password Handler
code = code.replace(
    /genAdminOtp = Math\.floor\(100000 \+ Math\.random\(\) \* 900000\)\.toString\(\);\s*showNotification\('Generating verification OTP\.\.\.', 'success'\);\s*setTimeout\(\(\) => \{.+?toast\.innerHTML = `.+?\$\{genAdminOtp\}.+?`;\s*area\.appendChild\(toast\);\s*\}, 1000\);/gs,
    `await sendPasswordResetEmail(auth, parsedData.email);
                    showNotification('Password reset link has been sent to your registered email address!', 'success');
                    setTimeout(() => window.location.href = 'main-login.html', 3000);`
);


fs.writeFileSync('c:/UGES/js/script.js', code);
console.log('TRANSFORMED');
