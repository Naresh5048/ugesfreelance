const fs = require('fs');

const path = 'c:/UGES/js/script.js';
let content = fs.readFileSync(path, 'utf8');

if (!content.includes('withTimeout')) {
    const helperStart = content.indexOf('// Helper functions');
    const helperCode = `
    const withTimeout = (promise, ms=15000) => {
        return Promise.race([
            promise,
            new Promise((_, reject) => setTimeout(() => reject(new Error("Operation timed out. Please check your data or permissions.")), ms))
        ]);
    };
    `;
    content = content.slice(0, helperStart) + '// Helper functions' + helperCode + content.slice(helperStart + 19);
}

const regexes = [
    { from: /await set\((.*?)\);/g, to: 'await withTimeout(set($1));' },
    { from: /await get\((.*?)\);/g, to: 'await withTimeout(get($1));' },
    { from: /await getDownloadURL\((.*?)\);/g, to: 'await withTimeout(getDownloadURL($1));' },
    { from: /await uploadString\((.*?)\);/g, to: 'await withTimeout(uploadString($1));' }
];

regexes.forEach(r => {
    content = content.replace(r.from, r.to);
});

fs.writeFileSync(path, content);
console.log('done');
