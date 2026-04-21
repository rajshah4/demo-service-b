const fs = require('fs');
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const source = fs.readFileSync('src/service.ts', 'utf8');
const version = pkg.dependencies['@rajshah4/demo-shared-lib'];
const expected = version === '1.1.0' ? 'ApiClient' : 'LegacyClient';
if (!source.includes(expected)) {
  throw new Error(`Expected ${expected} usage for dependency version ${version}`);
}
console.log('demo-service-b test passed');
