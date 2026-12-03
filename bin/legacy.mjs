#!/usr/bin/env node
const graph = process.argv[2] === 'graph';
const commands = graph
  ? ['recall project --manifest MANIFEST.json --out INVENTORY.json',
     'recall graph --inventory INVENTORY.json --out GRAPH.json']
  : ['recall run --source-manifest SOURCE.json --bundle-manifest BUNDLE.json --out DIRECTORY'];
console.error(graph
  ? 'The positional graph command has been retired. Build the inventory, then the graph.'
  : 'The detector-input command has been retired. Start a new run with the source and bundle manifests.');
console.error(commands.join('\n'));
console.error('See docs/migration-0.3.md for input formats.');
process.exitCode = 1;
