const recipes = [
  {id:1,title:'Паста с томатами',category:'dinner',time:20,tag:'быстро и просто',photo:'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=85',ingredients:['Макароны','Помидоры','Чеснок','Сыр','Растительное масло'],steps:['Поставьте воду для макарон и добавьте щепотку соли.','Нарежьте помидоры и мелко порубите чеснок.','Обжарьте чеснок 30 секунд, добавьте томаты и тушите 7 минут.','Смешайте соус с готовыми макаронами, посыпьте сыром.']},
  {id:2,title:'Яйца по-деревенски',category:'breakfast',time:12,tag:'из 4 ингредиентов',photo:'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85',ingredients:['Яйца','Помидоры','Сыр','Сливочное масло'],steps:['Разогрейте сковороду на среднем огне.','Растопите маленький кусочек сливочного масла.','Разбейте яйца и готовьте до нужной плотности белка.','Добавьте ломтики помидоров и сыр, накройте крышкой на минуту.']},
  {id:3,title:'Крем-суп из овощей',category:'lunch',time:30,tag:'согревает',photo:'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=85',ingredients:['Картофель','Морковь','Лук репчатый','Сливочное масло','Сметана'],steps:['Нарежьте овощи одинаковыми небольшими кусочками.','Обжарьте лук в масле до прозрачности.','Добавьте остальные овощи, залейте водой и варите 20 минут.','Измельчите блендером, добавьте сметану и соль.']},
  {id:4,title:'Лавандовый кекс',category:'dessert',time:45,tag:'для уютного вечера',photo:'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=85',ingredients:['Мука','Яйца','Сахар','Сливочное масло','Молоко'],steps:['Взбейте мягкое масло с сахаром.','По одному добавьте яйца, затем молоко.','Введите муку и аккуратно перемешайте.','Выпекайте при 180°C около 30 минут.']},
  {id:5,title:'Тёплый салат с фасолью',category:'lunch',time:15,tag:'сытно и бюджетно',photo:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85',ingredients:['Фасоль консервированная','Помидоры','Лук репчатый','Зелень','Растительное масло'],steps:['Промойте фасоль под прохладной водой.','Нарежьте помидоры и лук.','Смешайте овощи с фасолью и зеленью.','Заправьте маслом, добавьте соль и перец.']}
];
let pantry = [
  {name:'Картофель',checked:true},{name:'Лук репчатый',checked:true},{name:'Чеснок',checked:true},{name:'Морковь',checked:true},{name:'Яйца',checked:true},{name:'Макароны',checked:true},{name:'Рис',checked:true},{name:'Сливочное масло',checked:true},{name:'Помидоры',checked:false},{name:'Сыр',checked:false},{name:'Молоко',checked:false},{name:'Зелень',checked:false}
];
let shopping = ['Помидоры','Сыр','Молоко','Зелень'];
let favorites = new Set();
let activeFilter = 'all';
const grid = document.querySelector('#recipeGrid');
const productList = document.querySelector('#productList');
const shoppingList = document.querySelector('#shoppingList');
const dialog = document.querySelector('#recipeDialog');
const categoryFilter = document.querySelector('#categoryFilter');

function renderRecipes(){
  const shown = recipes.filter(r => activeFilter==='all' || (activeFilter==='quick'&&r.time<=30) || (activeFilter==='ovenless'&&r.id!==4) || (activeFilter==='budget'&&[2,3,5].includes(r.id)) || r.category===activeFilter);
  grid.innerHTML = shown.map(r => `<article class="recipe-card"><div class="recipe-image"><img src="${r.photo}" alt="${r.title}" loading="lazy"></div><div class="recipe-content"><div class="recipe-meta"><span>◷ ${r.time} мин.</span><span>${r.tag}</span></div><h3>${r.title}</h3><p>${r.ingredients.slice(0,3).join(' · ')}</p><div class="card-actions"><button class="small-button" data-open="${r.id}">Смотреть рецепт →</button><button class="favorite ${favorites.has(r.id)?'active':''}" data-favorite="${r.id}" aria-label="В избранное">${favorites.has(r.id)?'♥':'♡'}</button></div></div></article>`).join('');
}
function renderPantry(){
  productList.innerHTML = pantry.map((p,i)=>`<label class="product-item ${p.checked?'':'off'}"><input type="checkbox" ${p.checked?'checked':''} data-pantry="${i}"><span>${p.name}</span></label>`).join('');
  const available = recipes.filter(r=>r.ingredients.filter(i=>pantry.some(p=>p.name===i&&p.checked)).length>=r.ingredients.length-2).length;
  document.querySelector('#matchCount').textContent=`${available} ${available===1?'рецепт':'рецепта'}`;
}
function renderShopping(){shoppingList.innerHTML=shopping.map((p,i)=>`<label class="shopping-item"><input type="checkbox" data-shop="${i}"><span>${p}</span></label>`).join('');}
function openRecipe(id){const r=recipes.find(x=>x.id===id); const have=i=>pantry.some(p=>p.name===i&&p.checked); document.querySelector('#dialogContent').innerHTML=`<div class="dialog-hero"><p class="eyebrow">${r.time} минут · ${r.tag}</p><h2>${r.title}</h2><p>Понятный рецепт для первого уверенного блюда.</p></div><div class="dialog-body"><h3>Ингредиенты</h3>${r.ingredients.map(i=>`<div class="ingredient-line"><span>${i}</span><span>${have(i)?'✓ есть дома':'нужно купить'}</span></div>`).join('')}<button class="button primary" id="addMissing">Добавить недостающее</button><h3>Готовим по шагам</h3>${r.steps.map((s,i)=>`<div class="step"><span class="step-number">${i+1}</span><span>${s}</span></div>`).join('')}</div>`;dialog.showModal();document.querySelector('#addMissing').onclick=()=>{r.ingredients.filter(i=>!have(i)&&!shopping.includes(i)).forEach(i=>shopping.push(i));renderShopping();dialog.close();document.querySelector('#shopping').scrollIntoView({behavior:'smooth'});};}

document.addEventListener('click',e=>{const open=e.target.closest('[data-open]');const fav=e.target.closest('[data-favorite]');if(open)openRecipe(+open.dataset.open);if(fav){const id=+fav.dataset.favorite;favorites.has(id)?favorites.delete(id):favorites.add(id);document.querySelector('#favoritesCount').textContent=favorites.size;renderRecipes();}if(e.target.classList.contains('dialog-close'))e.target.closest('dialog').close();});
document.querySelectorAll('.quick-filters button').forEach(b=>b.onclick=()=>{activeFilter=b.dataset.filter;document.querySelectorAll('.quick-filters button').forEach(x=>x.classList.toggle('active',x===b));renderRecipes();document.querySelector('#recipes').scrollIntoView({behavior:'smooth'});});
categoryFilter.onchange=e=>{activeFilter=e.target.value;document.querySelectorAll('.quick-filters button').forEach(x=>x.classList.remove('active'));renderRecipes();};
productList.addEventListener('change',e=>{if(e.target.dataset.pantry!==undefined){pantry[e.target.dataset.pantry].checked=e.target.checked;renderPantry();}});
shoppingList.addEventListener('change',e=>{if(e.target.dataset.shop!==undefined){e.target.closest('.shopping-item').classList.toggle('done',e.target.checked);}});
const productDialog=document.querySelector('#productDialog');document.querySelector('#addProductButton').onclick=()=>productDialog.showModal();document.querySelector('#productForm').onsubmit=e=>{e.preventDefault();pantry.push({name:document.querySelector('#newProduct').value.trim(),checked:true});e.target.reset();productDialog.close();renderPantry();};
const shoppingDialog=document.querySelector('#shoppingDialog');document.querySelector('#addShoppingButton').onclick=()=>shoppingDialog.showModal();document.querySelector('#shoppingForm').onsubmit=e=>{e.preventDefault();const item=document.querySelector('#newShoppingProduct').value.trim();if(item&&!shopping.includes(item))shopping.push(item);e.target.reset();shoppingDialog.close();renderShopping();};
renderRecipes();renderPantry();renderShopping();
