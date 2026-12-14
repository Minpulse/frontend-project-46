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


test('compare flat json and yaml files', () => {
  const expected = readFile('expected_flat.txt');

  expect(genDiff(getFixturePath('file1.json'), getFixturePath('file2.json'))).toBe(expected);
  expect(genDiff(getFixturePath('file1.yml'), getFixturePath('file2.yml'))).toBe(expected);
  expect(genDiff(getFixturePath('file1.json'), getFixturePath('file2.yml'))).toBe(expected);
});
