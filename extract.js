const fs = require('fs');
const zlib = require('zlib');
const path = require('path');

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = ((c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1));
  }
  crcTable[n] = c;
}
function crc32(buf) {
  let crc = -1;
  for (let i = 0; i < buf.length; i++) {
    crc = (crc >>> 8) ^ crcTable[(crc ^ buf[i]) & 0xFF];
  }
  return (crc ^ (-1)) >>> 0;
}

function createPng(width, height, rgbBuffer) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8;
  ihdrData[9] = 2; // RGB
  ihdrData[10] = 0;
  ihdrData[11] = 0;
  ihdrData[12] = 0;

  const ihdrChunk = Buffer.concat([Buffer.from('IHDR'), ihdrData]);
  const ihdrCrc = Buffer.alloc(4);
  ihdrCrc.writeUInt32BE(crc32(ihdrChunk), 0);
  const ihdrLen = Buffer.alloc(4);
  ihdrLen.writeUInt32BE(13, 0);

  const scanlines = Buffer.alloc(height * (1 + width * 3));
  let srcOffset = 0;
  let dstOffset = 0;
  for (let y = 0; y < height; y++) {
    scanlines[dstOffset++] = 0;
    rgbBuffer.copy(scanlines, dstOffset, srcOffset, srcOffset + width * 3);
    srcOffset += width * 3;
    dstOffset += width * 3;
  }

  const compressed = zlib.deflateSync(scanlines);
  const idatChunk = Buffer.concat([Buffer.from('IDAT'), compressed]);
  const idatCrc = Buffer.alloc(4);
  idatCrc.writeUInt32BE(crc32(idatChunk), 0);
  const idatLen = Buffer.alloc(4);
  idatLen.writeUInt32BE(compressed.length, 0);

  const iendLen = Buffer.alloc(4);
  iendLen.writeUInt32BE(0, 0);
  const iendChunk = Buffer.from('IEND');
  const iendCrc = Buffer.alloc(4);
  iendCrc.writeUInt32BE(crc32(iendChunk), 0);

  return Buffer.concat([
    signature,
    ihdrLen, ihdrChunk, ihdrCrc,
    idatLen, idatChunk, idatCrc,
    iendLen, iendChunk, iendCrc
  ]);
}

function decodeAscii85(str) {
  let cleaned = str.replace(/\s+/g, '');
  if (cleaned.endsWith('~>')) cleaned = cleaned.slice(0, -2);
  const out = [];
  let i = 0;
  while (i < cleaned.length) {
    if (cleaned[i] === 'z') {
      out.push(0, 0, 0, 0);
      i++;
      continue;
    }
    let count = 0;
    let val = 0;
    while (count < 5 && i < cleaned.length) {
      const code = cleaned.charCodeAt(i++);
      val = val * 85 + (code - 33);
      count++;
    }
    if (count < 5) {
      const padding = 5 - count;
      for (let p = 0; p < padding; p++) {
        val = val * 85 + 84;
      }
      for (let b = 0; b < count - 1; b++) {
        out.push((val >>> (24 - b * 8)) & 0xFF);
      }
    } else {
      out.push((val >>> 24) & 0xFF, (val >>> 16) & 0xFF, (val >>> 8) & 0xFF, val & 0xFF);
    }
  }
  return Buffer.from(out);
}

const rawPdf = fs.readFileSync('d:/moldify/BHAGYA_INDUSTRISE_Catalogue_Corrected.pdf');

const products = [
  { id: '01', objId: 19, name: 'Window Storage Container – Pink (Round Shape)' },
  { id: '02', objId: 20, name: 'Hungry Lunch Box – Assorted Colours (Square Containers)' },
  { id: '03', objId: 24, name: 'Window Storage Container – Mint Green (Square Shape)' },
  { id: '04', objId: 23, name: 'Ribbed Dry Fruit & Storage Jars – Set of 6' },
  { id: '05', objId: 27, name: 'Transparent Round Storage Jars – Set of 2' },
  { id: '06', objId: 46, name: 'Hungry Lunch Box – Assorted Colours' },
  { id: '07', objId: 31, name: 'Double-Layer Lunch Box with Cutlery' },
  { id: '08', objId: 30, name: 'Kitchen Utensil Holder / Stand – Assorted Colours' },
  { id: '09', objId: 34, name: 'Multi-Compartment Masala / Spice Box' },
  { id: '10', objId: 35, name: 'Rope Challenge Board Game' },
  { id: '11', objId: 38, name: 'Deer-Shaped Wall Hook / Hanger' },
  { id: '12', objId: 39, name: 'Textured Drinking Glasses – Set' },
  { id: '13', objId: 42, name: 'Multi-Compartment Plastic Organizer Tray' },
  { id: '14', objId: 43, name: 'Liquid Soap / Lotion Dispenser' }
];

const outDir = 'd:/moldify/extracted_images';
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

for (const p of products) {
  const marker = Buffer.from(p.objId + ' 0 obj');
  const start = rawPdf.indexOf(marker);
  if (start === -1) {
    console.error('Could not find obj', p.objId);
    continue;
  }
  
  let streamHeader = Buffer.from('stream\r\n');
  let streamStart = rawPdf.indexOf(streamHeader, start);
  let headerLen = 8;
  if (streamStart === -1 || streamStart > start + 500) {
    streamHeader = Buffer.from('stream\n');
    streamStart = rawPdf.indexOf(streamHeader, start);
    headerLen = 7;
  }
  const dataStart = streamStart + headerLen;
  const endStream = rawPdf.indexOf(Buffer.from('endstream'), dataStart);
  
  const dictStr = rawPdf.slice(start, streamStart).toString('latin1');
  const w = parseInt(dictStr.match(/\/Width (\d+)/)[1], 10);
  const h = parseInt(dictStr.match(/\/Height (\d+)/)[1], 10);
  const filterMatch = dictStr.match(/\/Filter\s*(\/[A-Za-z0-9]+|\[[^\]]+\])/);
  const filter = filterMatch ? filterMatch[1] : '';

  console.log(`Processing Product ${p.id} (Obj ${p.objId}): ${w}x${h}, filter: ${filter}`);

  if (filter.includes('DCTDecode')) {
    const imgData = rawPdf.slice(dataStart, endStream);
    const outPath = path.join(outDir, `product_${p.id}.jpg`);
    fs.writeFileSync(outPath, imgData);
    console.log(`  -> Saved ${outPath} (${imgData.length} bytes)`);
  } else if (filter.includes('ASCII85Decode')) {
    const streamStr = rawPdf.slice(dataStart, endStream).toString('latin1');
    const a85 = decodeAscii85(streamStr);
    const inflated = zlib.inflateSync(a85);
    const png = createPng(w, h, inflated);
    const outPath = path.join(outDir, `product_${p.id}.png`);
    fs.writeFileSync(outPath, png);
    console.log(`  -> Saved ${outPath} (${png.length} bytes)`);
  } else if (filter.includes('FlateDecode')) {
    const rawData = rawPdf.slice(dataStart, endStream);
    const inflated = zlib.inflateSync(rawData);
    const png = createPng(w, h, inflated);
    const outPath = path.join(outDir, `product_${p.id}.png`);
    fs.writeFileSync(outPath, png);
    console.log(`  -> Saved ${outPath} (${png.length} bytes)`);
  }
}

console.log('Finished extracting all products!');
