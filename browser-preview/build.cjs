// Assemble the standalone GPL source package without the desktop bootstrap.
const fs = require('node:fs')
const path = require('node:path')
const { execFileSync } = require('node:child_process')
const files = [
  'app/src/utils/toolTimelineFormatting.ts',
  'app/src/utils/pathUtils.ts',
  'app/src/components/ui/Button.tsx',
  'app/src/pages/conversations/utils/workerThreadRef.ts',
  'app/src/pages/conversations/components/AgentProcessSourcePanel.tsx',
  'app/src/pages/conversations/components/ToolTimelineBlock.tsx',
  'app/src/pages/conversations/components/AgentTimelineRail.tsx',
  'app/src/pages/conversations/components/ToolFailureLines.tsx',
  'app/src/pages/dev/AgentInsightsPreview.tsx',
]
const work = fs.mkdtempSync(path.resolve('.scratch-'))
const dist = path.resolve('dist')
const copy = (from, to) => fs.cpSync(path.resolve(from), path.join(work, to), { recursive: true })
try {
  for (const f of files) copy('../' + f, f)
  for (const pkg of ['react', 'react-dom', 'scheduler', 'tailwindcss'])
    copy('node_modules/' + pkg, 'vendor/' + pkg)
  for (const f of ['index.html', 'isolated.ts', 'main.tsx', 'style.css']) copy(f, f)
  copy('../LICENSE', 'LICENSE')
  copy('bundle.cjs', 'build.cjs')
  copy('source-README.md', 'README.md')
  fs.writeFileSync(
    path.join(work, 'package.json'),
    JSON.stringify({
      private: true,
      devDependencies: { esbuild: require('./package.json').devDependencies.esbuild },
      scripts: { build: 'node build.cjs' },
    }),
  )
  execFileSync(process.execPath, ['build.cjs', dist], { cwd: work, stdio: 'inherit' })
  fs.copyFileSync('headers.json', path.join(dist, 'vercel.json'))
} finally {
  fs.rmSync(work, { recursive: true, force: true })
}
