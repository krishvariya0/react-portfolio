const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = path.join(__dirname, 'public/assets/images');
const sizes = {
  small: 300,
  medium: 768,
  large: 1280
};

async function optimizeImages() {
  try {
    const files = fs.readdirSync(inputDir);
    
    for (const file of files) {
      if (!/\.(jpg|jpeg|png)$/i.test(file)) continue;
      
      const inputPath = path.join(inputDir, file);
      const image = sharp(inputPath);
      
      // Generete WebP version
      await image.clone()
        .webp({ quality: 80 })
        .toFile(path.join(inputDir, file.replace(/\.(jpg|jpeg|png)$/i, '.webp')));
      
      // Generate different sizes
      for (const [size, width] of Object.entries(sizes)) {
        await image.clone()
          .resize(width, null, { withoutEnlargement: true })
          .jpeg({ quality: 80 })
          .toFile(path.join(inputDir, `${size}-${file}`));
      }
    }
    
    console.log('Image optimization complete!');
  } catch (error) {
    console.error('Error optimizing images:', error);
  }
}

optimizeImages();
