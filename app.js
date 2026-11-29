const assets = [
  {name:'CML master logo pack', type:'Logos', meta:'SVG · PNG · 4.2 MB', preview:'logo', tag:'Logo system', mark:'CML'},
  {name:'Summer collection — hero', type:'Photography', meta:'JPG · 18.4 MB', preview:'photo', tag:'Photography', image:'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80'},
  {name:'Property opening toolkit', type:'Campaigns', meta:'ZIP · 86.1 MB', preview:'campaign', tag:'Campaign', mark:'OPEN\nHOUSE'},
  {name:'Social post templates', type:'Templates', meta:'FIG · 12.6 MB', preview:'template', tag:'Template', mark:'Social\nkit'},
  {name:'Visual identity guidelines', type:'Guidelines', meta:'PDF · 24.8 MB', preview:'guide', tag:'Guidelines', mark:'CML\nGUIDE'},
  {name:'Brand film — 30 sec', type:'Video & motion', meta:'MP4 · 104 MB', preview:'video', tag:'Video', video:true},
  {name:'CML monogram marks', type:'Logos', meta:'SVG · PNG · 2.1 MB', preview:'logo', tag:'Logo system', mark:'CM'},
  {name:'Property lifestyle set', type:'Photography', meta:'JPG · 42.3 MB', preview:'photo', tag:'Photography', image:'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=700&q=80'},
  {name:'Autumn campaign toolkit', type:'Campaigns', meta:'ZIP · 52.8 MB', preview:'campaign', tag:'Campaign', mark:'AUTUMN\nEDIT'},
];
const libraryProperties = ['Ramada Suites by Wyndham Waialoaloa Beach Fiji','CML Head Office','Wyndham Garden','Wyndham Grand'];
const getPropertyScope = () => window.cmlPropertyScope || 'CML';
const assetIsVisibleToCurrentUser = (asset) => getPropertyScope() === 'CML' || (asset.properties || libraryProperties).includes(getPropertyScope());
const propertyIsVisibleToCurrentUser = (property) => getPropertyScope() === 'CML' || property === getPropertyScope();
const grid=document.getElementById('asset-grid'), empty=document.getElementById('empty-state'), search=document.getElementById('search-input'), count=document.getElementById('asset-count'), title=document.getElementById('assets-title');
let activeCategory='All assets';
function render(){const query=search.value.toLowerCase();let filtered=assets.filter(a=>(activeCategory==='All assets'||a.type===activeCategory)&&(`${a.name} ${a.type} ${a.tag}`.toLowerCase().includes(query)));count.textContent=`${filtered.length?filtered.length*27:0} files`;grid.innerHTML=filtered.map((a,i)=>`<article class="asset-card"><div class="asset-preview ${a.preview}-bg">${a.image?`<img class="preview-photo" src="${a.image}" alt="${a.name}">`:a.video?'<div class="video-play">▶</div>':`<div class="preview-wordmark ${a.preview==='video'?'light':''}">${a.mark.replace('\n','<br>')}</div>`}${a.preview==='campaign'?'<span class="preview-label">CML COLLECTION</span>':''}</div><div class="card-info"><div class="card-top"><div><h3>${a.name}</h3><p>${a.meta}</p></div><span class="star">${i%3===0?'☆':''}</span></div><div class="card-meta"><span class="tag">${a.tag}</span><span>↗ ${[124,98,84,72,56][i%5]}</span></div></div></article>`).join('');empty.hidden=filtered.length>0}
document.querySelectorAll('.category').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.category').forEach(b=>b.classList.remove('active'));btn.classList.add('active');activeCategory=btn.dataset.category;title.textContent=activeCategory;render()}));
document.getElementById('clear-category').addEventListener('click',()=>{document.querySelector('[data-category="All assets"]').click()});search.addEventListener('input',render);
document.getElementById('sort-select').addEventListener('change',e=>{if(e.target.value==='Name A–Z')assets.sort((a,b)=>a.name.localeCompare(b.name));if(e.target.value==='Most downloaded')assets.reverse();render()});
document.querySelectorAll('.nav-item').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.nav-item').forEach(b=>b.classList.remove('active'));btn.classList.add('active');document.getElementById('breadcrumb-current').textContent=btn.textContent.trim();if(btn.dataset.view!=='library'){title.textContent=btn.textContent.trim().replace(/\d+$/,'');}}));
const modal=document.getElementById('upload-modal');document.getElementById('upload-button').addEventListener('click',()=>modal.hidden=false);document.getElementById('close-modal').addEventListener('click',()=>modal.hidden=true);modal.addEventListener('click',e=>{if(e.target===modal)modal.hidden=true});
const zone=document.getElementById('drop-zone'), input=document.getElementById('file-input');zone.addEventListener('click',()=>input.click());input.addEventListener('change',()=>{if(input.files.length)zone.querySelector('strong').textContent=`${input.files.length} file${input.files.length>1?'s':''} selected`});document.getElementById('confirm-upload').addEventListener('click',()=>{modal.hidden=true;const toast=document.getElementById('toast');toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2800)});render();
const notificationPanel=document.getElementById('notification-panel');document.getElementById('notifications-button').addEventListener('click',()=>notificationPanel.hidden=!notificationPanel.hidden);document.getElementById('close-notifications').addEventListener('click',()=>notificationPanel.hidden=true);document.addEventListener('click',e=>{if(!notificationPanel.hidden&&!notificationPanel.contains(e.target)&&!e.target.closest('#notifications-button'))notificationPanel.hidden=true});
(() => {
  let managedProperties=['Ramada Suites by Wyndham Waialoaloa Beach Fiji','CML Head Office','Wyndham Garden','Wyndham Grand'];
  let openedAssetIndex=null;
  const decorateCards=()=>document.querySelectorAll('.asset-card').forEach(card=>{if(card.querySelector('.asset-remove'))return;const name=card.querySelector('h3')?.textContent||'';const index=assets.findIndex(a=>a.name===name);card.dataset.assetIndex=index;const remove=document.createElement('button');remove.className='asset-remove';remove.type='button';remove.textContent='×';remove.title='Remove asset';remove.setAttribute('aria-label',`Remove ${name}`);card.querySelector('.asset-preview')?.appendChild(remove)});
  const observer=new MutationObserver(decorateCards);observer.observe(document.getElementById('asset-grid'),{childList:true});decorateCards();
  document.getElementById('asset-grid').addEventListener('click',e=>{const card=e.target.closest('.asset-card');if(!card)return;const index=Number(card.dataset.assetIndex);if(e.target.closest('.asset-remove')){const removed=assets.splice(index,1)[0];render();toast(`${removed.name} removed from the library`);return}const asset=assets[index];if(!asset)return;openedAssetIndex=index;document.getElementById('asset-modal-title').textContent=asset.name;document.getElementById('asset-modal-meta').textContent=`${asset.meta} · Shared with all connected properties`;document.getElementById('asset-modal-preview').className=`asset-modal-preview ${asset.preview}-bg`;document.getElementById('asset-modal-preview').innerHTML=asset.image?`<img class="preview-photo" src="${asset.image}" alt="${asset.name}">`:`<div class="preview-wordmark">${(asset.mark||'ASSET').replace('\\n','<br>')}</div>`;document.getElementById('asset-modal').hidden=false});
  document.getElementById('asset-delete').addEventListener('click',()=>{if(openedAssetIndex===null)return;const removed=assets.splice(openedAssetIndex,1)[0];document.getElementById('asset-modal').hidden=true;openedAssetIndex=null;render();toast(`${removed.name} removed from the library`)});
  const propertyModal=document.getElementById('properties-modal'), propertyList=document.getElementById('property-list');
  const renderManagedProperties=()=>{propertyList.innerHTML=managedProperties.map((p,i)=>`<div class="property-row"><span class="property-avatar">${p.slice(0,2).toUpperCase()}</span><span>${p}</span><button type="button" class="property-remove" data-managed-property="${i}">Remove</button></div>`).join('');propertyList.querySelectorAll('[data-managed-property]').forEach(btn=>btn.addEventListener('click',()=>{const removed=managedProperties.splice(Number(btn.dataset.managedProperty),1)[0];renderManagedProperties();toast(`${removed} removed`)}))};
  document.querySelector('[data-view="properties"]').addEventListener('click',()=>{renderManagedProperties();propertyModal.hidden=false});document.getElementById('close-properties').addEventListener('click',()=>propertyModal.hidden=true);propertyModal.addEventListener('click',e=>{if(e.target===propertyModal)propertyModal.hidden=true});document.getElementById('add-property').addEventListener('click',()=>{const input=document.getElementById('property-name'),name=input.value.trim();if(!name){toast('Enter a property name first');return}managedProperties.push(name);input.value='';renderManagedProperties();toast(`${name} added to the workspace`)});
  document.getElementById('confirm-upload').addEventListener('click',()=>{const input=document.getElementById('file-input');if(!input.files.length)return;const type=document.querySelector('#upload-modal select').value;Array.from(input.files).forEach(file=>assets.unshift({name:file.name,type,meta:`${file.type||'File'} · ${(file.size/1024/1024).toFixed(1)} MB`,preview:type==='Photography'?'photo':type==='Logos'?'logo':type==='Campaigns'?'campaign':type==='Templates'?'template':'guide',tag:type,mark:'NEW'}));input.value='';render();toast(`${input.files.length>1?'Assets':'Asset'} added to the library`)});
})();

