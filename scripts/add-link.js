// scripts/add-link.js
import fs from 'fs';
import path from 'path';

const filePath = path.resolve('src/data/verifyData.js');
const input = process.argv[2]; // Captura lo que escribas en la terminal

if (!input || !input.includes('.')) {
  console.error("❌ Uso: node scripts/add-link.js dominio.com/usuario");
  process.exit(1);
}

// Lógica de generación
const clean = input.replace(/^(https?:\/\/)?(www\.)?/, '').toLowerCase();
const [domain, slug] = clean.split('/');
const username = slug ? `@${slug.split('?')[0]}` : domain;
const escapedDomain = domain.replace(/\./g, '\\.');
const regexStr = `/^(https?:\\/\\/)?(www\\.)?${escapedDomain}${slug ? '\\/' + slug : ''}(\\/.*)?$/i`;

const newEntry = `  {
    username: "${username}",
    pattern: ${regexStr}
  },`;

// Leer el archivo actual
let content = fs.readFileSync(filePath, 'utf8');

// Insertar la nueva entrada dentro del array officialLinks
const marker = 'export const officialLinks = [';
const index = content.indexOf(marker) + marker.length;

const updatedContent = content.slice(0, index) + '\n' + newEntry + content.slice(index);

fs.writeFileSync(filePath, updatedContent);

console.log(`✅ ¡Añadido con éxito!`);
console.log(`🔗 ${username} (${domain}) ahora es oficial.`);