import { expect, test } from '@jest/globals';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import genDiff from '../index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const getFixturePath = (filename) => path.join(__dirname, '..', '__fixtures__', filename);
const readFile = (filename) => fs.readFileSync(getFixturePath(filename), 'utf-8')
  .replace(/\r\n/g, '\n')
  .trim();

test.each([
  ['file1.json', 'file2.json'],
  ['file1.yml', 'file2.yml'],
  ['file1.json', 'file2.yml'],
])('compare %s and %s in all formats', (file1, file2) => {
  const expectedStylish = readFile('expected_stylish.txt');
  const expectedPlain = readFile('expected_plain.txt');

  expect(genDiff(getFixturePath(file1), getFixturePath(file2))).toBe(expectedStylish);
  expect(genDiff(getFixturePath(file1), getFixturePath(file2), 'stylish')).toBe(expectedStylish);
  expect(genDiff(getFixturePath(file1), getFixturePath(file2), 'plain')).toBe(expectedPlain);

  const jsonResult = genDiff(getFixturePath(file1), getFixturePath(file2), 'json');
  expect(() => JSON.parse(jsonResult)).not.toThrow();
  expect(JSON.parse(jsonResult)).toEqual(expect.any(Array));
});
