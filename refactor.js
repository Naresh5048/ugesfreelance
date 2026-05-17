const fs = require('fs');

let code = fs.readFileSync('c:/UGES/js/script.js', 'utf8');

// 1. imports
code = code.replace(
    'import { getDatabase, ref, set, get, child } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-database.js";',
    'import { getFirestore, doc, setDoc, getDoc, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";'
);

// 2. config - remove databaseURL
code = code.replace(/,\s*databaseURL:\s*"[^"]+"/g, '');

// 3. getDatabase
code = code.replace(
    'const db = getDatabase(app);',
    'const db = getFirestore(app);'
);

// Update all occurrences of set(ref(...)) to setDoc(doc(...))
code = code.replace(/await withTimeout\(set\(ref\(db, `customers\/\$\{safeEmail\}`\), userData\)\);/g, 'await withTimeout(setDoc(doc(db, "customers", safeEmail), userData));');
code = code.replace(/await withTimeout\(set\(ref\(db, `customers\/\$\{emailToReset\}`\), parsedUser\)\);/g, 'await withTimeout(setDoc(doc(db, "customers", emailToReset), parsedUser));');
code = code.replace(/await withTimeout\(set\(ref\(db, `engineers\/\$\{engineerId\}`\), userData\)\);/g, 'await withTimeout(setDoc(doc(db, "engineers", engineerId), userData));');
code = code.replace(/await withTimeout\(set\(ref\(db, `engineers\/\$\{engKeyToReset\}`\), parsedUser\)\);/g, 'await withTimeout(setDoc(doc(db, "engineers", engKeyToReset), parsedUser));');
code = code.replace(/await withTimeout\(set\(ref\(db, `admins\/\$\{adminId\}`\), adminData\)\);/g, 'await withTimeout(setDoc(doc(db, "admins", adminId), adminData));');
code = code.replace(/await withTimeout\(set\(ref\(db, `admins\/\$\{adminKeyToReset\}`\), parsedUser\)\);/g, 'await withTimeout(setDoc(doc(db, "admins", adminKeyToReset), parsedUser));');

// Update all occurrences of get(child(ref(...))) to getDoc(doc(...))
code = code.replace(/await withTimeout\(get\(child\(ref\(db\), `customers\/\$\{safeEmail\}`\)\)\);/g, 'await withTimeout(getDoc(doc(db, "customers", safeEmail)));');
code = code.replace(/await withTimeout\(get\(child\(ref\(db\), `customers\/\$\{emailToReset\}`\)\)\);/g, 'await withTimeout(getDoc(doc(db, "customers", emailToReset)));');
code = code.replace(/await withTimeout\(get\(child\(ref\(db\), `engineers\/\$\{engId\}`\)\)\);/g, 'await withTimeout(getDoc(doc(db, "engineers", engId)));');
code = code.replace(/await withTimeout\(get\(child\(ref\(db\), `engineers\/\$\{engKeyToReset\}`\)\)\);/g, 'await withTimeout(getDoc(doc(db, "engineers", engKeyToReset)));');
code = code.replace(/await withTimeout\(get\(child\(ref\(db\), `admins\/\$\{roleId\}`\)\)\);/g, 'await withTimeout(getDoc(doc(db, "admins", roleId)));');
code = code.replace(/await withTimeout\(get\(child\(ref\(db\), `admins\/\$\{regId\}`\)\)\);/g, 'await withTimeout(getDoc(doc(db, "admins", regId)));');
code = code.replace(/await withTimeout\(get\(child\(ref\(db\), `admins\/\$\{adminKeyToReset\}`\)\)\);/g, 'await withTimeout(getDoc(doc(db, "admins", adminKeyToReset)));');

// Change snapshot.val() to snapshot.data() everywhere
code = code.replace(/\.val\(\)/g, '.data()');

// Replace forgot password listing customers
code = code.replace(
    /const snapshot = await withTimeout\(get\(child\(ref\(db\), 'customers'\)\)\);\s*let foundKey = null;\s*if \(snapshot\.exists\(\)\) \{\s*const customers = snapshot\.data\(\);\s*for \(const key in customers\) \{\s*if \(customers\[key\]\.phone === phoneVal\) \{\s*foundKey = key;\s*break;\s*\}\s*\}\s*\}/g,
    `const snapshot = await withTimeout(getDocs(collection(db, "customers")));
                let foundKey = null;
                snapshot.forEach((docSnap) => {
                    const data = docSnap.data();
                    if (data.phone === phoneVal) {
                        foundKey = docSnap.id;
                    }
                });`
);

// Replace forgot password listing engineers
code = code.replace(
    /const snapshot = await withTimeout\(get\(child\(ref\(db\), 'engineers'\)\)\);\s*let foundKey = null;\s*if \(snapshot\.exists\(\)\) \{\s*const engineers = snapshot\.data\(\);\s*for \(const key in engineers\) \{\s*if \(engineers\[key\]\.domain === domain && engineers\[key\]\[searchField\] === searchValue\) \{\s*foundKey = key;\s*break;\s*\}\s*\}\s*\}/g,
    `const snapshot = await withTimeout(getDocs(collection(db, "engineers")));
                    let foundKey = null;
                    snapshot.forEach((docSnap) => {
                        const data = docSnap.data();
                        if (data.domain === domain && data[searchField] === searchValue) {
                            foundKey = docSnap.id;
                        }
                    });`
);


fs.writeFileSync('c:/UGES/js/script.js', code);
console.log('TRANSFORMED');