// Final action cleanup after all dialog controls have been initialized.
document.getElementById('view-asset')?.remove();

// Apply property scope to every library render after the signed-in user is known.
(() => {
  const baseRender = render;
  render = () => {
    const hiddenAssets = assets.filter((asset) => !assetIsVisibleToCurrentUser(asset));
    hiddenAssets.forEach((asset) => { const index = assets.indexOf(asset); if (index >= 0) assets.splice(index, 1); });
    baseRender();
    hiddenAssets.forEach((asset) => assets.push(asset));
  };
})();

// Firebase Authentication keeps library accounts available across devices.
window.cmlFirebase = (() => {
  let app;
  const profileFromAuthUser = (authUser) => {
    try { return JSON.parse(authUser?.displayName || '{}'); } catch { return {}; }
  };
  const ensure = () => {
    if (!window.firebase || !window.CML_FIREBASE_CONFIG) return null;
    if (!app) {
      app = firebase.apps.find((candidate) => candidate.name === 'cml-brand-library') || firebase.initializeApp(window.CML_FIREBASE_CONFIG, 'cml-brand-library');
    }
    return { app, auth: app.auth(), profileFromAuthUser };
  };
  const authEmail = (username) => String(username).trim().toLowerCase().includes('@') ? String(username).trim().toLowerCase() : `${String(username).trim().toLowerCase().replace(/[^a-z0-9._-]/g, '-') }@cml-brand-library.invalid`;
  return { ensure, authEmail, profileFromAuthUser };
})();

