const fs = require('node:fs');
const path = require('node:path');

const repoRoot = path.resolve(__dirname, '../..');
const output = path.resolve(__dirname, '../static/doc-images');

const localizations = [
    'Localization-for-Brazil',
    'Localization-for-Ireland',
    'Localization-for-Poland',
];

function copyImages(directory) {
    for (const entry of fs.readdirSync(directory, {
        withFileTypes: true
    })) {
        const source = path.join(directory, entry.name);

        if (entry.isDirectory()) {
            copyImages(source);
        } else if (/\.(png|jpg|jpeg|gif|webp|svg|bmp)$/i.test(entry.name)) {
            const relative = path.relative(repoRoot, source);
            const destination = path.join(output, relative);

            fs.mkdirSync(path.dirname(destination), {
                recursive: true
            });

            fs.copyFileSync(source, destination);
        }
    }
}

fs.rmSync(output, {recursive: true, force: true});

for (const localization of localizations) {
    copyImages(path.join(repoRoot, localization));
}

console.log('Documentation images prepared.');