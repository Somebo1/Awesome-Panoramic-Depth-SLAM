// Functional integration against the real public catalog; DOM emulation, not browser layout QA.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM,VirtualConsole}=require('../tools/test-runtime/node_modules/jsdom');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'site/app.js'),'utf8');
const html=fs.readFileSync(path.join(root,'site/index.html'),'utf8');
const catalog=JSON.parse(fs.readFileSync(path.join(root,'site/data/catalog.json'),'utf8'));
const depthRecords=catalog.records.filter(r=>r.collection==='depth');
const slamRecords=catalog.records.filter(r=>r.collection==='slam');
const panoramicDepth=depthRecords.filter(r=>r.cameras.includes('panoramic'));
const panoramicSlam=slamRecords.filter(r=>r.cameras.includes('panoramic'));
const passed=[];
function boot(query='',data=catalog,storage=null){
  const errors=[];const virtualConsole=new VirtualConsole();
  virtualConsole.on('jsdomError',e=>errors.push(e.message));
  const dom=new JSDOM(html,{url:'https://somebo1.github.io/Awesome-Panoramic-Depth-SLAM/'+query,
    runScripts:'outside-only',pretendToBeVisual:true,virtualConsole});
  const w=dom.window;
  w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};
  w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};
  w.HTMLElement.prototype.scrollIntoView=function(){};
  w.URL.createObjectURL=()=> 'blob:test-atlas';w.URL.revokeObjectURL=()=>{};
  w.HTMLAnchorElement.prototype.click=function(){};
  if(storage)w.localStorage.setItem('panoramic-depth-atlas:v1',storage);
  w.ATLAS_DATA=JSON.parse(JSON.stringify(data));
  w.addEventListener('error',e=>errors.push(e.message));
  for(const helper of ['i18n.js','figures.js']){
    const file=path.join(root,'site',helper);if(fs.existsSync(file))w.eval(fs.readFileSync(file,'utf8'));
  }
  w.eval(source);
  if(errors.length)throw new Error(errors.join('\n'));
  return {dom,w,doc:w.document,api:w.PanoramicAtlas,errors};
}
function check(name,fn){fn();passed.push(name);console.log('PASS '+name)}
let a=boot();
check('default panoramic depth catalog renders real entries',()=>{
  assert.equal(a.api.getState().collection,'depth');assert.equal(a.api.getState().category,'panoramic');
  assert.equal(a.api.getFilteredRecords().length,panoramicDepth.length);assert.equal(a.doc.querySelectorAll('.paper-card').length,panoramicDepth.length);
  assert.equal(a.doc.getElementById('depth-count').textContent,String(depthRecords.length));
  assert.equal(a.doc.getElementById('slam-count').textContent,String(slamRecords.length));
});
check('search from actual input updates URL, results and no-match state',()=>{
  const search=a.doc.getElementById('search');search.value='UniDAC';search.dispatchEvent(new a.w.Event('input',{bubbles:true}));
  assert.equal(a.api.getFilteredRecords().length,1);assert.equal(a.api.getFilteredRecords()[0].id,'unidac');
  assert.equal(new URL(a.w.location.href).searchParams.get('q'),'UniDAC');
  search.value='no-such-paper-987654';search.dispatchEvent(new a.w.Event('input',{bubbles:true}));
  assert.equal(a.api.getFilteredRecords().length,0);assert.equal(a.doc.getElementById('empty-state').hidden,false);
  a.doc.getElementById('empty-reset').click();assert.equal(a.api.getFilteredRecords().length,depthRecords.length);
});
check('short DA query searches method names and aliases rather than dataset boilerplate',()=>{
  a.api.setFilter('category','panoramic');a.api.setFilter('q','DA');
  const ids=Array.from(a.api.getFilteredRecords(),r=>r.id);
  assert(ids.includes('dap'));assert(ids.includes('da2_panorama'));assert(ids.includes('unidac'));
  assert(!ids.includes('mode'));assert(!ids.includes('mcpdepth'));assert(ids.length<panoramicDepth.length);
  a.api.setFilter('q','');a.api.setFilter('category','all');
});
check('ERP-input SLAM filter excludes Panoptic PanoSLAM and PAL systems',()=>{
  a.doc.getElementById('tab-slam').click();a.api.setFilter('category','panoramic');
  const ids=Array.from(a.api.getFilteredRecords(),r=>r.id);
  assert.equal(ids.length,panoramicSlam.length);assert(ids.includes('odgsslam2026'));assert(!ids.includes('panoslam2025'));
  assert(!ids.includes('p2uslam2026'));assert(!ids.includes('orbslam3_2021'));
});
check('reviewed panoramic additions preserve sensor, scale and loop distinctions',()=>{
  const byId=new Map(slamRecords.map(r=>[r.id,r]));
  for(const id of ['vo360_2022','vio360_2024','dvo360_2026','patchmatch_panorama2022','cubesplat2026','panoloop2026']){
    const r=byId.get(id);assert(r,id);assert(r.cameras.includes('panoramic'),id);
    assert(!r.cameras.includes('multi'),id+' virtual views are not physical cameras');
    assert.equal(r.pose,true,id);assert.equal(r.nativePanoramic,true,id+' ERP input');
  }
  for(const id of ['vo360_2022','dvo360_2026','patchmatch_panorama2022','panoloop2026'])assert.equal(byId.get(id).scale,'relative',id);
  assert.equal(byId.get('vio360_2024').scale,'metric');assert.equal(byId.get('vio360_2024').imu,true);
  assert.notEqual(byId.get('cubesplat2026').scale,'metric','shared optical center does not provide a stereo baseline');
  for(const id of ['vo360_2022','vio360_2024','dvo360_2026'])assert.equal(byId.get(id).loopClosure,false,id+' is odometry');
  assert.equal(byId.get('panoloop2026').loopClosure,true);
  assert.match(byId.get('panoloop2026').notes.join(' '),/offline/i);
  assert.notEqual(byId.get('vio360_2024').codeStatus,'released');
  assert.equal(byId.get('cubesplat2026').codeStatus,'released');
  a.api.openRecord('cubesplat2026');
  const loop=Array.from(a.doc.querySelectorAll('#detail-content dt')).find(d=>d.textContent.includes('回环'));
  assert.equal(loop.nextElementSibling.textContent,'待核实');a.doc.getElementById('detail-dialog').close();
});
check('weekly methods keep single-panorama geometry distinct from fiducial fisheye VIO',()=>{
  const byId=new Map(catalog.records.map(r=>[r.id,r]));
  const geometry=byId.get('geopano2026'),vio=byId.get('aprilvins2026');
  assert(geometry&&vio);assert.equal(geometry.collection,'depth');assert.equal(geometry.pose,false);
  assert.equal(geometry.scale,'relative');assert.equal(geometry.depthType,'points');
  assert(geometry.cameras.includes('panoramic'));assert(!geometry.cameras.includes('multi'));
  assert.equal(geometry.codeStatus,'unverified');
  assert.equal(vio.collection,'slam');assert(vio.cameras.includes('fisheye'));assert(!vio.cameras.includes('panoramic'));
  assert.equal(vio.nativePanoramic,false);assert.equal(vio.imu,true);assert.equal(vio.scale,'metric');
  assert.equal(vio.depthType,'none');assert.equal(vio.codeStatus,'partial');
  for(const id of ['ds_360dvo','ds_odgs_slam','ds_panocarla_static2026'])assert.equal(byId.get(id).collection,'datasets');
  assert.match(byId.get('ds_360dvo').localizedSummary.en,/pseudo ground truth/i);
  assert.equal(byId.get('ds_panocarla_static2026').reality,'synthetic');
});
check('combined year, code status and metric filters use explicit metadata',()=>{
  a.api.setFilter('collection','depth');a.api.setFilter('category','all');
  a.api.setFilter('year','2026');a.api.setFilter('scale','metric');a.api.setFilter('code','released');
  const items=a.api.getFilteredRecords();assert(items.length>0);
  assert(items.every(r=>String(r.year)==='2026'&&r.scale==='metric'&&r.codeStatus==='released'));
  a.api.setFilter('code','all');a.api.setFilter('year','all');a.api.setFilter('scale','all');
});
check('table view contains all filtered entries',()=>{
  a.doc.querySelector('[data-view="table"]').click();
  assert.equal(a.doc.querySelectorAll('.results-table tbody tr').length,depthRecords.length);
  a.doc.querySelector('[data-view="cards"]').click();
});
check('four-way comparison enforces limit and displays nested licenses',()=>{
  const boxes=Array.from(a.doc.querySelectorAll('[data-compare-id]'));
  assert(boxes.length>=5);
  boxes.slice(0,5).forEach(b=>{b.checked=true;b.dispatchEvent(new a.w.Event('change',{bubbles:true}))});
  assert.equal(a.api.getSelectedIds().length,4);assert.equal(boxes[4].checked,false);
  a.doc.getElementById('open-compare').click();assert.equal(a.doc.getElementById('compare-dialog').open,true);
  assert(!a.doc.getElementById('compare-content').textContent.includes('[object Object]'));
  a.doc.getElementById('compare-dialog').close();a.doc.getElementById('clear-compare').click();
  assert.equal(a.api.getSelectedIds().length,0);
});
check('details preserve false IMU/loop flags, units and source entries',()=>{
  a.api.openRecord('openvins2020');
  let fields=Array.from(a.doc.querySelectorAll('#detail-content dt'));
  let loop=fields.find(d=>d.textContent.includes('回环'));assert.equal(loop.nextElementSibling.textContent,'否');
  assert(a.doc.getElementById('detail-content').textContent.includes('源码入口与环境'));
  a.doc.getElementById('detail-dialog').close();
  a.api.openRecord('dap');const content=a.doc.getElementById('detail-content').textContent;
  assert(content.includes('100'));assert(content.includes('depth_convention')||content.includes('深度约定')||content.includes('深度定义'));
  assert(a.doc.querySelectorAll('#detail-content .evidence-list li').length>0);
  a.doc.getElementById('detail-dialog').close();
});
check('favorites persist locally and are filterable',()=>{
  const first=a.doc.querySelector('[data-favorite-id]');const id=first.dataset.favoriteId;first.click();
  a.doc.getElementById('favorites-filter').click();assert.equal(a.api.getFilteredRecords().length,1);
  assert.equal(a.api.getFilteredRecords()[0].id,id);
  const saved=a.w.localStorage.getItem('panoramic-depth-atlas:v1');
  const restored=boot('?collection=depth&category=all&favorites=1',catalog,saved);
  assert.equal(restored.api.getFilteredRecords().length,1);restored.dom.window.close();
  a.api.setFilter('favorites',false);
});
check('JSON, CSV and BibTeX export the current filtered dataset',()=>{
  a.api.setFilter('q','UniDAC');
  const json=JSON.parse(a.api.exportRecords('json'));assert.equal(json.records.length,1);
  assert(a.api.exportRecords('csv').includes('inputSummary'));
  const bib=a.api.exportRecords('bib');assert(bib.includes('@misc{unidac'));assert(bib.includes(' and '));
  a.api.setFilter('q','');
});
check('URL deep links, invalid filters and popstate are normalized',()=>{
  const b=boot('?collection=slam&category=fisheye&q=OpenVINS&view=table');
  assert.equal(b.api.getFilteredRecords().length,1);assert.equal(b.api.getState().view,'table');
  b.w.history.replaceState(null,'','?collection=depth&category=panoramic&q=DAP');
  b.w.dispatchEvent(new b.w.PopStateEvent('popstate'));assert.equal(b.api.getState().collection,'depth');
  const c=boot('?collection=INVALID&category=INVALID&scale=bogus');
  assert.equal(c.api.getState().collection,'depth');assert.equal(c.api.getState().scale,'all');
  b.dom.window.close();c.dom.window.close();
});
check('untrusted catalog strings and unsafe URLs do not become executable HTML',()=>{
  const hostile=JSON.parse(JSON.stringify(catalog));hostile.records[0].title='<img src=x onerror="window.pwned=true">';
  hostile.records[0].codeUrl='javascript:alert(1)';
  const b=boot('?collection=depth&category=all',hostile);
  assert.equal(b.doc.querySelectorAll('img[onerror]').length,0);assert.equal(b.w.pwned,undefined);
  b.api.openRecord(hostile.records[0].id);
  assert.equal(b.doc.querySelectorAll('a[href^="javascript:"]').length,0);b.dom.window.close();
});
check('mobile filters and keyboard search are operable',()=>{
  const button=a.doc.getElementById('mobile-filters');button.click();assert.equal(button.getAttribute('aria-expanded'),'true');
  button.click();assert.equal(button.getAttribute('aria-expanded'),'false');
  a.doc.body.focus();a.doc.dispatchEvent(new a.w.KeyboardEvent('keydown',{key:'/',bubbles:true}));
  assert.equal(a.doc.activeElement.id,'search');
});
check('all method cards use attributed, locally hosted paper figures',()=>{
  for(const r of catalog.records.filter(r=>r.collection!=='datasets')){
    assert.equal(r.figure.verified,true,r.id);assert(r.figure.caption.zh&&r.figure.caption.en);
    assert(r.figure.credit.zh&&r.figure.credit.en);
    if(r.figure.sourceType==='author-project-image'){
      assert.match(r.figure.sourceSha256,/^[a-f0-9]{64}$/);assert(r.figure.sourcePageUrl.startsWith('https://'));
      assert.equal(r.figure.page,undefined);assert.equal(r.figure.pdfSha256,undefined);
    }else assert(r.figure.page>=1);
    for(const key of ['image','thumbnail'])assert(fs.existsSync(path.join(root,'site',r.figure[key])),r.id+' '+key);
  }
  a.api.setFilter('collection','depth');a.api.setFilter('category','all');
  assert.equal(a.doc.querySelectorAll('.paper-card .paper-preview img').length,depthRecords.length);
  assert.equal(a.doc.querySelectorAll('.paper-card .card-art>svg').length,0);
  const trigger=a.doc.querySelector('[data-figure-id]');trigger.click();
  const dialog=a.doc.getElementById('paper-figure-dialog');assert.equal(dialog.open,true);
  assert(dialog.querySelector('img').getAttribute('src').startsWith('./assets/papers/'));
  assert(dialog.querySelector('a').getAttribute('href').includes('#page='));dialog.close();
});
check('author project figures have an honest source link without an invented PDF page',()=>{
  const b=boot('?collection=slam&category=all&lang=zh');
  b.doc.querySelector('[data-figure-id="vio360_2024"]').click();
  const dialog=b.doc.getElementById('paper-figure-dialog');assert(dialog.open);
  assert(dialog.textContent.includes('作者官方方法图'));assert(!dialog.textContent.includes('第 1 页'));
  const link=dialog.querySelector('a');assert(link.href.includes('shengyang93.github.io/publication/2023-360-vio/'));
  assert(!link.href.includes('#page='));dialog.close();
  const unsafe=JSON.parse(JSON.stringify(catalog));unsafe.records.find(r=>r.id==='vio360_2024').figure.sourcePageUrl='javascript:alert(1)';
  const c=boot('?collection=slam&category=all&lang=en',unsafe);c.doc.querySelector('[data-figure-id="vio360_2024"]').click();
  assert.equal(c.doc.querySelectorAll('a[href^="javascript:"]').length,0);b.dom.window.close();c.dom.window.close();
});
check('language toggle updates UI and record prose while preserving filters and saved choice',()=>{
  a.api.setFilter('q','UniDAC');
  const before=a.api.getFilteredRecords()[0].id;
  a.api.setLanguage('en');assert.equal(a.doc.documentElement.lang,'en');
  assert.equal(a.api.getState().lang,'en');assert.equal(a.api.getFilteredRecords()[0].id,before);
  assert(!/[\u3400-\u9fff]/.test(a.doc.querySelector('.card-summary').textContent));
  assert(a.doc.getElementById('export-button').textContent.includes('Export'));
  for(const record of catalog.records){
    a.api.openRecord(record.id);assert(!/[\u3400-\u9fff]/.test(a.doc.getElementById('detail-content').textContent),record.id+' English detail');
    a.doc.getElementById('detail-dialog').close();
  }
  const saved=a.w.localStorage.getItem('panoramic-depth-atlas:v1');const b=boot('',catalog,saved);
  assert.equal(b.api.getState().lang,'en');assert.equal(b.doc.documentElement.lang,'en');b.dom.window.close();
  a.api.setLanguage('zh');assert.equal(a.doc.documentElement.lang,'zh-CN');
  assert(/[\u3400-\u9fff]/.test(a.doc.querySelector('.card-summary').textContent));
  const c=boot('?lang=en&collection=slam&category=all');assert.equal(c.api.getState().lang,'en');c.dom.window.close();
  a.api.setFilter('q','');
});
check('unsafe figure paths and source links are never rendered',()=>{
  const bad=JSON.parse(JSON.stringify(catalog));bad.records[0].figure.image='https://untrusted.example/x.png';
  bad.records[0].figure.paperUrl='javascript:alert(1)';
  const b=boot('?collection=depth&category=all',bad);
  const card=b.doc.querySelector(`[data-record-id="${bad.records[0].id}"]`);
  assert.equal(card.querySelectorAll('.paper-preview img').length,0);
  assert.equal(b.doc.querySelectorAll('a[href^="javascript:"]').length,0);b.dom.window.close();
});
check('datasets have task-specific filters, localized details, comparison and complete exports',()=>{
  const datasetRecords=catalog.records.filter(r=>r.collection==='datasets');assert(datasetRecords.length>=20);
  const b=boot('?collection=datasets&category=all&lang=en');
  assert.equal(b.api.getFilteredRecords().length,datasetRecords.length);
  assert.equal(b.doc.getElementById('method-filters').hidden,true);assert.equal(b.doc.getElementById('dataset-filters').hidden,false);
  assert.equal(b.doc.querySelectorAll('.dataset-card').length,datasetRecords.length);assert.equal(b.doc.querySelectorAll('.dataset-card img').length,datasetRecords.length);
  for(const [key,value] of [['task','slam'],['environment','outdoor'],['reality','real']])b.api.setFilter(key,value);
  const result=b.api.getFilteredRecords();assert(result.length>0);assert(result.every(r=>r.tasks.includes('slam')&&r.environment.includes('outdoor')&&r.reality==='real'));
  assert.equal(new URL(b.w.location.href).searchParams.get('task'),'slam');
  const csv=b.api.exportRecords('csv');assert(csv.includes('groundTruth'));assert(csv.includes('datasetDetails'));
  assert.equal(JSON.parse(b.api.exportRecords('json')).records.length,result.length);
  b.doc.querySelector('[data-view="table"]').click();assert.equal(b.doc.querySelectorAll('tbody tr').length,result.length);
  b.doc.querySelector('[data-view="cards"]').click();
  for(const checkbox of Array.from(b.doc.querySelectorAll('[data-compare-id]')).slice(0,2)){checkbox.checked=true;checkbox.dispatchEvent(new b.w.Event('change',{bubbles:true}))}
  b.doc.getElementById('open-compare').click();assert(b.doc.getElementById('compare-content').textContent.includes('Ground truth'));
  b.doc.getElementById('compare-dialog').close();
  for(const record of datasetRecords){b.api.openRecord(record.id);assert(!/[\u3400-\u9fff]/.test(b.doc.getElementById('detail-content').textContent),record.id+' dataset English');b.doc.getElementById('detail-dialog').close()}
  b.api.setLanguage('zh');b.api.openRecord(datasetRecords[0].id);assert(b.doc.getElementById('detail-content').textContent.includes('真值'));b.doc.getElementById('detail-dialog').close();
  b.api.setFilter('collection','depth');assert.equal(b.api.getState().task,'all');assert.equal(b.doc.getElementById('method-filters').hidden,false);assert.equal(b.api.getSelectedIds().length,0);
  b.dom.window.close();
});
check('dataset priority is scoped, precedes recency, and survives language and category changes',()=>{
  const b=boot('?collection=datasets&category=all&lang=en');
  assert.equal(b.api.getState().sort,'recommended');assert.equal(b.doc.getElementById('sort-select').value,'recommended');
  assert.equal(b.api.getFilteredRecords()[0].id,'ds_matterport3d');
  const tiers={established:0,common:1,specialized:2,pending:3};
  const ordered=Array.from(b.api.getFilteredRecords(),r=>tiers[r.curation.tier]);
  assert.deepEqual(ordered,ordered.slice().sort((x,y)=>x-y));
  assert.equal(b.doc.querySelectorAll('.dataset-priority').length,b.api.getFilteredRecords().length);
  b.api.setFilter('category','panoramic');assert.equal(b.api.getFilteredRecords()[0].id,'ds_matterport3d');
  b.api.setLanguage('zh');assert.equal(b.api.getState().sort,'recommended');
  assert(b.doc.querySelector('.dataset-priority').textContent.includes('经典基准'));
  b.api.setFilter('category','all');b.api.setFilter('sort','newest');
  const years=Array.from(b.api.getFilteredRecords(),r=>Number(r.year));assert.deepEqual(years,years.slice().sort((x,y)=>y-x));
  b.doc.getElementById('reset-filters').click();assert.equal(b.api.getState().sort,'recommended');assert.equal(b.doc.getElementById('sort-select').value,'recommended');
  b.api.setFilter('collection','depth');assert.equal(b.api.getState().sort,'newest');
  b.api.setFilter('collection','datasets');assert.equal(b.api.getState().sort,'recommended');
  b.dom.window.close();
  const explicit=boot('?collection=datasets&category=all&sort=newest');assert.equal(explicit.api.getState().sort,'newest');explicit.dom.window.close();
});
check('dataset previews open with bilingual credits and reject untrusted paths and sources',()=>{
  const b=boot('?collection=datasets&category=all&lang=en');
  for(const r of catalog.records.filter(r=>r.collection==='datasets')){
    assert.equal(r.figure.verified,true,r.id);assert(r.figure.image.startsWith('assets/datasets/'));
    assert(r.figure.credit.en&&r.figure.credit.zh);assert(r.curation.reason.en&&r.curation.reason.zh);
  }
  b.doc.querySelector('[data-figure-id="ds_matterport3d"]').click();
  const dialog=b.doc.getElementById('paper-figure-dialog');assert(dialog.open);
  assert(dialog.querySelector('img').src.includes('/assets/datasets/'));assert(dialog.querySelector('.paper-figure-credit').textContent.length>10);dialog.close();
  const exported=JSON.parse(b.api.exportRecords('json'));assert(exported.records.every(r=>r.figure&&r.curation));
  assert(b.api.exportRecords('csv').includes('curation'));
  const hostile=JSON.parse(JSON.stringify(catalog));const r=hostile.records.find(r=>r.id==='ds_matterport3d');
  r.figure.image='assets/datasets/../../secret.png';r.figure.sourcePageUrl='javascript:alert(1)';
  const c=boot('?collection=datasets&category=all',hostile);
  assert.equal(c.doc.querySelector('[data-record-id="ds_matterport3d"] img'),null);
  c.api.openRecord('ds_matterport3d');assert.equal(c.doc.querySelectorAll('a[href^="javascript:"]').length,0);
  b.dom.window.close();c.dom.window.close();
});
check('third tab keyboard navigation and dataset deep links normalize correctly',()=>{
  const b=boot();b.doc.getElementById('tab-depth').dispatchEvent(new b.w.KeyboardEvent('keydown',{key:'End',bubbles:true}));assert.equal(b.api.getState().collection,'datasets');
  b.doc.getElementById('tab-datasets').dispatchEvent(new b.w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));assert.equal(b.api.getState().collection,'depth');
  const c=boot('?collection=datasets&category=all&task=invalid&access=unknown&scale=metric&lang=en');assert.equal(c.api.getState().task,'all');assert.equal(c.api.getState().scale,'all');assert(c.api.getFilteredRecords().every(r=>r.access==='unknown'));
  assert.equal(c.doc.querySelectorAll('.hero-visual').length,0);b.dom.window.close();c.dom.window.close();
});
check('projection categories separate wide FoV and physical rigs with compatible deep links',()=>{
  const b=boot('?collection=depth&category=pinhole&lang=en');
  assert.equal(b.api.getState().category,'perspective');
  assert.equal(b.doc.querySelector('[data-category="perspective"] .category-label').firstChild.textContent,'Pinhole');
  assert.equal(b.doc.querySelector('[data-category="wide"]'),null);
  assert.equal(b.doc.querySelector('[data-category="multi"]'),null);
  assert(b.api.getFilteredRecords().every(r=>r.cameras.includes('perspective')));
  b.api.setFilter('fov','wide');assert(b.api.getFilteredRecords().every(r=>r.cameras.includes('wide')&&r.cameras.includes('perspective')));
  b.api.setFilter('category','panoramic');b.api.setFilter('fov','all');b.api.setFilter('support','direct');
  assert(b.api.getFilteredRecords().every(r=>r.cameraSupport.some(s=>s.geometry==='panoramic'&&s.route==='direct')));
  const c=boot('?collection=slam&category=multi');assert.equal(c.api.getState().category,'all');assert.equal(c.api.getState().rig,'multi');assert(c.api.getFilteredRecords().every(r=>r.cameras.includes('multi')));
  const d=boot('?collection=depth&category=wide');assert.equal(d.api.getState().category,'all');assert.equal(d.api.getState().fov,'wide');
  b.dom.window.close();c.dom.window.close();d.dom.window.close();
});
check('GT filters preserve independent, partial and estimated references and both environment semantics',()=>{
  const b=boot('?collection=datasets&category=all&lang=en');
  b.api.setFilter('trajectoryGT','reference');
  let result=b.api.getFilteredRecords();assert(result.length>0);assert(result.some(r=>r.id==='ds_hilti2026'));
  assert(result.every(r=>r.annotations.trajectory.status==='reference'));
  b.api.setFilter('trajectoryGT','yes');result=b.api.getFilteredRecords();assert(result.length>0);assert(!result.some(r=>r.id==='ds_hilti2026'));
  b.api.setFilter('trajectoryGT','all');b.api.setFilter('depthGT','no');
  assert(b.api.getFilteredRecords().some(r=>r.id==='ds_hilti2026'));
  b.api.setFilter('depthGT','all');b.api.setFilter('environment','both');result=b.api.getFilteredRecords();assert(result.length>0);assert(result.every(r=>r.environment.includes('indoor')&&r.environment.includes('outdoor')));
  b.api.setFilter('environment','all');b.api.setFilter('reality','mixed');assert(b.api.getFilteredRecords().length>0);assert(b.api.getFilteredRecords().every(r=>r.reality==='mixed'));
  const saved=JSON.parse(b.api.exportRecords('json'));assert(saved.records.every(r=>r.annotations&&r.cameraSupport));assert(b.api.exportRecords('csv').includes('annotations'));
  b.doc.getElementById('reset-filters').click();assert.equal(b.api.getState().depthGT,'all');assert.equal(b.api.getState().trajectoryGT,'all');
  b.api.openRecord('ds_hilti2026');assert.match(b.doc.getElementById('detail-content').textContent,/Estimated reference/);b.doc.getElementById('detail-dialog').close();
  b.api.setFilter('depthGT','yes');b.api.setFilter('collection','depth');assert.equal(b.api.getState().depthGT,'all');
  b.dom.window.close();
});
check('camera evidence does not turn internal ERP patches or raw capture optics into input interfaces',()=>{
  const byId=new Map(catalog.records.map(r=>[r.id,r]));
  for(const id of ['dap','unifuse','panda','da360','dreamcube']){
    const r=byId.get(id);assert(r,id);assert(!r.cameras.includes('perspective'),id+' internal pinhole patches');assert(!r.cameras.includes('fisheye'),id+' no raw fisheye interface');
  }
  const tof=byId.get('ds_tof360');assert(tof);assert(!tof.cameras.includes('fisheye'));
  for(const id of ['dac','unidac','unik3d']){const r=byId.get(id);assert(r.cameras.includes('panoramic')&&r.cameras.includes('fisheye'),id+' verified overlap');assert(r.cameraSupport.every(s=>s.evidence.length));}
});
check('new pinhole models keep versioned camera interfaces, affine depth and paper provenance distinct',()=>{
  const byId=new Map(catalog.records.map(r=>[r.id,r]));
  for(const id of ['moge2','moge3','marigold']){
    const r=byId.get(id);assert(r,id);assert.deepEqual(r.cameras,['perspective']);assert.equal(r.nativePanoramic,false);
    assert.equal(r.pose,false);assert.equal(r.codeStatus,'released');assert.equal(r.figure.verified,true);assert.match(r.figure.pdfSha256,/^[a-f0-9]{64}$/);
  }
  for(const id of ['moge2','moge3']){const r=byId.get(id);assert.equal(r.depthType,'z');assert.equal(r.scale,'metric');assert.match(r.outputDetails.depth_convention,/points.*2|camera Z/i);}
  assert.equal(byId.get('marigold').depthType,'affine');assert.equal(byId.get('marigold').metricStatus,'scale_shift_invariant');assert.equal(byId.get('marigold').scale,'relative');
  const b=boot('?collection=datasets&category=all&lang=en');
  assert.equal(b.doc.querySelector('label[for="support-filter"]').textContent,'Image product provenance');
  assert.match(b.doc.querySelector('#support-filter option[value="converted"]').textContent,/rendered/);
  b.api.setFilter('collection','depth');assert.equal(b.doc.querySelector('label[for="support-filter"]').textContent,'Input support route');b.dom.window.close();
});
check('DepthMaster and OmniPoint preserve camera interfaces, metric protocols and release uncertainty',()=>{
  const byId=new Map(catalog.records.map(r=>[r.id,r]));
  const dm=byId.get('depthmaster2026'),omni=byId.get('omnipoint2026');assert(dm&&omni);
  assert.equal(catalog.records.filter(r=>r.id==='pager').length,1);
  assert.match(dm.title,/Unified.*Perspective and Panoramic/);assert.equal(dm.scale,'metric');assert.equal(dm.depthType,'mixed');
  assert(dm.cameras.includes('perspective')&&dm.cameras.includes('panoramic'));assert(!dm.cameras.includes('fisheye'));assert(!dm.cameras.includes('multi'));
  assert.match(dm.notes.join(' '),/metric_depth_eval/);assert.match(dm.notes.join(' '),/metric_scale/);assert.equal(dm.codeStatus,'released');
  assert(omni.cameras.includes('perspective')&&omni.cameras.includes('fisheye')&&omni.cameras.includes('panoramic'));
  assert.equal(omni.depthType,'points');assert.equal(omni.scale,'metric');assert.equal(omni.codeStatus,'unverified');assert(!omni.codeUrl&&!omni.weightsUrl);
  assert(omni.inputs.sparse_depth);assert.match(omni.notes.join(' '),/No direct DAP comparison/);
  assert.match(omni.outputDetails.depth_convention,/radial/);assert.equal(omni.pose,false);
  const b=boot('?collection=depth&category=panoramic&q=OmniPoint&lang=en');
  assert.equal(b.api.getFilteredRecords().length,1);b.api.openRecord('omnipoint2026');
  assert.match(b.doc.getElementById('detail-content').textContent,/Sparse depth prior/);assert(!/[\u3400-\u9fff]/.test(b.doc.getElementById('detail-content').textContent));
  b.doc.getElementById('detail-dialog').close();b.api.setLanguage('zh');b.api.openRecord('omnipoint2026');assert.match(b.doc.getElementById('detail-content').textContent,/稀疏深度条件/);b.dom.window.close();
});
check('DAP comparison claims remain tied to the original tables and retain losing cases',()=>{
  const evidence=JSON.parse(fs.readFileSync(path.join(root,'references/pager_dap_20261020_comparison.json'),'utf8'));
  const wins=evidence.rows.filter(row=>row.better==='lower'?row.pager<row.dap:row.pager>row.dap);
  assert.equal(wins.length,8);assert.equal(evidence.rows.length,9);
  const exception=evidence.rows.find(row=>row.dataset==='Matterport3D360'&&row.metric==='delta1');assert(exception.pager<exception.dap);
  const dm=JSON.parse(fs.readFileSync(path.join(root,'references/depthmaster_dap_20261020_comparison.json'),'utf8'));
  assert.equal(dm.values.filter(row=>!row.dataset.includes('mean')).length,3);assert(dm.values.every(row=>row.depthmaster<row.dap));
  const omni=JSON.parse(fs.readFileSync(path.join(root,'references/omnipoint_dap_20261020_comparison.json'),'utf8'));
  assert.equal(omni.dapDirectComparison,'not_found_in_reviewed_primary_sources');assert.match(omni.relativePanorama.baseline,/DA²/);
  assert(omni.metricConditions.withSparseDepth>omni.metricConditions.imageOnly);
});
check('weekly additions preserve relative rays and reference-map localization requirements',()=>{
  const byId=new Map(catalog.records.map(r=>[r.id,r]));const ray=byId.get('omniray2026'),loc=byId.get('omnivloc2026');assert(ray&&loc);
  assert.equal(ray.scale,'relative');assert.equal(ray.metricStatus,'scale_invariant');assert.equal(ray.depthType,'points');assert.equal(ray.pose,false);assert.equal(ray.codeStatus,'none');
  for(const camera of ['panoramic','fisheye','perspective'])assert(ray.cameras.includes(camera));assert(!ray.cameras.includes('multi'));assert(ray.projectionSubtypes.includes('annular'));
  assert.match(ray.outputDetails.depth_convention,/radial|Euclidean/);assert.match(ray.notes.join(' '),/median/);assert.equal(ray.figure.verified,true);
  assert.equal(loc.collection,'slam');assert.deepEqual(loc.cameras,['panoramic']);assert.equal(loc.depthType,'none');assert.equal(loc.scale,'metric');assert.equal(loc.imu,true);assert.equal(loc.loopClosure,false);assert.equal(loc.codeStatus,'none');
  assert.match(loc.inputSummary,/prebuilt metric/i);assert.match(loc.notes.join(' '),/synthesizes IMU|synthesized/i);assert.match(loc.notes.join(' '),/NoSeq/);
  const b=boot('?collection=slam&category=panoramic&q=OmniVLoc&lang=en');assert.equal(b.api.getFilteredRecords().length,1);b.api.openRecord('omnivloc2026');assert.match(b.doc.getElementById('detail-content').textContent,/prebuilt/);b.dom.window.close();
});
check('Hilti v2 uncertainty does not become independent trajectory truth or dense depth',()=>{
  const r=catalog.records.find(r=>r.id==='ds_hilti2026');assert.equal(r.annotations.trajectory.status,'reference');assert.equal(r.annotations.depth.status,'no');
  assert.match(r.datasetDetails.en['Reference pose provenance'],/independent/);assert.match(r.datasetDetails.en['Reference and map uncertainty'],/not a measured trajectory/);
  assert.match(r.datasetDetails.en['Floor-plan priors'],/1.3 px/);assert(r.evidence.some(e=>e.url&&e.url.includes('2607.06464v2')));
  assert.equal(catalog.records.filter(r=>r.id==='ds_hilti2026').length,1);
});
check('calibrated Any3R and DEX retain distinct camera, gauge and release semantics',()=>{
  const byId=new Map(catalog.records.map(r=>[r.id,r]));const any=byId.get('any3r2026'),dex=byId.get('dex2026');assert(any&&dex);
  assert.equal(any.scale,'relative');assert.equal(any.depthType,'range');assert.equal(any.pose,true);assert.equal(any.imu,false);assert.equal(any.loopClosure,false);assert.equal(any.codeStatus,'released');
  for(const camera of ['panoramic','fisheye','perspective'])assert(any.cameras.includes(camera));assert(!any.cameras.includes('multi'));
  assert.match(any.inputs.intrinsics,/required|calibration/);assert.match(any.outputDetails.depth_convention,/not optical-axis Z/);assert.match(any.license.weights,/Noncommercial/);assert.match(any.license.code,/trunk/);
  assert.deepEqual(dex.cameras,['fisheye','wide']);assert.equal(dex.nativePanoramic,false);assert.equal(dex.scale,'mixed');assert.equal(dex.depthType,'range');assert.equal(dex.codeStatus,'partial');assert.equal(dex.pose,false);
  assert.match(dex.notes.join(' '),/LICENSE/);assert.match(dex.outputDetails.depth_convention,/back to Z/);
  for(const [id,category,phrase] of [['any3r2026','panoramic','已知'],['dex2026','fisheye','单图鱼眼深度适配']]){
    const b=boot('?collection=depth&category='+category+'&lang=zh');assert(b.api.getFilteredRecords().some(r=>r.id===id));b.api.openRecord(id);assert.match(b.doc.getElementById('detail-content').textContent,new RegExp(phrase));b.dom.window.close();
  }
});
check('HoloRecon global correction does not imply metric, physical stereo or real-time tracking',()=>{
  const r=catalog.records.find(r=>r.id==='holorecon2026');assert(r);assert.deepEqual(r.cameras,['panoramic']);assert.equal(r.scale,'relative');assert.equal(r.depthType,'points');assert.equal(r.pose,true);assert.equal(r.imu,false);assert.equal(r.loopClosure,true);assert.equal(r.codeStatus,'unverified');
  assert.match(r.outputDetails.depth_convention,/Z.*radial|Radial/);assert.match(r.outputDetails.runtime,/Not real time/);assert.match(r.notes.join(' '),/Sim\(3\)/);assert.equal(r.figure.page,4);assert.equal(r.figure.figureLabel,'Figure 2');
  const b=boot('?collection=slam&category=panoramic&q=HoloRecon&lang=en');assert.equal(b.api.getFilteredRecords().length,1);b.api.openRecord(r.id);assert.match(b.doc.getElementById('detail-content').textContent,/181.38/);b.doc.getElementById('detail-dialog').close();b.api.setLanguage('zh');b.api.openRecord(r.id);assert.match(b.doc.getElementById('detail-content').textContent,/尺度仍不确定|单目尺度/);b.dom.window.close();
});
check('new panorama datasets preserve release inventory, estimated references and unresolved terms',()=>{
  const byId=new Map(catalog.records.map(r=>[r.id,r]));const syn=byId.get('ds_synpano'),pano=byId.get('ds_panorecon');assert(syn&&pano);
  assert.equal(syn.reality,'synthetic');assert.equal(syn.access,'open');assert.equal(syn.annotations.depth.status,'no');assert.equal(syn.annotations.trajectory.status,'yes');assert.deepEqual(syn.annotations.trajectory.provenance,['rendered']);assert.equal(syn.cameraSupport[0].route,'rendered');assert.equal(syn.curation.tier,'specialized');
  assert.match(syn.datasetDetails.en['Current inventory'],/5,364/);assert.match(syn.datasetDetails.en['Completeness and old copies'],/611/);assert.match(syn.datasetDetails.en['Pose format and association'],/nine columns/);assert.match(syn.datasetLicense.en,/CC BY-NC-SA 4.0/);assert.match(syn.datasetLicense.en,/MIT/);
  assert.equal(pano.reality,'real');assert.equal(pano.access,'unknown');assert.equal(pano.curation.tier,'pending');assert.equal(pano.annotations.depth.status,'unknown');assert.equal(pano.annotations.trajectory.status,'unknown');assert.deepEqual(pano.annotations.trajectory.provenance,['estimated']);assert.match(pano.datasetDetails.en['Reference uncertainty'],/not a camera-position/);
  const b=boot('?collection=datasets&category=panoramic&lang=en');b.api.setFilter('trajectoryGT','yes');assert(b.api.getFilteredRecords().some(r=>r.id===syn.id));assert(!b.api.getFilteredRecords().some(r=>r.id===pano.id));b.api.setFilter('trajectoryGT','unknown');assert(b.api.getFilteredRecords().some(r=>r.id===pano.id));
  for(const id of [syn.id,pano.id]){b.api.setLanguage('zh');b.api.openRecord(id);assert.match(b.doc.getElementById('detail-content').textContent,/许可/);b.doc.getElementById('detail-dialog').close();}b.dom.window.close();
});
check('PVDepth preserves affine inverse range, released components and estimated evaluation references',()=>{
  const r=catalog.records.find(r=>r.id==='pvdepth2026');assert(r);assert.deepEqual(r.cameras,['panoramic']);assert.equal(r.scale,'relative');assert.equal(r.metricStatus,'scale_shift_invariant');assert.equal(r.depthType,'inverse');assert.equal(r.pose,false);assert.equal(r.imu,false);assert.equal(r.codeStatus,'released');
  assert.match(r.outputSummary,/disparity.npy/);assert.match(r.outputDetails.depth_convention,/radial/);assert.match(r.notes.join(' '),/bounded/);assert.match(r.notes.join(' '),/legacy/);assert.match(r.notes.join(' '),/MapAnything/);assert(!r.notes.some(n=>/360ORB/.test(n)));assert.match(r.venue,/PMLR 306/);
  const b=boot('?collection=depth&category=panoramic&q=PVDepth&lang=en');assert.equal(b.api.getFilteredRecords().length,1);b.api.openRecord(r.id);assert.match(b.doc.getElementById('detail-content').textContent,/MapAnything/);b.doc.getElementById('detail-dialog').close();b.api.setLanguage('zh');b.api.openRecord(r.id);assert.match(b.doc.getElementById('detail-content').textContent,/偏移歧义/);b.dom.window.close();
});
check('OpenVIO supports ERP mono with IMU without claiming ERP stereo, dense depth or loop closure',()=>{
  const r=catalog.records.find(r=>r.id==='openvio2026');assert(r);assert.equal(r.scale,'metric');assert.equal(r.depthType,'none');assert.equal(r.pose,true);assert.equal(r.imu,true);assert.equal(r.loopClosure,false);assert.equal(r.codeStatus,'released');
  for(const camera of ['panoramic','fisheye','perspective','multi'])assert(r.cameras.includes(camera));assert(r.cameraSupport.every(s=>s.route==='direct'&&s.availability==='released'));
  assert.match(r.inputs.frames,/stereo is supported only for pinhole\/fisheye/);assert.match(r.inputs.extrinsics,/ERP is monocular/);assert.match(r.scaleNote,/position\/yaw/);assert.match(r.notes.join(' '),/not global loop closure/);
  const b=boot('?collection=slam&category=panoramic&q=OpenVIO&lang=en');assert.equal(b.api.getFilteredRecords().length,1);b.api.openRecord(r.id);assert.match(b.doc.getElementById('detail-content').textContent,/No dense depth/);b.doc.getElementById('detail-dialog').close();b.api.setLanguage('zh');b.api.openRecord(r.id);assert.match(b.doc.getElementById('detail-content').textContent,/需要 IMU|需要IMU/);b.dom.window.close();
});
check('dynamic PanoCARLA remains distinct from Static and retains gated rendered truth with constrained poses',()=>{
  const r=catalog.records.find(r=>r.id==='ds_panocarla'),stat=catalog.records.find(r=>r.id==='ds_panocarla_static2026');assert(r&&stat);assert.equal(catalog.records.filter(r=>r.id==='ds_panocarla').length,1);assert.equal(r.access,'registration');assert.equal(r.reality,'synthetic');assert.deepEqual(r.cameras,['panoramic']);assert.deepEqual(r.tasks,['depth','slam']);
  for(const kind of ['depth','trajectory']){assert.equal(r.annotations[kind].status,'yes');assert.deepEqual(r.annotations[kind].provenance,['rendered']);}
  assert.match(r.datasetDetails.en['Released poses'],/pitch.*roll|Pitch and roll/);assert.match(r.datasetDetails.en['Coverage and split'],/126,696/);assert.match(r.datasetDetails.en['Relation to PanoCARLA-Static'],/not frame-by-frame/);assert.equal(r.cameraSupport[0].route,'rendered');assert.equal(r.curation.tier,'specialized');
  const b=boot('?collection=datasets&category=panoramic&lang=en');b.api.setFilter('access','registration');assert(b.api.getFilteredRecords().some(x=>x.id===r.id));b.api.openRecord(r.id);assert.match(b.doc.getElementById('detail-content').textContent,/gated/);b.doc.getElementById('detail-dialog').close();b.api.setLanguage('zh');b.api.openRecord(r.id);assert.match(b.doc.getElementById('detail-content').textContent,/偏航|yaw/);b.dom.window.close();
});
check('LingBot-Depth keeps observed depth, pinhole Z and checkpoint versions distinct',()=>{
  const r=catalog.records.find(r=>r.id==='lingbot_depth2026');assert(r);
  assert.deepEqual(r.cameras,['perspective']);assert.equal(r.nativePanoramic,false);assert.equal(r.pose,false);assert.equal(r.imu,false);assert.equal(r.loopClosure,false);
  assert.equal(r.scale,'metric');assert.equal(r.metricStatus,'metric_depth_conditioned');assert.equal(r.depthType,'z');assert.equal(r.codeStatus,'released');
  assert.match(r.inputs.frames,/required.*depth map/i);assert.match(r.inputs.intrinsics,/Optional.*required/);assert.match(r.outputDetails.depth_convention,/not Euclidean radial range/);
  assert.match(r.outputDetails.point_map,/only when intrinsics/);assert.match(r.outputDetails.confidence,/binary.*not calibrated/);assert.match(r.notes.join(' '),/asserts that depth is not None/);
  assert.match(r.weightsUrl,/v0\.5$/);assert.match(r.notes.join(' '),/backbone-only/);assert.match(r.notes.join(' '),/Training code was not found/);assert.match(r.venue,/ECCV 2026/);
  assert.equal(r.figure.verified,true);assert.equal(r.figure.page,3);assert.equal(r.figure.figureLabel,'Figure 2');assert.match(r.figure.pdfSha256,/^[a-f0-9]{64}$/);
  const b=boot('?collection=depth&category=perspective&q=LingBot&lang=en');assert.equal(b.api.getFilteredRecords().length,1);
  const card=b.doc.querySelector('.paper-card');assert(card);assert(card.querySelector('img').getAttribute('src').includes(r.id));b.api.openRecord(r.id);
  let detail=b.doc.getElementById('detail-content').textContent;assert.match(detail,/observed depth/);assert.match(detail,/v0\.5/);assert(!/[\u3400-\u9fff]/.test(detail));
  b.doc.getElementById('detail-dialog').close();b.api.setLanguage('zh');b.api.openRecord(r.id);detail=b.doc.getElementById('detail-content').textContent;
  assert.match(detail,/深度补全与精化/);assert.match(detail,/深度不得为 None|depth 不得为 None/);assert.match(detail,/光轴 Z/);b.doc.getElementById('detail-dialog').close();
  b.api.setFilter('category','panoramic');assert.equal(b.api.getFilteredRecords().length,0);b.api.setFilter('category','fisheye');assert.equal(b.api.getFilteredRecords().length,0);b.dom.window.close();
});
check('EG360 keeps metric radial depth and the DAP accuracy-efficiency comparison qualified',()=>{
  const r=catalog.records.find(r=>r.id==='eg3602026');assert(r);assert.deepEqual(r.cameras,['panoramic']);assert.equal(r.scale,'metric');assert.equal(r.depthType,'range');assert.equal(r.pose,false);assert.equal(r.codeStatus,'none');
  assert.match(r.outputDetails.depth_convention,/Z.*radial range/);assert.match(r.notes.join(' '),/DAP has lower AbsRel/);assert.match(r.outputDetails.runtime,/excluding I\/O and CPU preprocessing/);assert.equal(r.figure.figureLabel,'Figure 3');
  const b=boot('?collection=depth&category=panoramic&q=EG360&lang=en');assert.equal(b.api.getFilteredRecords().length,1);b.api.openRecord(r.id);assert(!/[\u3400-\u9fff]/.test(b.doc.getElementById('detail-content').textContent));b.doc.getElementById('detail-dialog').close();b.api.setLanguage('zh');b.api.openRecord(r.id);assert.match(b.doc.getElementById('detail-content').textContent,/径向|公制/);b.dom.window.close();
});
check('S2D-FVO separately documents ERP and pinhole experiments, loop closure and aligned scale',()=>{
  const r=catalog.records.find(r=>r.id==='s2dfvo2026');assert(r);for(const c of ['panoramic','fisheye','perspective'])assert(r.cameras.includes(c));assert(!r.cameras.includes('multi'));
  assert.equal(r.loopClosure,true);assert.equal(r.imu,false);assert.equal(r.scale,'relative');assert.equal(r.depthType,'range');assert.equal(r.codeStatus,'none');assert(r.cameraSupport.every(c=>c.availability==='paper'));
  assert.match(r.inputs.projection,/TablesXIV-XV/);assert.match(r.scaleNote,/Sim\(3\)/);assert.match(r.notes.join(' '),/UniDAC pseudo depth/);
  const b=boot('?collection=slam&category=panoramic&q=S2D-FVO&lang=zh');assert.equal(b.api.getFilteredRecords().length,1);b.api.openRecord(r.id);assert.match(b.doc.getElementById('detail-content').textContent,/回环/);b.dom.window.close();
});
check('CoSphere separates independent agents from co-centered faces and offline refinement',()=>{
  const r=catalog.records.find(r=>r.id==='cosphereslam2026');assert(r);assert.deepEqual(r.cameras,['panoramic','multi']);assert.equal(r.scale,'relative');assert.equal(r.loopClosure,true);assert.equal(r.imu,false);assert.equal(r.codeStatus,'none');assert.match(r.inputs.extrinsics,/not supplied/);
  assert.match(r.notes.join(' '),/independent real agent streams/);assert.match(r.outputDetails.runtime,/offline/);assert.match(r.scaleNote,/future work/);
  const b=boot('?collection=slam&category=panoramic&q=CoSphere&lang=en');assert.equal(b.api.getFilteredRecords().length,1);b.api.openRecord(r.id);assert.match(b.doc.getElementById('detail-content').textContent,/offline/);b.dom.window.close();
});
check('DEFDVO released source preserves inverse range, relative scale and exported pose convention',()=>{
  const r=catalog.records.find(r=>r.id==='defdvo2026');assert(r);assert.deepEqual(r.cameras,['panoramic']);assert.equal(r.scale,'relative');assert.equal(r.depthType,'inverse');assert.equal(r.loopClosure,false);assert.equal(r.imu,false);assert.equal(r.codeStatus,'released');assert(r.codeUrl);assert(r.weightsUrl.includes('buraks1/DEFDVO'));assert.match(r.inputs.intrinsics,/cx=0.75W-0.5/);assert.match(r.outputSummary,/Camera-to-world/);assert.match(r.environment,/cu130/);
  assert.match(r.outputDetails.depth_convention,/inverse Euclidean radial range/);assert.match(r.notes.join(' '),/November26/);assert.match(r.notes.join(' '),/future work/);assert.match(r.scaleNote,/Sim\(3\)/);
  const b=boot('?collection=slam&category=panoramic&q=DEFDVO&lang=zh');assert.equal(b.api.getFilteredRecords().length,1);b.api.openRecord(r.id);assert.match(b.doc.getElementById('detail-content').textContent,/稀疏|逆径向/);b.dom.window.close();
});
check('sqrtVINS challenge entry uses dual fisheye and IMU rather than an external ERP interface',()=>{
  const r=catalog.records.find(r=>r.id==='sqrtvins3602026');assert(r);assert(r.cameras.includes('fisheye')&&r.cameras.includes('multi'));assert(!r.cameras.includes('panoramic'));assert.equal(r.imu,true);assert.equal(r.loopClosure,true);assert.equal(r.scale,'metric');assert.equal(r.depthType,'none');assert.equal(r.codeStatus,'none');assert.match(r.inputs.extrinsics,/baseline/);assert.match(r.outputSummary,/non-causal/);
  const b=boot('?collection=slam&category=fisheye&q=sqrtVINS&lang=en');assert.equal(b.api.getFilteredRecords().length,1);b.api.openRecord(r.id);assert.match(b.doc.getElementById('detail-content').textContent,/non-causal/);b.dom.window.close();
});
check('Spatial Foundry remains a pending synthetic resource with unconfirmed numeric GT access',()=>{
  const r=catalog.records.find(r=>r.id==='ds_spatialfoundry');assert(r);assert.equal(r.reality,'synthetic');assert.deepEqual(r.environment,['indoor']);assert.equal(r.access,'unknown');assert.equal(r.curation.tier,'pending');
  for(const k of ['depth','trajectory']){assert.equal(r.annotations[k].status,'unknown');assert.deepEqual(r.annotations[k].provenance,['rendered']);}assert(r.cameraSupport.every(c=>c.route==='rendered'&&c.availability==='announced'));assert.equal(r.figure.kind,'dataset-preview');assert.equal(r.figure.verified,true);
  const b=boot('?collection=datasets&category=panoramic&lang=en');b.api.setFilter('reality','synthetic');b.api.setFilter('depthGT','unknown');assert(b.api.getFilteredRecords().some(x=>x.id===r.id));b.api.openRecord(r.id);assert.match(b.doc.getElementById('detail-content').textContent,/unconfirmed|unverified|not established/);b.doc.getElementById('detail-dialog').close();b.api.setLanguage('zh');b.api.openRecord(r.id);assert.match(b.doc.getElementById('detail-content').textContent,/待核实|未确认/);b.dom.window.close();
});
check('weekly releases preserve DEX alignment and license scope, PaGeR figure version and OKVIS fix scope',()=>{
  const byId=new Map(catalog.records.map(r=>[r.id,r]));const dex=byId.get('dex2026');assert.equal(dex.codeStatus,'partial');assert.match(dex.weightsUrl,/Rit888\/DEX$/);assert.match(dex.license.code,/conflict/);assert.match(dex.notes.join(' '),/scale\+shift alignment/);assert.match(dex.notes.join(' '),/0\.5-40m/);assert(dex.cameraSupport.every(c=>c.availability==='released'));
  const pager=byId.get('pager');assert.match(pager.paperUrl,/v3$/);assert.match(pager.figure.paperUrl,/v2$/);assert.match(pager.notes.join(' '),/nine DAP comparison cells.*unchanged/);assert.match(byId.get('okvis2x2025').notes.join(' '),/cols\(\).*size\(\)/);
});
assert.deepEqual(a.errors,[]);a.dom.window.close();
check('GOLD-SLAM needs LiDAR and IMU and distinguishes inferred blind-zone range from measured depth',()=>{
  const r=catalog.records.find(r=>r.id==='goldslam2026');assert(r);assert.deepEqual(r.cameras,['panoramic']);assert.equal(r.imu,true);assert.equal(r.scale,'metric');assert.equal(r.depthType,'range');assert.equal(r.loopClosure,false);assert.equal(r.codeStatus,'none');
  assert.match(r.inputs.frames,/LiDAR.*IMU/);assert.match(r.outputDetails.depth_convention,/not optical-axis Z/);assert.match(r.notes.join(' '),/not independent dense ground truth/);assert.match(r.notes.join(' '),/not full-sphere/);assert.match(r.outputDetails.runtime,/0.51 mapping keyframes/);assert.match(r.outputDetails.runtime,/OOM/);assert.equal(r.figure.page,3);assert.equal(r.figure.figureLabel,'Figure 2');assert(r.figure.paperUrl.endsWith('v2'));
  const b=boot('?collection=slam&category=panoramic&q=GOLD&lang=en');assert.equal(b.api.getFilteredRecords().length,1);assert(b.doc.querySelector('[data-record-id="goldslam2026"] img'));b.api.openRecord(r.id);const text=b.doc.getElementById('detail-content').textContent;assert.match(text,/LiDAR/);assert.match(text,/coming soon/);assert(!/[\u3400-\u9fff]/.test(text));b.dom.window.close();
});
check('WHOLE sensor-only package is not promoted to released dense depth or continuous trajectory truth',()=>{
  const r=catalog.records.find(r=>r.id==='ds_whole');assert(r);assert.equal(r.reality,'real');assert.deepEqual(r.cameras,['panoramic']);assert.equal(r.cameraSupport[0].route,'stitched');assert.equal(r.cameraSupport[0].availability,'released');assert.equal(r.access,'open');assert.equal(r.annotations.depth.status,'no');assert.equal(r.annotations.trajectory.status,'no');assert.equal(r.curation.tier,'specialized');assert.equal(r.figure.sourceType,'author-project-image');assert.match(r.figure.caption.en,/map\/route panel excluded/);
  const b=boot('?collection=datasets&category=panoramic&depthGT=no&trajectoryGT=no&environment=both&lang=en');assert(b.api.getFilteredRecords().some(x=>x.id===r.id));b.api.openRecord(r.id);assert.match(b.doc.getElementById('detail-content').textContent,/endpoint-only/);b.doc.getElementById('detail-dialog').close();b.api.setFilter('trajectoryGT','yes');assert(!b.api.getFilteredRecords().some(x=>x.id===r.id));b.api.setFilter('trajectoryGT','all');b.api.setFilter('depthGT','yes');assert(!b.api.getFilteredRecords().some(x=>x.id===r.id));b.dom.window.close();
});
check('EgoDepth-Bench keeps learned stereo reference, optical-axis Z and verified public numeric access explicit',()=>{
  const r=catalog.records.find(r=>r.id==='ds_egodepth_bench');assert(r);assert(r.cameras.includes('fisheye')&&r.cameras.includes('multi'));assert(!r.cameras.includes('panoramic'));assert.equal(r.curation.tier,'specialized');assert.equal(r.access,'open');assert.equal(r.annotations.depth.status,'reference');assert.deepEqual(r.annotations.depth.provenance,['estimated']);assert.equal(r.annotations.trajectory.status,'no');assert.match(r.datasetDetails.en['Depth contract'],/optical-axis Z/);assert.match(r.datasetDetails.en['Depth contract'],/True=valid/);assert.match(r.datasetDetails.en['Depth construction'],/learned IR stereo/);assert.match(r.datasetDetails.en['Physical validation'],/not a universal per-pixel/);assert.match(r.datasetDetails.en['Release and access'],/12 training anchors/);
  const b=boot('?collection=datasets&category=fisheye&q=EgoDepth&depthGT=reference&lang=en');assert.equal(b.api.getFilteredRecords().length,1);b.api.openRecord(r.id);const text=b.doc.getElementById('detail-content').textContent;assert.match(text,/12 training anchors/);assert.match(text,/trajectory/);assert(!/[\u3400-\u9fff]/.test(text));b.doc.getElementById('detail-dialog').close();b.api.setFilter('depthGT','yes');assert.equal(b.api.getFilteredRecords().length,0);b.dom.window.close();
});
check('overlap paper revisions update original identities while figure sources remain version pinned',()=>{
  const a=catalog.records.find(r=>r.id==='any3r2026'),c=catalog.records.find(r=>r.id==='cosphereslam2026');assert(a&&c);assert(a.paperUrl.endsWith('v2'));assert(c.paperUrl.endsWith('v2'));assert(a.figure.paperUrl.endsWith('v1'));assert(c.figure.paperUrl.endsWith('v1'));assert.equal(catalog.records.filter(r=>r.id==='any3r2026').length,1);assert.equal(catalog.records.filter(r=>r.id==='cosphereslam2026').length,1);assert.deepEqual(c.authors.slice(-2),['Liang Li','Baoru Huang']);assert.match(a.notes.join(' '),/both rotary and absolute/);assert.match(a.notes.join(' '),/Sim\(3\)\+ICP/);assert.equal(a.scale,'relative');assert.match(a.license.weights,/Noncommercial/);assert.equal(c.codeStatus,'none');assert.match(c.notes.join(' '),/no algorithm\/evaluation change/);
});
check('November30 cards, details, comparison and exports preserve both languages and genuine figures',()=>{
  for(const id of ['goldslam2026','defdvo2026','ds_whole','ds_egodepth_bench','ds_holo360d','ds_hilti2026']){
    const r=catalog.records.find(r=>r.id===id);const b=boot(`?collection=${r.collection}&category=all&q=${encodeURIComponent(r.name)}&lang=en`);assert(b.api.getFilteredRecords().some(x=>x.id===id));assert(b.doc.querySelector(`[data-record-id="${id}"] img`));b.api.openRecord(id);let t=b.doc.getElementById('detail-content').textContent;assert(!/[\u3400-\u9fff]/.test(t));b.doc.getElementById('detail-dialog').close();b.api.setLanguage('zh');b.api.openRecord(id);t=b.doc.getElementById('detail-content').textContent;assert(/[\u3400-\u9fff]/.test(t));b.doc.getElementById('detail-dialog').close();
    const exported=JSON.parse(b.api.exportRecords('json'));assert(exported.records.some(x=>x.id===id&&x.figure.verified));const checkbox=b.doc.querySelector(`[data-record-id="${id}"] input[type="checkbox"]`);assert(checkbox);checkbox.checked=true;checkbox.dispatchEvent(new b.w.Event('change',{bubbles:true}));assert(b.api.getSelectedIds().includes(id));b.dom.window.close();
  }
});
check('dataset license and DOI revisions preserve existing GT identity and future issue-date limits',()=>{
  const h=catalog.records.find(r=>r.id==='ds_holo360d'),t=catalog.records.find(r=>r.id==='ds_hilti2026');assert.match(h.datasetLicense.en,/CC BY-NC4.0/);assert.match(h.datasetLicense.zh,/CC BY-NC4.0/);assert.match(h.datasetLicense.en,/separate from MIT/);assert.equal(h.annotations.trajectory.status,'reference');assert.equal(t.annotations.trajectory.status,'reference');assert.equal(t.annotations.depth.status,'no');assert.equal(t.paperUrl,'https://doi.org/10.1109/LRA.2026.3747660');assert.match(t.venue,/December2026.*assigned/);assert.match(t.venue,/online publication date unverified/);assert.equal(catalog.records.filter(r=>r.id==='ds_hilti2026').length,1);
});
check('LoP3R separates complete ERP entry, reprojected fisheyes, real rigs and relative-scale global optimization',()=>{
 const r=catalog.records.find(r=>r.id==='lop3r2026');assert(r);assert(r.cameras.includes('panoramic')&&r.cameras.includes('fisheye')&&r.cameras.includes('perspective')&&r.cameras.includes('multi'));assert.equal(r.cameraSupport.find(x=>x.geometry==='panoramic').route,'direct');assert.equal(r.cameraSupport.find(x=>x.geometry==='fisheye').route,'reprojected');assert.equal(r.scale,'relative');assert.equal(r.depthType,'points');assert.equal(r.imu,false);assert.equal(r.loopClosure,true);assert.equal(r.codeStatus,'none');assert.match(r.inputs.resolution,/Polar.*excluded/);assert.match(r.scaleNote,/Sim\(3\)/);assert.match(r.notes.join(' '),/co-centered virtual views create no stereo/);assert.match(r.notes.join(' '),/six-perspective-camera/);assert.match(r.outputDetails.runtime,/not online frame latency/);assert.equal(r.figure.page,3);assert(r.figure.paperUrl.endsWith('v1'));
});
check('Stipple calibrated raw fisheye mapping keeps VIO latency distinct from dense-map latency and depth convention unknown',()=>{
 const r=catalog.records.find(r=>r.id==='stipple2026');assert(r);assert(r.cameras.includes('fisheye')&&r.cameras.includes('perspective')&&r.cameras.includes('multi'));assert(!r.cameras.includes('panoramic'));assert.equal(r.nativePanoramic,false);assert.equal(r.imu,true);assert.equal(r.loopClosure,true);assert.equal(r.scale,'metric');assert.equal(r.depthType,'unknown');assert.equal(r.codeStatus,'none');assert.match(r.inputs.extrinsics,/baseline/);assert.match(r.outputDetails.depth_convention,/does not establish.*range versus optical-axis-Z/);assert.match(r.outputDetails.runtime,/5.7ms/);assert.match(r.outputDetails.runtime,/3.95s/);assert.match(r.notes.join(' '),/not.*millisecond|about4seconds/);assert.match(r.scaleNote,/Sim\(3\)/);assert(r.figure.paperUrl.endsWith('v2'));assert.match(r.venue,/original2026-08-02/);
});
check('AprilVINS released components do not become causal paper reproduction, automatic TCP export or MILD truth release',()=>{
 const r=catalog.records.find(r=>r.id==='aprilvins2026'),d=catalog.records.find(r=>r.id==='ds_mild2026');assert(r&&d);assert.equal(r.codeStatus,'partial');assert.equal(r.codeUrl,'https://github.com/Zjj587/MILD-AprilVINS');assert(r.cameras.includes('multi'));assert(!r.cameras.includes('panoramic'));assert.equal(r.depthType,'none');assert.match(r.outputSummary,/TCP is not the default export/);assert.match(r.outputDetails.pose_output,/T_anchor_body\*T_body_tcp/);assert.match(r.notes.join(' '),/not a reproduced causal/);assert.match(r.outputDetails.runtime,/sampling, not10FPS/);assert.match(r.license.code,/GPL-3.0.*MIT.*BSD-2-Clause/);assert.equal(d.curation.tier,'pending');assert.equal(d.access,'unknown');assert.equal(d.annotations.trajectory.status,'unknown');assert.equal(d.annotations.depth.status,'unknown');assert.equal(d.cameraSupport[0].availability,'announced');assert.match(d.datasetDetails.en['Release and splits'],/not benchmark reference release/);
});
check('OKVIS2-X accelerometer scale fix is scoped to real-time prediction without camera or accuracy upgrades',()=>{
 const r=catalog.records.find(r=>r.id==='okvis2x2025');assert(r);assert.match(r.notes.join(' '),/s_a with cwiseProduct/);assert.match(r.notes.join(' '),/ThreadedSlam already/);assert.match(r.notes.join(' '),/raw measurements still enter addImuMeasurement/);assert.match(r.notes.join(' '),/not a new camera\/ERP mode/);assert(!r.cameras.includes('panoramic'));assert(r.evidence.some(u=>typeof u==='string'&&u.includes('f5eede2a728919511108caf7b0abe14ee1720af1')));
});
check('December7 additions and releases render localized details, genuine figures, comparison and complete exports',()=>{
 for(const id of ['lop3r2026','stipple2026','aprilvins2026','ds_mild2026','ds_egodepth_bench','okvis2x2025']){
  const r=catalog.records.find(r=>r.id===id),b=boot(`?collection=${r.collection}&category=all&q=${encodeURIComponent(r.name)}&lang=en`);assert(b.api.getFilteredRecords().some(x=>x.id===id));const card=b.doc.querySelector(`[data-record-id="${id}"]`);assert(card&&card.querySelector('img'));b.api.openRecord(id);let text=b.doc.getElementById('detail-content').textContent;assert(!/[\u3400-\u9fff]/.test(text),id+' English');b.doc.getElementById('detail-dialog').close();b.api.setLanguage('zh');b.api.openRecord(id);text=b.doc.getElementById('detail-content').textContent;assert(/[\u3400-\u9fff]/.test(text),id+' Chinese');b.doc.getElementById('detail-dialog').close();const box=b.doc.querySelector(`[data-record-id="${id}"] [data-compare-id]`);assert(box);box.checked=true;box.dispatchEvent(new b.w.Event('change',{bubbles:true}));assert(b.api.getSelectedIds().includes(id));const ex=JSON.parse(b.api.exportRecords('json')).records.find(x=>x.id===id);assert(ex&&ex.figure.verified&&ex.cameraSupport.length);if(r.collection==='datasets')assert(ex.annotations&&ex.curation);else assert(ex.outputDetails.depth_convention);b.dom.window.close();
 }
});
const report={suite:'real-catalog DOM integration (not browser visual QA)',passed:passed.length,checks:passed,records:catalog.records.length};
fs.mkdirSync(path.join(root,'tests/results'),{recursive:true});
fs.writeFileSync(path.join(root,'tests/results/frontend.json'),JSON.stringify(report,null,2));
console.log(JSON.stringify(report));