// Prototype sign-in gate for the shared brand asset library.
(() => {
  const shell = document.querySelector('.app-shell');
  if (!shell) return;
  shell.style.display = 'none';
  document.body.insertAdjacentHTML('afterbegin', `
    <div class="login-screen" id="login-screen">
      <div class="login-topline">
        <span>Connecting to <span class="login-globe">◉</span></span>
        <strong>CML Brand Asset Library</strong>
        <small>Sign in with your account to access the Brand Asset Library</small>
      </div>
      <div class="login-backdrop">
        <form class="login-card" id="login-form">
          <img src="assets/cml-logo.png" alt="Cove Management Limited">
          <div class="login-rule"></div>
          <h1>Sign In</h1>
          <p class="login-intro">Use the username and password provided by your administrator.</p>
          <label>Username<input id="login-username" type="text" autocomplete="username" required></label>
          <label>Password<input id="login-password" type="password" autocomplete="current-password" required></label>
          <label class="login-check"><input id="login-remember" type="checkbox"> Keep me signed in</label>
          <button class="login-submit" id="login-submit" type="submit">Sign in</button>
          <p class="login-error" id="login-error" hidden>We couldn’t sign you in with those details.</p>
          <p class="login-help">Need access? Contact your Brand Asset Library administrator.</p>
        </form>
      </div>
    </div>`);

  const fallback = { name: 'Priyesh Narayan', email: 'graphics@cml.com.fj', username: 'graphics@cml.com.fj', password: 'Priyesh1994!!', role: 'Administrator', propertyScope: 'CML', status: 'Active' };
  const getUsers = () => {
    try {
      const saved = JSON.parse(localStorage.getItem('cmlLibraryUsers') || 'null');
      if (!Array.isArray(saved) || !saved.length) return [fallback];
      const admin = saved.find((user) => user.role === 'Administrator' || user.name === fallback.name || user.username === fallback.username);
      if (admin) { Object.assign(admin, fallback); saved.forEach((user) => { if (!user.propertyScope) user.propertyScope = 'CML'; }); }
      else saved.unshift({ ...fallback });
      return saved;
    } catch { return [fallback]; }
  };
  const login = document.getElementById('login-screen');
  const form = document.getElementById('login-form');
  const error = document.getElementById('login-error');
  const session = localStorage.getItem('cmlAuthSession') || sessionStorage.getItem('cmlAuthSession');
  const setupProfileMenu = () => {
    const profile = document.querySelector('.user-card');
    if (!profile || profile.dataset.menuReady) return;
    profile.dataset.menuReady = 'true';
    profile.setAttribute('role', 'button');
    profile.setAttribute('tabindex', '0');
    const user = window.cmlCurrentUser || fallback;
    const initials = String(user.name || 'User').split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();
    profile.querySelector('.avatar').textContent = initials;
    profile.querySelector('strong').textContent = user.name || user.username;
    profile.querySelector('span:not(.dots)').textContent = user.role || 'Library user';
    const toggle = () => {
      let menu = document.getElementById('profile-menu');
      if (!menu) {
        menu = document.createElement('div');
        menu.id = 'profile-menu';
        menu.className = 'profile-menu';
        menu.innerHTML = `<strong>${user.name || user.username}</strong><small>${user.propertyScope === 'CML' ? 'All properties' : user.propertyScope || 'Assigned property'}</small><button type="button" id="logout-button">Log out</button>`;
        document.body.appendChild(menu);
        menu.querySelector('#logout-button').addEventListener('click', async () => { try { await window.cmlFirebase?.ensure()?.auth.signOut(); } catch {} localStorage.removeItem('cmlAuthSession'); sessionStorage.removeItem('cmlAuthSession'); window.location.reload(); });
      }
      menu.hidden = !menu.hidden;
    };
    profile.addEventListener('click', toggle);
    profile.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); } });
  };
  const enterLibrary = () => { login.remove(); shell.style.display = ''; setupProfileMenu(); setTimeout(() => { render(); window.updateAssetCounts?.(); }, 0); };
  if (session) {
    try {
      const sessionUser = getUsers().find((item) => item.username === JSON.parse(session).username && item.status !== 'Removed');
      if (sessionUser) { window.cmlCurrentUser = sessionUser; window.cmlPropertyScope = sessionUser.propertyScope || 'CML'; window.cmlUserRole = sessionUser.role || 'Library user'; enterLibrary(); }
    } catch { /* show login when the saved session is invalid */ }
  }
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const username = document.getElementById('login-username').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;
    let user = getUsers().find((item) => String(item.username || '').toLowerCase() === username && item.password === password && item.status !== 'Removed');
    const firebaseState = window.cmlFirebase?.ensure();
    if (firebaseState) {
      try {
        let authUser;
        if (username === fallback.username.toLowerCase()) {
          if (password !== fallback.password) throw new Error('invalid-credential');
          try { authUser = (await firebaseState.auth.signInWithEmailAndPassword(fallback.email, password)).user; }
          catch (signInError) {
            if (signInError.code !== 'auth/user-not-found') throw signInError;
            authUser = (await firebaseState.auth.createUserWithEmailAndPassword(fallback.email, password)).user;
            await authUser.updateProfile({ displayName: JSON.stringify(fallback) });
          }
        } else {
          authUser = (await firebaseState.auth.signInWithEmailAndPassword(window.cmlFirebase.authEmail(username), password)).user;
        }
        const authProfile = firebaseState.profileFromAuthUser(authUser);
        user = { ...(user || {}), ...authProfile, username: authProfile.username || username, email: authProfile.email || authUser.email, uid: authUser.uid, status: 'Active' };
      } catch (firebaseError) {
        if (!user) { error.hidden = false; return; }
      }
    }
    if (!user) { error.hidden = false; return; }
    error.hidden = true;
    const storage = document.getElementById('login-remember').checked ? localStorage : sessionStorage;
    window.cmlCurrentUser = user;
    window.cmlPropertyScope = user.propertyScope || 'CML';
    window.cmlUserRole = user.role || 'Library user';
    storage.setItem('cmlAuthSession', JSON.stringify({ username: user.username, propertyScope: window.cmlPropertyScope, at: Date.now() }));
    enterLibrary();
  });
})();

