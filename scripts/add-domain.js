// scripts/add-domain.js
import fs from 'fs';
import path from 'path';

const filePath = path.resolve('src/data/verifyData.js');
// Uso: npm run add-domain host icono useAt
const host = process.argv[2];
const icon = process.argv[3];
const useAt = process.argv[4] === 'true'; // Convierte el texto "true" en booleano

if (!host || !icon) {
  console.error("❌ Uso: npm run add-domain dominio.com logos:icono true/false");
  process.exit(1);
}

const newEntry = `  { host: "${host}", icon: "${icon}", useAt: ${useAt} },`;

// Leer el archivo
let content = fs.readFileSync(filePath, 'utf8');

// Insertar dentro del array domainRegistry
const marker = 'export const domainRegistry = [';
const index = content.indexOf(marker) + marker.length;

if (index < marker.length) {
    console.error("❌ No se encontró el array domainRegistry en el archivo.");
    process.exit(1);
}

const updatedContent = content.slice(0, index) + '\n' + newEntry + content.slice(index);

fs.writeFileSync(filePath, updatedContent);

console.log(`✅ Dominio registrado con éxito!`);
console.log(`🌐 Host: ${host} | 🎨 Icono: ${icon} | 👤 Usa @: ${useAt}`);