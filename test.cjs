const assert=require('node:assert/strict'),{repoName,clean,poster,mapStars,example}=require('./orbit.js')
const rows=clean(example)
assert.equal(rows.length,100)
assert.equal(clean([...example,...example,['bad','today']]).length,100)
assert.equal(repoName('https://github.com/vitejs/vite.git'),'vitejs/vite')
for(const invalid of ['a/..','a/.','a/b?x','a/b/c','<svg>/x','https://example.org/a'])assert.throws(()=>repoName(invalid))
const chart=poster('vitejs/vite',rows)
assert.equal(chart,poster('vitejs/vite',clean([...example].reverse())))
assert(!chart.includes('NaN'))
assert(!poster('a/b',rows.slice(0,1)).includes('NaN'))
assert.equal(mapStars([[rows[0][0],'2025-01-01T00:00:00Z']])[0].y,261)
assert.equal(mapStars([rows[0],[rows[1][0],rows[0][1]]])[1].burst,2)
console.log('Renderer checks passed')

// Regression checks for exported posters and the page wiring.
const fs=require('node:fs')
const path=require('node:path')
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8')
assert.equal(chart,read('preview.svg'),'Regenerate preview.svg after changing the sample renderer')
const page=read('index.html')
assert.ok(page.includes('<script src="orbit.js"></script>'))
const controller=page.match(/<script>([\s\S]+?)<\/script>/)[1]
new (require('node:vm').Script)(controller)
for(const [,id] of controller.matchAll(/\$\('([\w-]+)'\)/g)){
  const matching=[...page.matchAll(/\bid=(\w+)/g)].filter(m=>m[1]===id)
  assert.equal(matching.length,1,'Missing or duplicated control: '+id)
}
const widest=poster('W'.repeat(39)+'/'+'W'.repeat(100),rows)
for(const y of [203,287]){
  const label=widest.match(new RegExp('<text [^>]*y="'+y+'"[^>]*>'))[0]
  assert.match(label,/textLength="4[0-9]{2}" lengthAdjust="spacingAndGlyphs"/,'Long labels need a fixed width')
}
console.log('Page, preview and long-label checks passed')
