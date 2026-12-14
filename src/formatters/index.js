import formatStylish from './stylish.js';

const formatters = {
  stylish: formatStylish,
};

export default (tree, formatName = 'stylish') => {
  const format = formatters[formatName];
  if (!format) {
    throw new Error(`Unknown format: '${formatName}'!`);
  }
  return format(tree);
};