// Brand Asset Library naming and workspace-wide access cleanup.
(() => {
  const brandName = document.querySelector('.brand-app-name strong');
  const brandSubtitle = document.querySelector('.brand-app-name span');
  const workspaceName = document.querySelector('.property-switcher strong');
  const title = document.querySelector('title');
  if (brandName) brandName.textContent = 'Brand Asset Library';
  if (brandSubtitle) brandSubtitle.textContent = 'Central brand workspace';
  if (workspaceName) workspaceName.textContent = 'CML Brand Asset Library';
  if (title) title.textContent = 'CML Brand Asset Library';

  document.querySelectorAll('.nav-item[data-view="shared"]').forEach((item) => item.remove());
  document.querySelectorAll('.route-action[data-route="shared"]').forEach((button) => {
    button.dataset.route = 'library';
    button.textContent = 'Browse all assets';
  });
})();

document.getElementById('view-asset')?.remove();
(() => {
  const routeProperties=['Ramada Suites by Wyndham Waialoaloa Beach Fiji','CML Head Office','Wyndham Garden','Wyndham Grand'];
  const routes={home:document.getElementById('home-view'),library:document.getElementById('app-content'),properties:document.getElementById('properties-view'),shared:document.getElementById('shared-view')};
  const renderPropertyPage=()=>{document.getElementById('property-grid').innerHTML=routeProperties.map((p,i)=>`<div class="property-tile"><span class="property-avatar">${p.slice(0,2).toUpperCase()}</span><div><strong>${p}</strong><small>Connected · ${i%2===0?'All assets shared':'Recently synced'}</small></div><button class="property-remove" type="button">Remove</button></div>`).join('')};
  const renderSharedPage=()=>{document.getElementById('shared-grid').innerHTML=assets.slice(0,6).map(a=>`<article class="asset-card"><div class="asset-preview ${a.preview}-bg">${a.image?`<img class="preview-photo" src="${a.image}" alt="${a.name}">`:`<div class="preview-wordmark">${(a.mark||'ASSET').replace('\\n','<br>')}</div>`}</div><div class="card-info"><h3>${a.name}</h3><p>${a.meta}</p><div class="card-meta"><span class="tag">Shared with all</span><span>↗</span></div></div></article>`).join('')};
  const showRoute=name=>{Object.entries(routes).forEach(([key,el])=>{el.hidden=key!==name});document.querySelectorAll('.nav-item').forEach(btn=>btn.classList.toggle('active',btn.dataset.view===name));if(name==='properties')renderPropertyPage();if(name==='shared')renderSharedPage()};
  document.querySelectorAll('.nav-item').forEach(btn=>btn.addEventListener('click',()=>{const view=btn.dataset.view;showRoute(view==='archive'?'library':view);if(view==='properties')document.getElementById('properties-modal').hidden=true}));document.querySelectorAll('.route-action').forEach(btn=>btn.addEventListener('click',()=>showRoute(btn.dataset.route)));document.getElementById('manage-properties-page').addEventListener('click',()=>{document.querySelector('[data-view="properties"]').click();document.getElementById('properties-modal').hidden=false});
  document.getElementById('close-asset').addEventListener('click',()=>document.getElementById('asset-modal').hidden=true);renderPropertyPage();renderSharedPage();
})();

// Remove the legacy shared-assets route after the route wiring has initialized.
(() => {
  const sharedView = document.getElementById('shared-view');
  if (sharedView) sharedView.remove();
  document.querySelectorAll('.nav-item[data-view="shared"]').forEach((item) => item.remove());
})();

