import esbuild from 'esbuild';
import process from 'node:process';
import builtins from 'builtin-modules';

const production = process.argv.includes('production');

const context = await esbuild.context({
  entryPoints: ['src/main.ts'],
  bundle: true,
  platform: 'browser',
  target: 'es2022',
  format: 'cjs',
  outfile: 'main.js',
  sourcemap: production ? false : 'inline',
  minify: production,
  external: [
    'obsidian',
    'electron',
    ...builtins,
    ...builtins.map((name) => `node:${name}`)
  ],
  logLevel: 'info'
});

if (production) {
  await context.rebuild();
  await context.dispose();
} else {
  await context.watch();
}
