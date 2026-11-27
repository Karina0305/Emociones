const screens = [...document.querySelectorAll('.screen')];
const navLinks = [...document.querySelectorAll('.nav-link')];
const storageKey = 'emociones-registros-v1';
const emotionColors = {Alegría:'#c88a43',Tristeza:'#72879a',Enojo:'#a75a4e',Calma:'#8c9871',Miedo:'#7a6c8c',Sorpresa:'#c2a54d',Ansiedad:'#92765e',Otra:'#8a8176'};

function readEntries(){try{return JSON.parse(localStorage.getItem(storageKey) || '[]')}catch{return []}}
function showScreen(id){screens.forEach(screen=>screen.classList.toggle('active',screen.id===id));navLinks.forEach(link=>link.classList.toggle('active',link.dataset.screen===id));window.scrollTo({top:0,behavior:'smooth'});if(id==='visualizar')renderEntries()}
navLinks.forEach(link=>link.addEventListener('click',()=>showScreen(link.dataset.screen)));

function escapeHTML(value){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function renderEntries(){
  if(!document.querySelector('#total-count'))return;
  const entries=readEntries();
  const counts=entries.reduce((all,entry)=>(all[entry.emotion]=(all[entry.emotion]||0)+1,all),{});
  document.querySelector('#total-count').textContent=entries.length;
  document.querySelector('#emotion-count').textContent=Object.keys(counts).length;
  document.querySelector('#average-intensity').textContent=entries.length?(entries.reduce((sum,item)=>sum+item.intensity,0)/entries.length).toFixed(1):'—';
  const chart=document.querySelector('#emotion-chart');
  const max=Math.max(1,...Object.values(counts));
  chart.innerHTML=Object.entries(counts).length?Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(([emotion,count])=>`<div class="chart-row"><span>${escapeHTML(emotion)}</span><div class="bar-track"><div class="bar" style="width:${count/max*100}%;background:${emotionColors[emotion]||emotionColors.Otra}"></div></div><span>${count}</span></div>`).join(''):'<p class="empty-state">Tus emociones aparecerán aquí cuando agregues registros.</p>';
  const list=document.querySelector('#entries-list');
  list.innerHTML=entries.length?entries.slice(0,12).map(entry=>`<article class="entry"><strong>${escapeHTML(entry.emotion)} <span style="color:${emotionColors[entry.emotion]||emotionColors.Otra}">●</span></strong><time>${new Date(entry.date).toLocaleString('es-MX',{dateStyle:'medium',timeStyle:'short'})}</time><span class="entry-meta">${escapeHTML(entry.name)} · intensidad ${entry.intensity}/5 · ${escapeHTML(entry.expressed)}</span><p>${escapeHTML(entry.situation)}${entry.people?` <span class="entry-meta">· Con ${escapeHTML(entry.people)}</span>`:''}</p></article>`).join(''):'<p class="empty-state">Aún no hay registros. Empieza con un momento de tu día en la pantalla Registros.</p>';
}
const clearEntriesButton=document.querySelector('#clear-entries');
if(clearEntriesButton)clearEntriesButton.addEventListener('click',()=>{if(!readEntries().length)return;if(confirm('¿Borrar todos los registros guardados en este dispositivo?')){localStorage.removeItem(storageKey);renderEntries()}});
renderEntries();

const notebookGrid=document.querySelector('.notebook-grid');
const existingPhotos=[...notebookGrid.querySelectorAll('.notebook-item')];
const tavoPhotoNames=[
  'hojas_smalldata_0000_CamScanner-13-11-2026-16.00_pages-to-jpg-0018.png',
  'hojas_smalldata_0001_CamScanner-13-11-2026-16.00_pages-to-jpg-0017.png',
  'hojas_smalldata_0002_CamScanner-13-11-2026-16.00_pages-to-jpg-0016.png',
  'hojas_smalldata_0003_CamScanner-13-11-2026-16.00_pages-to-jpg-0015.png',
  'hojas_smalldata_0004_CamScanner-13-11-2026-16.00_pages-to-jpg-0014.png',
  'hojas_smalldata_0005_CamScanner-13-11-2026-16.00_pages-to-jpg-0013.png',
  'hojas_smalldata_0006_CamScanner-13-11-2026-16.00_pages-to-jpg-0012.png',
  'hojas_smalldata_0007_CamScanner-13-11-2026-16.00_pages-to-jpg-0011.png',
  'hojas_smalldata_0008_CamScanner-13-11-2026-16.00_pages-to-jpg-0010.png',
  'hojas_smalldata_0009_CamScanner-13-11-2026-16.00_pages-to-jpg-0009.png',
  'hojas_smalldata_0010_CamScanner-13-11-2026-16.00_pages-to-jpg-0008.png',
  'hojas_smalldata_0011_CamScanner-13-11-2026-16.00_pages-to-jpg-0007.png',
  'hojas_smalldata_0012_CamScanner-13-11-2026-16.00_pages-to-jpg-0006.png',
  'hojas_smalldata_0013_CamScanner-13-11-2026-16.00_pages-to-jpg-0005.png',
  'hojas_smalldata_0014_CamScanner-13-11-2026-16.00_pages-to-jpg-0004.png',
  'hojas_smalldata_0015_CamScanner-13-11-2026-16.00_pages-to-jpg-0003.png',
  'hojas_smalldata_0016_CamScanner-13-11-2026-16.00_pages-to-jpg-0002-copia.png',
  'hojas_smalldata_0017_CamScanner-13-11-2026-16.00_pages-to-jpg-0001.png'
];
const tavoPhotos=tavoPhotoNames.map(filename=>{
  const item=document.createElement('button');
  const src=`img/fotos%20cuaderno/tavo/${filename}`;
  item.type='button';item.className='notebook-item';item.dataset.owner='Tavo';item.dataset.src=src;
  item.setAttribute('aria-label','Nota de Tavo en su cuaderno');
  const image=document.createElement('img');image.src=src;image.alt='Nota de Tavo en su cuaderno';image.loading='lazy';
  const owner=document.createElement('span');owner.className='photo-owner';owner.textContent='Tavo';
  item.append(image,owner);
  return item;
});
const photoGroups={
  'Sofía':existingPhotos.filter(item=>item.dataset.owner==='Sofía'),
  'Koko':existingPhotos.filter(item=>item.dataset.owner==='Koko'),
  'Tavo':tavoPhotos
};
notebookGrid.replaceChildren();
const galleryOrder=Object.keys(photoGroups);
const galleryRounds=Math.max(...galleryOrder.map(owner=>photoGroups[owner].length));
for(let round=0;round<galleryRounds;round++){
  galleryOrder.forEach(owner=>{
    const item=photoGroups[owner][round];
    if(item){item.className='notebook-item';notebookGrid.append(item)}
  });
}

const notebookLightbox=document.querySelector('#notebook-lightbox');
const lightboxImage=notebookLightbox.querySelector('.lightbox-image');
const lightboxOwner=notebookLightbox.querySelector('.lightbox-owner');
document.querySelectorAll('.notebook-item').forEach(item=>item.addEventListener('click',()=>{
  const owner=item.dataset.owner;
  lightboxImage.src=item.dataset.src;
  lightboxImage.alt=`Nota de ${owner} en su cuaderno`;
  lightboxOwner.textContent=owner;
  notebookLightbox.showModal();
}));
notebookLightbox.querySelector('.lightbox-close').addEventListener('click',()=>notebookLightbox.close());
notebookLightbox.addEventListener('click',event=>{if(event.target===notebookLightbox)notebookLightbox.close()});
notebookLightbox.addEventListener('close',()=>{lightboxImage.removeAttribute('src')});
