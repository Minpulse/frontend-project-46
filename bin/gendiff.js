#!/usr/bin/env node

import { parseArgs } from "node:util";
import genDiff from "../index.js";

const options = {
    help: {
        type: "boolean",
        short: "h",
    },
    version: {
        type: "boolean",
        short: "V",
    },
      format: {
    type: 'string',
    short: 'f',
    default: 'stylish',
  },

};

const { values, positionals } = parseArgs({ options, allowPositionals: true });

if (values.help) {
    console.log(`Usage: gendiff [options] <filepath1> <filepath2>

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
  -f, --format <type>  output format (default: "stylish")
  -h, --help           display help for command`);
    process.exit(0);
}

if (values.version) {
    console.log("1.0.0");
    process.exit(0);
}

const [filepath1, filepath2] = positionals;
const diff = genDiff(filepath1, filepath2, values.format);

if (diff) {
    console.log(diff);
}
