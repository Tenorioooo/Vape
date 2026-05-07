const { execSync } = require('child_process');
try {
  execSync('bun run build', { stdio: 'pipe' });
} catch (e) {
  require('fs').writeFileSync('build_error.log', e.stdout.toString() + '\n' + e.stderr.toString());
}