// Archive deleted assets and let each property open its own asset collection.
(() => {
  const propertyNames = ['Ramada Suites by Wyndham Waialoaloa Beach Fiji', 'CML Head Office', 'Wyndham Garden', 'Wyndham Grand'];
  const archivedAssets = JSON.parse(localStorage.getItem('cmlArchivedAssets') || '[]');
  const archivedNames = new Set(archivedAssets.map((asset) => asset.name));
  for (let index = assets.length - 1; index >= 0; index -= 1) if (archivedNames.has(assets[index].name)) assets.splice(index, 1);
  assets.forEach((asset) => { asset.properties = [...propertyNames]; });
  const grid = document.getElementById('asset-grid');
  const propertyGrid = document.getElementById('property-grid');
  const toastMessage = (message) => { const toast = document.getElementById('toast'); toast.textContent = message; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2400); };
  window.toast = toastMessage;

  const archiveByName = (name) => {
    const index = assets.findIndex((asset) => asset.name === name);
    if (index < 0) return;
    archivedAssets.unshift({ ...assets[index], archivedAt: new Date().toLocaleDateString() });
    localStorage.setItem('cmlArchivedAssets', JSON.stringify(archivedAssets));
  };
  grid.addEventListener('click', (event) => {
    if (!event.target.closest('.asset-remove')) return;
    const card = event.target.closest('.asset-card');
    archiveByName(card?.querySelector('h3')?.textContent || '');
  }, true);
  document.getElementById('asset-delete').addEventListener('click', () => {
    archiveByName(document.getElementById('asset-modal-title').textContent);
  }, true);

  const archiveView = document.createElement('section');
  archiveView.className = 'route-page secondary-route';
  archiveView.id = 'archive-view';
  archiveView.hidden = true;
  archiveView.innerHTML = '<div class="route-heading"><div><p class="eyebrow">RECOVERY AREA</p><h1>Archive</h1><p class="subtitle">Deleted assets are kept here until they are permanently cleared.</p></div><button class="secondary-button" id="back-from-archive">Back to library</button></div><div class="shared-summary"><strong id="archive-count">0 deleted assets</strong><span>Restore or permanently clear files from the archive.</span></div><div class="asset-grid" id="archive-grid"></div><div class="empty-state" id="archive-empty"><div>□</div><h3>Archive is empty</h3><p>Removed assets will appear here.</p></div>';
  document.querySelector('main').appendChild(archiveView);
  const archiveGrid = archiveView.querySelector('#archive-grid');
  const archiveEmpty = archiveView.querySelector('#archive-empty');
  const renderArchive = () => {
    archiveView.querySelector('#archive-count').textContent = `${archivedAssets.length} deleted asset${archivedAssets.length === 1 ? '' : 's'}`;
    archiveGrid.innerHTML = archivedAssets.map((asset, index) => `<article class="asset-card"><div class="asset-preview ${asset.preview}-bg">${asset.image ? `<img class="preview-photo" src="${asset.image}" alt="${asset.name}">` : `<div class="preview-wordmark">${(asset.mark || 'ASSET').replace('\\n','<br>')}</div>`}</div><div class="card-info"><div class="card-top"><div><h3>${asset.name}</h3><p>${asset.meta}</p></div></div><div class="card-meta"><span class="tag">Deleted ${asset.archivedAt}</span><button class="text-button archive-restore" data-index="${index}">Restore</button><button class="danger-text archive-clear" data-index="${index}">Delete permanently</button></div></div></article>`).join('');
    archiveEmpty.hidden = archivedAssets.length > 0;
  };
  const showPage = (id) => {
    document.querySelectorAll('.route-page').forEach((page) => { page.hidden = page.id !== id; });
    document.querySelectorAll('.nav-item').forEach((button) => button.classList.toggle('active', button.dataset.view === (id === 'app-content' ? 'library' : id.replace('-view', ''))));
  };
  const renderPropertyAssets = (propertyName) => {
    const propertyAssets = assets.filter((asset) => assetIsVisibleToCurrentUser(asset) && (asset.properties || propertyNames).includes(propertyName));
    propertyGrid.innerHTML = `<div class="property-detail-head"><button class="secondary-button" id="back-to-properties">← All properties</button><div><p class="eyebrow">PROPERTY ASSET LIBRARY</p><h2>${propertyName}</h2><p>${propertyAssets.length} brand asset${propertyAssets.length === 1 ? '' : 's'} available to this property.</p></div></div>${propertyAssets.length ? `<div class="property-assets-grid">${propertyAssets.map((asset) => `<article class="asset-card"><div class="asset-preview ${asset.preview}-bg">${asset.image ? `<img class="preview-photo" src="${asset.image}" alt="${asset.name}">` : `<div class="preview-wordmark">${(asset.mark || 'ASSET').replace('\\n','<br>')}</div>`}</div><div class="card-info"><h3>${asset.name}</h3><p>${asset.meta}</p><div class="card-meta"><span class="tag">Available here</span></div></div></article>`).join('')}</div>` : '<div class="empty-state"><h3>No assets assigned</h3><p>Upload an asset and share it with this property.</p></div>'}`;
    propertyGrid.querySelector('#back-to-properties').addEventListener('click', renderPropertyTiles);
  };
  const renderPropertyTiles = () => {
    propertyGrid.innerHTML = propertyNames.filter(propertyIsVisibleToCurrentUser).map((name, index) => `<button class="property-tile" data-property="${name}"><span class="property-avatar">${name.slice(0, 2).toUpperCase()}</span><span><strong>${name}</strong><small>Connected · ${assets.filter((asset) => assetIsVisibleToCurrentUser(asset) && (asset.properties || propertyNames).includes(name)).length} assets available</small></span><span class="property-open">View assets →</span></button>`).join('');
  };
  propertyGrid.addEventListener('click', (event) => {
    const tile = event.target.closest('[data-property]');
    if (tile) renderPropertyAssets(tile.dataset.property);
  });

  const archiveNav = document.querySelector('.nav-item[data-view="archive"]');
  archiveNav.addEventListener('click', () => { renderArchive(); showPage('archive-view'); });
  document.getElementById('back-from-archive').addEventListener('click', () => showPage('app-content'));
  archiveGrid.addEventListener('click', (event) => {
    const restore = event.target.closest('.archive-restore');
    const clear = event.target.closest('.archive-clear');
    const index = Number((restore || clear)?.dataset.index);
    if (Number.isNaN(index)) return;
    if (restore) { const [asset] = archivedAssets.splice(index, 1); asset.properties = [...propertyNames]; assets.unshift(asset); localStorage.setItem('cmlArchivedAssets', JSON.stringify(archivedAssets)); renderArchive(); render(); toastMessage(`${asset.name} restored to the library`); }
    if (clear) { const [asset] = archivedAssets.splice(index, 1); localStorage.setItem('cmlArchivedAssets', JSON.stringify(archivedAssets)); renderArchive(); toastMessage(`${asset.name} permanently deleted`); }
  });

  document.querySelectorAll('.nav-item[data-view="properties"]').forEach((button) => button.addEventListener('click', () => { showPage('properties-view'); renderPropertyTiles(); }));
  document.querySelectorAll('.nav-item[data-view="library"], .nav-item[data-view="home"]').forEach((button) => button.addEventListener('click', () => showPage(button.dataset.view === 'home' ? 'home-view' : 'app-content')));

  let pendingUpload;
  const confirmUpload = document.getElementById('confirm-upload');
  confirmUpload.addEventListener('click', () => { pendingUpload = { names: Array.from(document.getElementById('file-input').files).map((file) => file.name), share: document.querySelector('#upload-modal select:last-of-type').value }; }, true);
  confirmUpload.addEventListener('click', () => setTimeout(() => { if (!pendingUpload) return; const assigned = pendingUpload.share === 'Head office only' ? ['CML Head Office'] : [...propertyNames]; assets.filter((asset) => pendingUpload.names.includes(asset.name)).forEach((asset) => { asset.properties = assigned; }); pendingUpload = null; }), 0);
  renderPropertyTiles();
  render();
})();

