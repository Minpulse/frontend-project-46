import fs from 'node:fs';
import path from 'node:path';
import parse from './src/parsers.js';
import buildTree from './src/buildTree.js';
import format from './src/formatters/index.js';

const getFullPath = (filepath) => path.resolve(process.cwd(), filepath);
const extractFormat = (filepath) => path.extname(filepath).slice(1);

const getData = (filepath) => {
  const fullPath = getFullPath(filepath);
  const content = fs.readFileSync(fullPath, 'utf-8');
  const formatName = extractFormat(filepath);
  return parse(content, formatName);
};

const genDiff = (filepath1, filepath2, formatName = 'stylish') => {
  const data1 = getData(filepath1);
  const data2 = getData(filepath2);
  const tree = buildTree(data1, data2);
  return format(tree, formatName);
};

export default genDiff;
