import _ from 'lodash';

const formatValue = (value) => {
  if (_.isObject(value) && value !== null) {
    return '[complex value]';
  }
  if (typeof value === 'string') {
    return `'${value}'`;
  }
  return String(value);
};

const buildPath = (ancestry, key) => (ancestry ? `${ancestry}.${key}` : key);

const formatPlain = (tree) => {
  const iter = (nodes, ancestry) => {
    const lines = nodes.flatMap((node) => {
      const currentPath = buildPath(ancestry, node.key);

      switch (node.type) {
        case 'added':
          return `Property '${currentPath}' was added with value: ${formatValue(node.value)}`;
        case 'deleted':
          return `Property '${currentPath}' was removed`;
        case 'changed':
          return `Property '${currentPath}' was updated. From ${formatValue(node.value1)} to ${formatValue(node.value2)}`;
        case 'nested':
          return iter(node.children, currentPath);
        case 'unchanged':
          return [];
        default:
          throw new Error(`Unknown node type: '${node.type}'!`);
      }
    });

    return lines.join('\n');
  };

  return iter(tree, '');
};

export default formatPlain;
