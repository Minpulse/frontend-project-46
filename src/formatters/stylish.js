import _ from 'lodash';

const spacesCount = 4;
const leftShift = 2;

const getIndent = (depth) => ' '.repeat(depth * spacesCount - leftShift);
const getBracketIndent = (depth) => ' '.repeat((depth - 1) * spacesCount);

const stringify = (value, depth) => {
  if (!_.isPlainObject(value)) {
    return String(value);
  }

  const indent = ' '.repeat(depth * spacesCount);
  const bracketIndent = getBracketIndent(depth);
  const lines = Object.entries(value)
    .map(([key, val]) => `${indent}${key}: ${stringify(val, depth + 1)}`);

  return `{\n${lines.join('\n')}\n${bracketIndent}}`;
};

const formatStylish = (tree) => {
  const iter = (nodes, depth) => {
    const indent = getIndent(depth);
    const bracketIndent = getBracketIndent(depth);

    const lines = nodes.flatMap((node) => {
      switch (node.type) {
        case 'added':
          return `${indent}+ ${node.key}: ${stringify(node.value, depth + 1)}`;
        case 'deleted':
          return `${indent}- ${node.key}: ${stringify(node.value, depth + 1)}`;
        case 'unchanged':
          return `${indent}  ${node.key}: ${stringify(node.value, depth + 1)}`;
        case 'changed':
          return [
            `${indent}- ${node.key}: ${stringify(node.value1, depth + 1)}`,
            `${indent}+ ${node.key}: ${stringify(node.value2, depth + 1)}`,
          ];
        case 'nested':
          return `${indent}  ${node.key}: ${iter(node.children, depth + 1)}`;
        default:
          throw new Error(`Unknown node type: '${node.type}'!`);
      }
    });

    return `{\n${lines.join('\n')}\n${bracketIndent}}`;
  };

  return iter(tree, 1);
};

export default formatStylish;