// Replace the upload form controls with an editable category and property selector.
(() => {
  const modal = document.getElementById('upload-modal');
  const formRow = modal.querySelector('.form-row');
  const propertyNames = ['Ramada Suites by Wyndham Waialoaloa Beach Fiji', 'CML Head Office', 'Wyndham Garden', 'Wyndham Grand'];
  const categoryLabel = formRow.querySelector('label:first-child');
  const propertyLabel = formRow.querySelector('label:last-child');
  categoryLabel.innerHTML = '<span>Category</span><input id="upload-category" type="text" placeholder="e.g. Seasonal campaigns" autocomplete="off">';
  propertyLabel.innerHTML = `<span>Share with properties</span><select id="upload-properties"><option value="All properties" selected>All properties</option>${propertyNames.map((name) => `<option value="${name}">${name}</option>`).join('')}</select><small>Open the dropdown to choose a property.</small>`;

  const confirmButton = document.getElementById('confirm-upload');
  confirmButton.addEventListener('click', (event) => {
    event.stopImmediatePropagation();
    const fileInput = document.getElementById('file-input');
    const files = Array.from(fileInput.files);
    if (!files.length) return;
    const category = document.getElementById('upload-category').value.trim() || 'Uncategorized';
    const selected = Array.from(document.getElementById('upload-properties').selectedOptions).map((option) => option.value);
    const assignedProperties = selected.includes('All properties') || !selected.length ? [...propertyNames] : selected;
    files.forEach((file) => assets.unshift({
      name: file.name,
      type: category,
      meta: `${file.type || 'File'} · ${(file.size / 1024 / 1024).toFixed(1)} MB`,
      preview: category.toLowerCase().includes('photo') ? 'photo' : category.toLowerCase().includes('logo') ? 'logo' : category.toLowerCase().includes('campaign') ? 'campaign' : category.toLowerCase().includes('template') ? 'template' : 'guide',
      tag: category,
      mark: 'NEW',
      isUploaded: true,
      fileUrl: URL.createObjectURL(file),
      mimeType: file.type,
      properties: assignedProperties
    }));
    fileInput.value = '';
    document.getElementById('upload-category').value = '';
    Array.from(document.getElementById('upload-properties').options).forEach((option) => { option.selected = option.value === 'All properties'; });
    modal.hidden = true;
    render();
    if (window.toast) window.toast(`${files.length > 1 ? 'Assets' : 'Asset'} added to the library`);
  }, true);
})();

// Unlimited upload messaging and per-asset share links.
(() => {
  const uploadNote = document.querySelector('#drop-zone span');
  if (uploadNote) uploadNote.textContent = 'Any file type or size supported';

  const actions = document.querySelector('.asset-detail-actions');
  if (!document.getElementById('share-asset') && actions) {
    const shareButton = document.createElement('button');
    shareButton.className = 'secondary-button';
    shareButton.id = 'share-asset';
    shareButton.textContent = 'Copy shareable link';
    actions.insertBefore(shareButton, actions.firstChild);
    shareButton.addEventListener('click', async () => {
      const assetName = document.getElementById('asset-modal-title').textContent;
      const shareUrl = `${window.location.href.split('#')[0]}#asset=${encodeURIComponent(assetName)}`;
      try { await navigator.clipboard.writeText(shareUrl); window.toast?.('Shareable link copied'); }
      catch { window.prompt('Copy this shareable link', shareUrl); }
    });
  }

  document.getElementById('asset-grid').addEventListener('click', (event) => {
    const card = event.target.closest('.asset-card');
    if (!card || event.target.closest('.asset-remove')) return;
    const assetName = card.querySelector('h3')?.textContent;
    if (!assetName) return;
    const shareButton = document.getElementById('share-asset');
    if (shareButton) shareButton.dataset.shareUrl = `${window.location.href.split('#')[0]}#asset=${encodeURIComponent(assetName)}`;
  });
})();

