import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const assetsDir = path.join(__dirname, '../src/assets');

async function convertImages() {
  const files = fs.readdirSync(assetsDir);

  for (const file of files) {
    if (file.match(/\.(png|jpg|jpeg)$/i)) {
      const inputPath = path.join(assetsDir, file);
      const outputPath = path.join(assetsDir, file.replace(/\.(png|jpg|jpeg)$/i, '.webp'));

      console.log(`Converting ${file} to WebP...`);
      
      await sharp(inputPath)
        .webp({ quality: 75 })
        .toFile(outputPath);
        
      // Optional: Delete original if you want to force switch, 
      // but simpler to just keep until verified, though I will update code references.
      // fs.unlinkSync(inputPath); 
    }
  }
}

convertImages().catch(console.error);
