const fs = require('fs');
const path = require('path');

const dir = 'c:\\\\UGES';
const outputFilePath = path.join(dir, 'All_Pages_Code.txt');

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

let content = 'UGES Pages Source Code\n\n';

for (const file of files) {
    const filePath = path.join(dir, file);
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    
    // Generate heading
    let heading = file.replace('.html', '').replace(/-/g, ' ');
    // capitalize words
    heading = heading.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    
    if (file === 'index.html') {
        heading = 'Interface (index.html)';
    } else {
        heading = `${heading} (${file})`;
    }
    
    content += `========================================================================\n`;
    content += `PAGE: ${heading}\n`;
    content += `========================================================================\n\n`;
    content += fileContent + '\n\n';
}

fs.writeFileSync(outputFilePath, content);
console.log('Document generated at ' + outputFilePath);