// Make sharing and downloading usable from the asset detail dialog.
(() => {
  const actions = document.querySelector('.asset-detail-actions');
  const assetGrid = document.getElementById('asset-grid');
  const shareLink = document.createElement('a');
  shareLink.id = 'asset-share-link';
  shareLink.className = 'secondary-button';
  shareLink.textContent = 'Open shareable link';
  shareLink.target = '_blank';
  shareLink.rel = 'noopener';
  if (actions) actions.insertBefore(shareLink, actions.firstChild);

  const updateShareLink = () => {
    const name = document.getElementById('asset-modal-title').textContent;
    shareLink.href = `${window.location.href.split('#')[0]}#asset=${encodeURIComponent(name)}`;
  };
  assetGrid.addEventListener('click', () => setTimeout(updateShareLink, 0));

  document.getElementById('asset-download').addEventListener('click', () => {
    const name = document.getElementById('asset-modal-title').textContent;
    const asset = assets.find((item) => item.name === name);
    if (!asset) return;
    const href = asset.fileUrl || asset.image || URL.createObjectURL(new Blob([`CML Brand Asset Library\n\n${asset.name}\n${asset.meta}`], { type: 'text/plain' }));
    const download = document.createElement('a');
    download.href = href;
    download.download = asset.name;
    document.body.appendChild(download);
    download.click();
    download.remove();
    if (!asset.fileUrl && !asset.image) setTimeout(() => URL.revokeObjectURL(href), 1000);
  });

  const hashName = new URLSearchParams(window.location.hash.replace(/^#/, '')).get('asset');
  if (hashName) {
    const card = Array.from(assetGrid.querySelectorAll('.asset-card')).find((item) => item.querySelector('h3')?.textContent === hashName);
    if (card) card.click();
  }
})();

// Open image assets directly in a browser image viewer.
(() => {
  const viewButton = document.getElementById('view-asset');
  if (!viewButton) return;
  viewButton.addEventListener('click', () => {
    const name = document.getElementById('asset-modal-title').textContent;
    const asset = assets.find((item) => item.name === name);
    if (!asset) return;
    const isImage = asset.image || asset.mimeType?.startsWith('image/') || /\.(avif|bmp|gif|jpe?g|png|svg|webp)$/i.test(asset.name);
    if (isImage) {
      const source = asset.fileUrl || asset.image;
      if (source) window.open(source, '_blank', 'noopener');
    }
  });
})();

// Administrator access management and persistent library state.
(() => {
  document.getElementById('view-asset')?.remove();

  const removedKey = 'cmlRemovedAssets';
  const uploadedKey = 'cmlUploadedAssets';
  const removedNames = new Set(JSON.parse(localStorage.getItem(removedKey) || '[]'));
  const savedUploads = JSON.parse(localStorage.getItem(uploadedKey) || '[]');
  for (let index = assets.length - 1; index >= 0; index -= 1) if (removedNames.has(assets[index].name)) assets.splice(index, 1);
  savedUploads.forEach((asset) => { if (!assets.some((current) => current.name === asset.name)) assets.unshift(asset); });

  const saveLibraryState = () => {
    localStorage.setItem(removedKey, JSON.stringify([...removedNames]));
    localStorage.setItem(uploadedKey, JSON.stringify(assets.filter((asset) => asset.isUploaded).map(({ fileUrl, ...asset }) => asset)));
    updateAssetCounts();
  };
  const updateAssetCounts = () => {
    const total = assets.filter(assetIsVisibleToCurrentUser).length;
    document.querySelectorAll('.stat-card').forEach((card) => { if (card.querySelector('span')?.textContent === 'Total assets') card.querySelector('strong').textContent = total; });
    document.querySelectorAll('.route-card').forEach((card) => { if (card.querySelector('span')?.textContent === 'Assets in library') card.querySelector('strong').textContent = total; });
  };
  updateAssetCounts();
  const gridObserver = new MutationObserver(() => { saveLibraryState(); });
  gridObserver.observe(document.getElementById('asset-grid'), { childList: true });
  document.getElementById('asset-grid').addEventListener('click', (event) => {
    if (!event.target.closest('.asset-remove')) return;
    const name = event.target.closest('.asset-card')?.querySelector('h3')?.textContent;
    if (name) { removedNames.add(name); setTimeout(saveLibraryState, 0); }
  }, true);
  document.getElementById('asset-delete').addEventListener('click', () => {
    removedNames.add(document.getElementById('asset-modal-title').textContent);
    setTimeout(saveLibraryState, 0);
  }, true);
  document.getElementById('archive-grid')?.addEventListener('click', (event) => {
    if (!event.target.closest('.archive-restore')) return;
    const name = event.target.closest('.asset-card')?.querySelector('h3')?.textContent;
    if (name) { removedNames.delete(name); setTimeout(saveLibraryState, 0); }
  }, true);

  const usersKey = 'cmlLibraryUsers';
  const defaultUsers = [{ name: 'Priyesh Narayan', email: 'graphics@cml.com.fj', username: 'graphics@cml.com.fj', password: 'Priyesh1994!!', role: 'Administrator', propertyScope: 'CML', status: 'Active' }];
const parsedUsers = JSON.parse(localStorage.getItem(usersKey) || 'null');
const users = Array.isArray(parsedUsers) && parsedUsers.length ? parsedUsers : [...defaultUsers];
const primaryAdmin = users.find((user) => user.role === 'Administrator' || user.name === defaultUsers[0].name || user.username === defaultUsers[0].username);
if (primaryAdmin) Object.assign(primaryAdmin, defaultUsers[0]); else users.unshift({ ...defaultUsers[0] });
users.forEach((user) => { if (!user.propertyScope) user.propertyScope = 'CML'; });
  const nav = document.querySelector('.nav-list');
  const usersNav = document.createElement('button');
  usersNav.className = 'nav-item admin-only';
  usersNav.dataset.view = 'users';
  if (window.cmlUserRole !== 'Administrator') usersNav.hidden = true;
  usersNav.innerHTML = '<span class="nav-icon">♙</span>Users';
  nav.appendChild(usersNav);
  const usersView = document.createElement('section');
  usersView.className = 'route-page secondary-route';
  usersView.id = 'users-view';
  usersView.hidden = true;
  usersView.innerHTML = '<div class="route-heading"><div><p class="eyebrow">ADMINISTRATOR ACCESS</p><h1>Users</h1><p class="subtitle">Create and remove accounts for people who need access to the Brand Asset Library.</p></div><button class="primary-button" id="add-user-button">＋ Add user</button></div><div class="user-management-card"><div class="user-management-head"><strong>Library users</strong><span id="user-count"></span></div><div id="user-list"></div></div><div class="credential-notice" id="credential-notice" hidden></div>';
  document.querySelector('main').appendChild(usersView);
  const userList = usersView.querySelector('#user-list');
  const userCount = usersView.querySelector('#user-count');
  const credentialNotice = usersView.querySelector('#credential-notice');
  const saveUsers = () => localStorage.setItem(usersKey, JSON.stringify(users));
  const renderUsers = () => {
    userCount.textContent = `${users.length} account${users.length === 1 ? '' : 's'}`;
    userList.innerHTML = users.map((user, index) => `<div class="user-row"><span class="property-avatar">${user.name.slice(0, 2).toUpperCase()}</span><div class="user-row-main"><strong>${user.name}</strong><small>${user.username} · ${user.email}</small><small class="user-scope">${user.propertyScope === 'CML' ? 'All properties · CML' : user.propertyScope}</small></div><span class="user-role">${user.role}</span>${index === 0 ? '<span class="user-status">Current administrator</span>' : `<button class="danger-text remove-user" data-index="${index}">Remove</button>`}</div>`).join('');
  };
  const showUsers = () => { document.querySelectorAll('.route-page').forEach((page) => { page.hidden = page.id !== 'users-view'; }); document.querySelectorAll('.nav-item').forEach((button) => button.classList.toggle('active', button === usersNav)); renderUsers(); };
  usersNav.addEventListener('click', showUsers);
  usersView.querySelector('#add-user-button').addEventListener('click', () => {
    credentialNotice.hidden = false;
    credentialNotice.innerHTML = '<div class="user-form"><h3>Create user account</h3><label>Full name<input id="new-user-name" type="text" placeholder="Full name"></label><label>Email address<input id="new-user-email" type="email" placeholder="name@company.com"></label><label>Username<input id="new-user-username" type="text" placeholder="username"></label><label>Access role<select id="new-user-role"><option value="Library user">Library user</option><option value="Viewer">Viewer</option><option value="Manager">Manager</option><option value="Administrator">Administrator</option></select></label><label>Property access<select id="new-user-property"><option value="CML">CML — All properties</option>${libraryProperties.map((property) => `<option value="${property}">${property}</option>`).join("")}</select><small class="field-hint">CML users can access every property. Property users only see their assigned property materials.</small></label><div class="user-form-actions"><button class="primary-button" id="create-user">Create account</button><button class="secondary-button" id="cancel-user">Cancel</button></div></div>';
    document.getElementById('new-user-property').innerHTML = `<option value="CML">CML — All properties</option>${libraryProperties.map((property) => `<option value="${property}">${property}</option>`).join('')}`;
    document.getElementById('cancel-user').addEventListener('click', () => { credentialNotice.hidden = true; });
    document.getElementById('create-user').addEventListener('click', async () => {
      const name = document.getElementById('new-user-name').value.trim();
      const email = document.getElementById('new-user-email').value.trim();
      const username = document.getElementById('new-user-username').value.trim();
      const role = document.getElementById('new-user-role').value;
      const propertyScope = document.getElementById('new-user-property').value;
      if (!name || !email || !username) { window.toast?.('Complete all user fields first'); return; }
      const password = `CML-${Math.random().toString(36).slice(2, 8).toUpperCase()}!`;
      const profile = { name, email, username, role, propertyScope, status: 'Active' };
      const firebaseState = window.cmlFirebase?.ensure();
      if (firebaseState) {
        try {
          const provisioningApp = firebase.apps.find((candidate) => candidate.name === 'cml-user-provisioning') || firebase.initializeApp(window.CML_FIREBASE_CONFIG, 'cml-user-provisioning');
          const provisioningAuth = provisioningApp.auth();
          const created = await provisioningAuth.createUserWithEmailAndPassword(window.cmlFirebase.authEmail(username), password);
          await created.user.updateProfile({ displayName: JSON.stringify(profile) });
          await provisioningAuth.signOut();
        } catch (firebaseError) {
          if (firebaseError.code === 'auth/email-already-in-use') { window.toast?.('That username already exists in Firebase'); return; }
          window.toast?.('Firebase account creation failed; check the Firebase project setup');
          return;
        }
      }
      users.push({ ...profile, password });
      saveUsers();
      const subject = encodeURIComponent('Your CML Brand Asset Library access');
      const accessLabel = propertyScope === 'CML' ? 'All properties (CML)' : propertyScope;
      const loginUrl = 'https://graphics-lgtm.github.io/cml-brand-asset-library/';
      const body = encodeURIComponent(`Hello ${name},\n\nYour Brand Asset Library account has been created.\n\nLogin link: ${loginUrl}\nUsername: ${username}\nTemporary password: ${password}\nAccess role: ${role}\nProperty access: ${accessLabel}\n\nPlease sign in and change your password.`);
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${subject}&body=${body}`;
      credentialNotice.innerHTML = `<div class="credential-success"><strong>${name} was added.</strong><p>${role} access for ${accessLabel} is ready. Open Gmail to send the credentials to ${email}.</p><a class="primary-button" href="${gmailUrl}" target="_blank" rel="noopener">Email credentials with Gmail</a><button class="secondary-button" id="close-credential-notice">Done</button></div>`;
      document.getElementById('close-credential-notice').addEventListener('click', () => { credentialNotice.hidden = true; });
      renderUsers();
    });
  });
  userList.addEventListener('click', (event) => { const button = event.target.closest('.remove-user'); if (!button) return; users.splice(Number(button.dataset.index), 1); saveUsers(); renderUsers(); window.toast?.('User removed from the library'); });
  renderUsers();
})();

// Keep the asset detail actions focused on viewing, downloading, and removal.
(() => {
  const actions = document.querySelector('.asset-detail-actions');
  document.getElementById('asset-share-link')?.remove();
  document.getElementById('share-asset')?.remove();
  if (!actions || document.getElementById('view-asset')) return;
  const viewButton = document.createElement('button');
  viewButton.className = 'secondary-button';
  viewButton.id = 'view-asset';
  viewButton.textContent = 'View asset';
  viewButton.addEventListener('click', () => document.getElementById('asset-modal-preview').scrollIntoView({ behavior: 'smooth', block: 'center' }));
  actions.insertBefore(viewButton, actions.firstChild);
})();

(() => {
  const viewButton = document.getElementById('view-asset');
  if (!viewButton) return;
  viewButton.addEventListener('click', () => {
    const name = document.getElementById('asset-modal-title').textContent;
    const asset = assets.find((item) => item.name === name);
    if (!asset) return;
    const isImage = asset.image || asset.mimeType?.startsWith('image/') || /\.(avif|bmp|gif|jpe?g|png|svg|webp)$/i.test(asset.name);
    const source = asset.fileUrl || asset.image;
    if (isImage && source) window.open(source, '_blank', 'noopener');
  });
})();

document.getElementById('view-asset')?.remove();
