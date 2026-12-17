// Run after npm run build. Publish the dist tree without touching the source index.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, rmdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'

if (!existsSync('dist/sw.js') || !existsSync('dist/.nojekyll')) throw Error('Run npm run build first')
const temp = mkdtempSync(join(tmpdir(), 'noel-pages-'))
const dist = resolve('dist')
const branch = 'refs/heads/gh-pages'
function git(...args) {
  return execFileSync('git', args, {encoding:'utf8', env:{
    ...process.env, GIT_INDEX_FILE:join(temp, 'index')
  }}).trim()
}
try {
  const parent = git('ls-remote','origin',branch).split(/\s/)[0]
  if (parent) git('fetch','origin',branch)
  const dir = git('rev-parse','--absolute-git-dir')
  git('-C',dist,'--git-dir='+dir,'--work-tree='+dist,'add','-f','--','.')
  const tree = git('write-tree')
  const commit = git('commit-tree',tree,...(parent ? ['-p', parent] : []),'-m','Publish '+git('rev-parse','--short','HEAD'))
  git('push','origin',commit+':'+branch)
  console.log('Published gh-pages',commit)
} finally {
  if (existsSync(join(temp, 'index'))) rmSync(join(temp,'index'))
  // The directory was uniquely created for this invocation and contains no project files.
  rmdirSync(temp)
}
