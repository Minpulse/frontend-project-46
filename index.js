import fs from 'node:fs';
import path from 'node:path';
import parse from './src/parsers.js';

const getFullPath = (filepath) => path.resolve(process.cwd(), filepath);
const extractFormat = (filepath) => path.extname(filepath).slice(1);

const getData = (filepath) => {
  const fullPath = getFullPath(filepath);
  const content = fs.readFileSync(fullPath, 'utf-8');
  const format = extractFormat(filepath);
  return parse(content, format);
};

const genDiff = (filepath1, filepath2, formatName = 'stylish') => {
  const data1 = getData(filepath1);
  const data2 = getData(filepath2);
  
  return JSON.stringify({ data1, data2 }, null, 2);
};

export default genDiff;
