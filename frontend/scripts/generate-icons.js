const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const inputSvg = path.join(__dirname, '../public/icon-source.svg');
const outputDir = path.join(__dirname, '../public/icons');

// Create output directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Simple SVG icon generation (leaf + plate minimal design)
const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="20" fill="#2d5a3f"/>
  <circle cx="50" cy="45" r="22" fill="#f5e6ca" stroke="#e8d5b5" stroke-width="2"/>
  <path d="M50 30 L50 60 M38 42 L62 42" stroke="#c4a57b" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M28 25 Q35 18 42 25" stroke="#a8c9a3" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <path d="M72 25 Q65 18 58 25" stroke="#a8c9a3" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <circle cx="50" cy="75" r="4" fill="#f5e6ca"/>
</svg>`;

fs.writeFileSync(inputSvg, svgContent);

async function generateIcons() {
  console.log('🎨 Generating compressed icons...\n');
  
  for (const size of sizes) {
    try {
      await sharp(inputSvg)
        .resize(size, size)
        .png({ compressionLevel: 9, effort: 10 })
        .toFile(path.join(outputDir, `icon-${size}x${size}.png`));
      console.log(`✅ Generated ${size}x${size} icon`);
    } catch (error) {
      console.error(`❌ Failed to generate ${size}x${size} icon:`, error.message);
    }
  }
  
  // Generate favicon (32x32)
  try {
    await sharp(inputSvg)
      .resize(32, 32)
      .png({ compressionLevel: 9 })
      .toFile(path.join(outputDir, '../favicon.ico'));
    console.log('✅ Generated favicon.ico');
  } catch (error) {
    console.error('❌ Failed to generate favicon:', error.message);
  }
  
  // Generate apple touch icons
  const appleSizes = [152, 167, 180];
  for (const size of appleSizes) {
    try {
      await sharp(inputSvg)
        .resize(size, size)
        .png({ compressionLevel: 9, effort: 10 })
        .toFile(path.join(outputDir, `apple-icon-${size}x${size}.png`));
      console.log(`✅ Generated Apple touch icon ${size}x${size}`);
    } catch (error) {
      console.error(`❌ Failed to generate Apple icon ${size}x${size}:`, error.message);
    }
  }
  
  console.log('\n✨ All icons generated successfully!');
}

// Run the generation
generateIcons().catch(console.error);

// const sharp = require('sharp');
// const fs = require('fs');
// const path = require('path');

// const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
// const inputSvg = path.join(__dirname, '../public/icon-source.svg');
// const outputDir = path.join(__dirname, '../public/icons');

// if (!fs.existsSync(outputDir)) {
//   fs.mkdirSync(outputDir, { recursive: true });
// }

// // Simple SVG icon generation (leaf + plate minimal design)
// const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
//   <rect width="100" height="100" rx="20" fill="#2d5a3f"/>
//   <circle cx="50" cy="45" r="22" fill="#f5e6ca" stroke="#e8d5b5" stroke-width="2"/>
//   <path d="M50 30 L50 60 M38 42 L62 42" stroke="#c4a57b" stroke-width="2.5" stroke-linecap="round"/>
//   <path d="M28 25 Q35 18 42 25" stroke="#a8c9a3" stroke-width="2.5" fill="none" stroke-linecap="round"/>
//   <path d="M72 25 Q65 18 58 25" stroke="#a8c9a3" stroke-width="2.5" fill="none" stroke-linecap="round"/>
//   <circle cx="50" cy="75" r="4" fill="#f5e6ca"/>
// </svg>`;

// fs.writeFileSync(inputSvg, svgContent);

// async function generateIcons() {
//   for (const size of sizes) {
//     await sharp(inputSvg)
//       .resize(size, size)
//       .png({ compressionLevel: 9, effort: 10 })
//       .toFile(path.join(outputDir, `icon-${size}x${size}.png`);
//     console.log(`✅ Generated ${size}x${size} icon`);
//   }
  
//   // Generate favicon
//   await sharp(inputSvg)
//     .resize(32, 32)
//     .png()
//     .toFile(path.join(outputDir, '../favicon.ico'));
//   console.log('✅ Generated favicon');
// }

// generateIcons().catch(console.error);