import fs from "node:fs";
import path from "node:path";
import { test, expect } from "vitest";
import genDiff from "../index.js";

const getFixturePath = (filename) =>
    path.join(import.meta.dirname, "..", "__fixtures__", filename);
const readFile = (filename) =>
    fs.readFileSync(getFixturePath(filename), "utf-8").trim();

test("flat json diff", () => {
    const filepath1 = getFixturePath("file1.json");
    const filepath2 = getFixturePath("file2.json");
    const expected = readFile("expected_file.txt");

    expect(genDiff(filepath1, filepath2)).toEqual(expected);
});
