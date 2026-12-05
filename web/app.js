const seed=[
{title:"Android smartphone",price:"120",currency:"USD",category:"Electronics",city:"Harare",country:"Zimbabwe",wa:""},
{title:"Casual sneakers",price:"35",currency:"USD",category:"Fashion",city:"Johannesburg",country:"South Africa",wa:""},
{title:"Study desk",price:"60",currency:"USD",category:"Home",city:"London",country:"United Kingdom",wa:""}
];
const key="mhw_listings_v1";
let items=JSON.parse(localStorage.getItem(key)||"null")||seed;
const el=id=>document.getElementById(id);
function render(){const q=el("search").value.toLowerCase(),c=el("country").value,k=el("category").value;
const shown=items.filter(x=>(x.title+" "+x.city+" "+x.country).toLowerCase().includes(q)&&(!c||x.country===c)&&(!k||x.category===k));
el("listings").innerHTML=shown.length?shown.map(x=>`<article class="card"><h3>${escapeHtml(x.title)}</h3><div class="price">${escapeHtml(x.price)} ${escapeHtml(x.currency)}</div><p>${escapeHtml(x.category)} · ${escapeHtml(x.city||"")} ${escapeHtml(x.country)}</p>${x.wa?`<a href="https://wa.me/${encodeURIComponent(x.wa)}">Contact seller on WhatsApp</a>`:"<span class='muted'>Seller contact not added</span>"}</article>`).join(""):"<p>No listings match your search.</p>"}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
["search","country","category"].forEach(id=>el(id).addEventListener("input",render));
el("listingForm").addEventListener("submit",e=>{e.preventDefault();items.unshift({title:el("title").value,price:el("price").value,currency:el("currency").value,category:el("newCategory").value,city:el("city").value,country:el("newCountry").value,wa:el("whatsapp").value.replace(/\D/g,"")});localStorage.setItem(key,JSON.stringify(items));e.target.reset();render();alert("Saved on this device only. It is not yet online for other users.");});
el("adForm").addEventListener("submit",e=>{e.preventDefault();alert("Thanks. This demo does not send enquiries yet.");e.target.reset();});
render();