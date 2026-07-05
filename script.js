const books=[
{id:1,title:"The Midnight Library",author:"Matt Haig",category:"Fiction",image:"book-midnight-library",rating:4.5,price:599,description:"Between life and death there is a library, and within that library, the shelves go on forever."},
{id:2,title:"Atomic Habits",author:"James Clear",category:"Self-Help",image:"book-atomic-habits",rating:4.8,price:449,description:"An easy and proven way to build good habits and break bad ones."},
{id:3,title:"Project Hail Mary",author:"Andy Weir",category:"Sci-Fi",image:"book-project-hail-mary",rating:4.7,price:699,description:"A lone astronaut must save the earth from disaster in this propulsive interstellar voyage."},
{id:4,title:"The Psychology of Money",author:"Morgan Housel",category:"Finance",image:"book-psychology-money",rating:4.6,price:399,description:"Timeless lessons on wealth, greed, and happiness."},
{id:5,title:"Dune",author:"Frank Herbert",category:"Sci-Fi",image:"book-dune",rating:4.4,price:549,description:"A stunning blend of adventure and mysticism, environmentalism and politics."},
{id:6,title:"Educated",author:"Tara Westover",category:"Memoir",image:"book-educated",rating:4.5,price:479,description:"A memoir about a young girl who leaves her survivalist family and goes on to earn a PhD."},
{id:7,title:"The Alchemist",author:"Paulo Coelho",category:"Fiction",image:"book-alchemist",rating:4.3,price:299,description:"A magical fable about following your dream."},
{id:8,title:"Sapiens",author:"Yuval Noah Harari",category:"History",image:"book-sapiens",rating:4.6,price:649,description:"A brief history of humankind."},
{id:9,title:"Think and Grow Rich",author:"Napoleon Hill",category:"Self-Help",image:"book-think-grow-rich",rating:4.2,price:249,description:"The landmark bestseller on the philosophy of personal achievement."},
{id:10,title:"1984",author:"George Orwell",category:"Fiction",image:"book-1984",rating:4.7,price:349,description:"A dystopian social science fiction novel and cautionary tale."},
{id:11,title:"The Great Gatsby",author:"F. Scott Fitzgerald",category:"Classic",image:"book-great-gatsby",rating:4.3,price:279,description:"The story of the mysteriously wealthy Jay Gatsby."},
{id:12,title:"Deep Work",author:"Cal Newport",category:"Self-Help",image:"book-deep-work",rating:4.5,price:499,description:"Rules for focused success in a distracted world."},
{id:13,title:"The Subtle Art",author:"Mark Manson",category:"Self-Help",image:"book-subtle-art",rating:4.1,price:399,description:"A counterintuitive approach to living a good life."},
{id:14,title:"Becoming",author:"Michelle Obama",category:"Memoir",image:"book-becoming",rating:4.6,price:599,description:"An intimate and inspiring memoir by the former First Lady."},
{id:15,title:"The Hobbit",author:"J.R.R. Tolkien",category:"Fantasy",image:"book-hobbit",rating:4.7,price:449,description:"A fantasy novel and children's book about the adventures of Bilbo Baggins."},
{id:16,title:"Rich Dad Poor Dad",author:"Robert Kiyosaki",category:"Finance",image:"book-rich-dad",rating:4.3,price:349,description:"What the rich teach their kids about money that the poor and middle class do not."},
{id:17,title:"The Catcher in the Rye",author:"J.D. Salinger",category:"Classic",image:"book-catcher-rye",rating:4.0,price:299,description:"A novel about teenage angst and alienation."},
{id:18,title:"Thinking, Fast and Slow",author:"Daniel Kahneman",category:"Psychology",image:"book-thinking-fast-slow",rating:4.5,price:549,description:"How two systems drive the way we think."},
{id:19,title:"The Power of Now",author:"Eckhart Tolle",category:"Self-Help",image:"book-power-of-now",rating:4.4,price:379,description:"A guide to spiritual enlightenment."},
{id:20,title:"Gone Girl",author:"Gillian Flynn",category:"Thriller",image:"book-gone-girl",rating:4.2,price:429,description:"A thriller that questions marriage and media."},
{id:21,title:"The Silent Patient",author:"Alex Michaelides",category:"Thriller",image:"book-silent-patient",rating:4.3,price:459,description:"A woman shoots her husband and then never speaks again."},
{id:22,title:"Ikigai",author:"Héctor García",category:"Self-Help",image:"book-ikigai",rating:4.4,price:329,description:"The Japanese secret to a long and happy life."},
{id:23,title:"The Book Thief",author:"Markus Zusak",category:"Fiction",image:"book-book-thief",rating:4.6,price:399,description:"A novel set in Nazi Germany narrated by Death."},
{id:24,title:"Homo Deus",author:"Yuval Noah Harari",category:"History",image:"book-homo-deus",rating:4.4,price:599,description:"A brief history of tomorrow."},
{id:25,title:"To Kill a Mockingbird",author:"Harper Lee",category:"Classic",image:"book-mockingbird",rating:4.8,price:329,description:"A novel about racial injustice in the Deep South."},
{id:26,title:"The 48 Laws of Power",author:"Robert Greene",category:"Self-Help",image:"book-48-laws",rating:4.3,price:549,description:"Distilled wisdom on the dynamics of power."},
{id:27,title:"A Brief History of Time",author:"Stephen Hawking",category:"Science",image:"book-brief-history-time",rating:4.5,price:449,description:"From the Big Bang to black holes."},
{id:28,title:"The Kite Runner",author:"Khaled Hosseini",category:"Fiction",image:"book-kite-runner",rating:4.6,price:399,description:"A story of friendship, betrayal, and redemption."},
{id:29,title:"Man's Search for Meaning",author:"Viktor Frankl",category:"Psychology",image:"book-mans-search",rating:4.7,price:299,description:"A psychiatrist's experience in Nazi death camps and its lessons."},
{id:30,title:"The Art of War",author:"Sun Tzu",category:"Philosophy",image:"book-art-of-war",rating:4.2,price:199,description:"An ancient Chinese military treatise on strategy."},
{id:31,title:"Brave New World",author:"Aldous Huxley",category:"Sci-Fi",image:"book-brave-new-world",rating:4.3,price:349,description:"A dystopian novel set in a futuristic World State."},
{id:32,title:"The Lean Startup",author:"Eric Ries",category:"Business",image:"book-lean-startup",rating:4.4,price:499,description:"How today's entrepreneurs use continuous innovation."}
];

const categories=["Fiction","Self-Help","Sci-Fi","Finance","Memoir","Classic","Fantasy","Thriller","Psychology","History","Science","Philosophy","Business"];

// STATE
let cart=JSON.parse(localStorage.getItem('bk_cart')||'[]');
let wishlist=JSON.parse(localStorage.getItem('bk_wish')||'[]');
let darkMode=localStorage.getItem('bk_theme')==='dark';

if(darkMode)document.documentElement.classList.add('dark');

function saveCart(){localStorage.setItem('bk_cart',JSON.stringify(cart));updateBadges()}
function saveWish(){localStorage.setItem('bk_wish',JSON.stringify(wishlist));updateBadges()}
function updateBadges(){
const cc=document.querySelector('.cart-count'),wc=document.querySelector('.wishlist-count');
const total=cart.reduce((s,i)=>s+i.qty,0);
if(cc){cc.textContent=total;cc.style.display=total?'flex':'none'}
if(wc){wc.textContent=wishlist.length;wc.style.display=wishlist.length?'flex':'none'}
}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2500)}
function addToCart(id){
const ex=cart.find(i=>i.id===id);
if(ex)ex.qty++;else cart.push({id,qty:1});
saveCart();toast('Added to cart!')
}
function addToWish(id){
if(!wishlist.includes(id)){wishlist.push(id);saveWish();toast('Added to wishlist!')}
else{toast('Already in wishlist')}
}
function toggleTheme(){
darkMode=!darkMode;document.documentElement.classList.toggle('dark');
localStorage.setItem('bk_theme',darkMode?'dark':'light');
document.querySelector('.theme-icon').setAttribute('data-lucide',darkMode?'moon':'sun');
lucide.createIcons()
}
function toggleMobile(){document.getElementById('mobileMenu').classList.toggle('open')}
function closeMobile(){document.getElementById('mobileMenu').classList.remove('open')}

// ROUTER
function getHash(){return(location.hash||'#home').split('/')[0].replace('#','')}
function getParam(){const p=location.hash.split('/');return p[1]||null}

function route(){
const page=getHash();
const app=document.getElementById('app');
window.scrollTo(0,0);
switch(page){
case'home':app.innerHTML=renderHome();break;
case'books':app.innerHTML=renderBooks();initBookFilters();break;
case'book':app.innerHTML=renderDetail(getParam());break;
case'cart':app.innerHTML=renderCart();break;
case'wishlist':app.innerHTML=renderWishlist();break;
case'profile':app.innerHTML=renderProfile();break;
case'about':app.innerHTML=renderAbout();break;
case'contact':app.innerHTML=renderContact();break;
default:app.innerHTML=render404()
}
app.innerHTML+=renderFooter();
lucide.createIcons();
observeFadeIns();
}

function stars(r){return '★'.repeat(Math.floor(r))+(r%1?'½':'')+'☆'.repeat(5-Math.ceil(r))}
function bookCard(b){
return`<div class="book-card fade-in"><img data-template-id="${b.image}" class="canva-image" alt="${b.title}" loading="lazy"><div class="book-card-body"><span style="font-size:.7rem;background:var(--accent);color:#fff;padding:2px 8px;border-radius:4px">${b.category}</span><h4><a href="#book/${b.id}">${b.title}</a></h4><p class="author">${b.author}</p><p class="rating">${stars(b.rating)} ${b.rating}</p><p class="price">₹${b.price}</p><div class="book-card-actions"><button class="btn-cart" onclick="addToCart(${b.id})">Add to Cart</button><button class="btn-quick" onclick="location.hash='#book/${b.id}'">View</button></div></div></div>`
}

// PAGES
function renderHome(){
const featured=books.slice(0,4);
const best=books.filter(b=>b.rating>=4.5).slice(0,4);
const newArr=books.slice(-4).reverse();
return`
<section class="hero"><div class="hero-bg"></div><div class="hero-overlay"></div>
<div class="hero-content fade-in"><h1>Discover Your Next Great Read</h1>
            <p>Explore thousands of books from world-class authors.</p>
            <br>
            <a href="#books" class="btn btn-primary">Browse Collection</a></div></section>
<section class="section"><div class="container"><h2 class="section-title fade-in">Featured Books</h2><div class="book-grid">${featured.map(bookCard).join('')}</div></div></section>
<section class="section" style="background:var(--surface)"><div class="container"><h2 class="section-title fade-in">Best Sellers</h2><div class="book-grid">${best.map(bookCard).join('')}</div></div></section>
<section class="section"><div class="container"><h2 class="section-title fade-in">New Arrivals</h2><div class="book-grid">${newArr.map(bookCard).join('')}</div></div></section>
<section class="section" style="background:var(--surface)"><div class="container"><h2 class="section-title fade-in">Categories</h2><div class="cat-grid">${categories.slice(0,8).map(c=>`<a href="#books" class="cat-card fade-in" onclick="sessionStorage.setItem('bk_cat','${c}')"><div class="emoji">📚</div><p>${c}</p></a>`).join('')}</div></div></section>
<section class="section"><div class="container"><h2 class="section-title fade-in">What Readers Say</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:20px">
<div class="review-card fade-in"><div class="stars">★★★★★</div><p>"Amazing selection and fast delivery!"</p><strong>— Priya S.</strong></div>
<div class="review-card fade-in"><div class="stars">★★★★★</div><p>"My go-to bookstore. Love the recommendations."</p><strong>— Arjun K.</strong></div>
<div class="review-card fade-in"><div class="stars">★★★★☆</div><p>"Great prices on bestsellers."</p><strong>— Meera R.</strong></div>
</div></div></section>
<section class="section"><div class="container"><div class="newsletter fade-in"><h2 style="font-family:'Playfair Display',serif;font-size:1.8rem;margin-bottom:8px">Stay Updated</h2><p style="margin-bottom:20px;opacity:.9">Subscribe for new releases and exclusive offers</p><form onsubmit="event.preventDefault();toast('Subscribed successfully!');this.reset()"><input type="email" placeholder="Your email address" required><button type="submit">Subscribe</button></form></div></div></section>`
}

function renderBooks(){
return`<div class="container" style="margin-top:80px;padding-top:30px">
<h2 class="section-title fade-in">All Books</h2>
<div class="filters fade-in">
<input type="text" id="searchInput" placeholder="Search books..." oninput="filterBooks()">
<select id="catFilter" onchange="filterBooks()"><option value="">All Categories</option>${categories.map(c=>`<option>${c}</option>`).join('')}</select>
<select id="priceFilter" onchange="filterBooks()"><option value="">All Prices</option><option value="0-300">Under ₹300</option><option value="300-500">₹300 - ₹500</option><option value="500-999">Above ₹500</option></select>
<select id="sortFilter" onchange="filterBooks()"><option value="">Sort By</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option><option value="rating">Highest Rated</option></select>
</div>
<div class="book-grid" id="bookGrid">${books.map(bookCard).join('')}</div></div>`
}
function initBookFilters(){
const saved=sessionStorage.getItem('bk_cat');
if(saved){document.getElementById('catFilter').value=saved;sessionStorage.removeItem('bk_cat');filterBooks()}
}
function filterBooks(){
const q=document.getElementById('searchInput').value.toLowerCase();
const cat=document.getElementById('catFilter').value;
const price=document.getElementById('priceFilter').value;
const sort=document.getElementById('sortFilter').value;
let filtered=books.filter(b=>{
const matchQ=b.title.toLowerCase().includes(q)||b.author.toLowerCase().includes(q);
const matchCat=!cat||b.category===cat;
let matchPrice=true;
if(price){const[min,max]=price.split('-').map(Number);matchPrice=b.price>=min&&b.price<=max}
return matchQ&&matchCat&&matchPrice
});
if(sort==='price-asc')filtered.sort((a,b)=>a.price-b.price);
if(sort==='price-desc')filtered.sort((a,b)=>b.price-a.price);
if(sort==='rating')filtered.sort((a,b)=>b.rating-a.rating);
document.getElementById('bookGrid').innerHTML=filtered.length?filtered.map(bookCard).join(''):'<p style="grid-column:1/-1;text-align:center;color:var(--text-secondary)">No books found.</p>';
lucide.createIcons();observeFadeIns()
}

function renderDetail(id){
const b=books.find(x=>x.id==id);
if(!b)return render404();
const related=books.filter(x=>x.category===b.category&&x.id!==b.id).slice(0,4);
return`<div class="container"><div class="detail-wrap fade-in">
<div class="detail-img"><img data-template-id="${b.image}" class="canva-image" alt="${b.title}"></div>
<div class="detail-info"><span style="font-size:.8rem;background:var(--accent);color:#fff;padding:3px 10px;border-radius:4px">${b.category}</span><h1>${b.title}</h1><p class="author">by ${b.author}</p><p class="rating" style="color:#f59e0b;margin:8px 0">${stars(b.rating)} ${b.rating}/5</p><p class="desc">${b.description}</p><p style="font-size:1.8rem;font-weight:700;color:var(--accent)">₹${b.price}</p>
<div class="qty-control"><button onclick="changeQty(-1)">−</button><span id="qty">1</span><button onclick="changeQty(1)">+</button></div>
<div style="display:flex;gap:12px;flex-wrap:wrap"><button class="btn btn-primary" onclick="addToCartQty(${b.id})">Add to Cart</button><button class="btn btn-outline" onclick="addToCart(${b.id});location.hash='#cart'">Buy Now</button><button class="btn btn-outline" onclick="addToWish(${b.id})"><i data-lucide="heart" style="width:16px"></i></button></div>
</div></div>
${related.length?`<section class="section"><h2 class="section-title fade-in">Related Books</h2><div class="book-grid">${related.map(bookCard).join('')}</div></section>`:''}</div>`
}
function changeQty(d){const el=document.getElementById('qty');let v=Math.max(1,+el.textContent+d);el.textContent=v}
function addToCartQty(id){const q=+(document.getElementById('qty')?.textContent||1);const ex=cart.find(i=>i.id===id);if(ex)ex.qty+=q;else cart.push({id,qty:q});saveCart();toast('Added to cart!')}

function renderCart(){
if(!cart.length)return`<div class="container" style="margin-top:100px;text-align:center"><h2>Your cart is empty</h2><a href="#books" class="btn btn-primary" style="margin-top:20px">Browse Books</a></div>`;
const items=cart.map(ci=>{const b=books.find(x=>x.id===ci.id);return{...b,...ci}});
const total=items.reduce((s,i)=>s+i.price*i.qty,0);
return`<div class="container" style="margin-top:80px;padding-top:30px"><h2 class="section-title">Shopping Cart</h2>
<div style="display:grid;grid-template-columns:2fr 1fr;gap:30px;align-items:start">
<div>${items.map(i=>`<div class="cart-item fade-in"><img data-template-id="${i.image}" class="canva-image" alt="${i.title}"><div style="flex:1"><h4>${i.title}</h4><p style="color:var(--text-secondary);font-size:.85rem">${i.author}</p><p style="color:var(--accent);font-weight:700">₹${i.price}</p></div><div class="qty-control"><button onclick="updateCart(${i.id},-1)">−</button><span>${i.qty}</span><button onclick="updateCart(${i.id},1)">+</button></div><button onclick="removeCart(${i.id})" style="background:none;border:none;cursor:pointer;color:var(--text-secondary)"><i data-lucide="trash-2" style="width:18px"></i></button></div>`).join('')}</div>
<div class="cart-summary fade-in"><h3 style="margin-bottom:16px">Order Summary</h3><div style="display:flex;justify-content:space-between;margin-bottom:8px"><span>Subtotal</span><span>₹${total}</span></div><div style="display:flex;justify-content:space-between;margin-bottom:8px"><span>Shipping</span><span>Free</span></div><hr style="border-color:var(--border);margin:12px 0"><div style="display:flex;justify-content:space-between;font-size:1.2rem;font-weight:700"><span>Total</span><span style="color:var(--accent)">₹${total}</span></div><button class="btn btn-primary" style="width:100%;margin-top:20px;justify-content:center" onclick="toast('Order placed successfully!');cart=[];saveCart();route()">Checkout</button></div>
</div></div>`
}
function updateCart(id,d){const i=cart.find(x=>x.id===id);if(i){i.qty+=d;if(i.qty<1)cart=cart.filter(x=>x.id!==id)}saveCart();route()}
function removeCart(id){cart=cart.filter(x=>x.id!==id);saveCart();route();toast('Removed from cart')}

function renderWishlist(){
if(!wishlist.length)return`<div class="container" style="margin-top:100px;text-align:center"><h2>Your wishlist is empty</h2><a href="#books" class="btn btn-primary" style="margin-top:20px">Browse Books</a></div>`;
const items=wishlist.map(id=>books.find(b=>b.id===id)).filter(Boolean);
return`<div class="container" style="margin-top:80px;padding-top:30px"><h2 class="section-title">My Wishlist</h2><div class="book-grid">${items.map(b=>`<div class="book-card fade-in"><img data-template-id="${b.image}" class="canva-image" alt="${b.title}" loading="lazy"><div class="book-card-body"><h4>${b.title}</h4><p class="author">${b.author}</p><p class="price">₹${b.price}</p><div class="book-card-actions"><button class="btn-cart" onclick="addToCart(${b.id});removeWish(${b.id})">Move to Cart</button><button class="btn-quick" onclick="removeWish(${b.id})">Remove</button></div></div></div>`).join('')}</div></div>`
}
function removeWish(id){wishlist=wishlist.filter(x=>x!==id);saveWish();route();toast('Removed from wishlist')}

function renderProfile(){
return`<div class="container" style="margin-top:80px;padding-top:30px"><h2 class="section-title">My Profile</h2>
<div style="display:grid;grid-template-columns:1fr 2fr;gap:30px">
<div class="profile-card fade-in"><div class="avatar">A</div><h3>Amit Kumar</h3><p style="color:var(--text-secondary)">amit@example.com</p><p style="color:var(--text-secondary);font-size:.85rem">Member since Jan 2024</p></div>
<div><div class="fade-in" style="background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:24px;margin-bottom:20px"><h3 style="margin-bottom:16px">Recent Orders</h3>
<div style="display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--border)"><span>Order #1042</span><span style="color:var(--accent)">Delivered</span></div>
<div style="display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--border)"><span>Order #1038</span><span style="color:#f59e0b">In Transit</span></div>
<div style="display:flex;justify-content:space-between;padding:12px 0"><span>Order #1025</span><span style="color:var(--accent)">Delivered</span></div>
</div>
<div class="fade-in" style="background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:24px"><h3 style="margin-bottom:16px">Settings</h3>
<button class="btn btn-outline" style="margin-right:8px;margin-bottom:8px" onclick="toggleTheme()">Toggle Theme</button>
<button class="btn btn-outline" onclick="cart=[];wishlist=[];saveCart();saveWish();toast('Data cleared');route()">Clear All Data</button>
</div></div></div></div>`
}

function renderAbout(){
return`<div class="container" style="margin-top:80px;padding-top:30px">
<h2 class="section-title fade-in">About PageTurner</h2>
<div class="fade-in" style="max-width:700px;margin:0 auto 40px;text-align:center;color:var(--text-secondary);line-height:1.8"><p>Founded in 2020, PageTurner is India's beloved independent online bookstore. We believe every book has the power to transform lives, and our mission is to make quality literature accessible to everyone.</p></div>
<h3 style="text-align:center;margin-bottom:24px" class="fade-in">Our Team</h3>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px">
<div class="review-card fade-in"><img data-template-id="about-team-1" class="canva-image" alt="Sriya" style="width:80px;height:80px;border-radius:50%;object-fit:cover;margin-bottom:12px"><h4>Sirya Kandagaddalan</h4><p style="color:var(--text-secondary);font-size:.85rem">Founder & CEO</p></div>
<div class="review-card fade-in"><img data-template-id="about-team-2" class="canva-image" alt="Girish" style="width:80px;height:80px;border-radius:50%;object-fit:cover;margin-bottom:12px"><h4>Girish </h4><p style="color:var(--text-secondary);font-size:.85rem">Head of Curation</p></div>
<div class="review-card fade-in"><img data-template-id="about-team-3" class="canva-image" alt="Anita" style="width:80px;height:80px;border-radius:50%;object-fit:cover;margin-bottom:12px"><h4>Anita Sharma</h4><p style="color:var(--text-secondary);font-size:.85rem">Community Manager</p></div>
</div></div>`
}

function renderContact(){
return`<div class="container" style="margin-top:80px;padding-top:30px">
<h2 class="section-title fade-in">Contact Us</h2>
<div class="contact-grid">
<form class="contact-form fade-in" onsubmit="event.preventDefault();toast('Message sent!');this.reset()">
<input type="text" placeholder="Your Name" required>
<input type="email" placeholder="Your Email" required>
<input type="text" placeholder="Subject">
<textarea placeholder="Your Message" required></textarea>
<button type="submit" class="btn btn-primary">Send Message</button>
</form>
<div class="fade-in"><div style="background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:24px;margin-bottom:20px"><h3 style="margin-bottom:12px">Get in Touch</h3><p style="color:var(--text-secondary);margin-bottom:8px">📍 123 Book Lane, Hyderabad, India</p><p style="color:var(--text-secondary);margin-bottom:8px">📧 hello@pageturner.in</p><p style="color:var(--text-secondary)">📞 +91 98765 43210</p></div><div class="map-placeholder">🗺️ Map Placeholder</div></div>
</div></div>`
}

function render404(){
return`<div class="page-404 fade-in"><div class="big-num">404</div><h2 style="margin:16px 0">Page Not Found</h2><p style="color:var(--text-secondary);margin-bottom:24px">The page you're looking for doesn't exist.</p><a href="#home" class="btn btn-primary">Back to Home</a></div>`
}

function renderFooter(){
return`<footer class="footer"><div class="container"><div class="footer-grid">
<div><h4 style="font-family:'Playfair Display',serif;color:var(--accent)">PageTurner</h4><p style="color:var(--text-secondary);font-size:.85rem;margin-top:8px">Your favourite online bookstore since 2020.</p></div>
<div><h4>Quick Links</h4><a href="#home">Home</a><a href="#books">Books</a><a href="#about">About</a><a href="#contact">Contact</a></div>
<div><h4>Categories</h4><a href="#books">Fiction</a><a href="#books">Self-Help</a><a href="#books">Sci-Fi</a><a href="#books">Thriller</a></div>
<div><h4>Support</h4><a href="#contact">Help Center</a><a href="#contact">Returns</a><a href="#contact">Shipping Info</a></div>
</div><p style="text-align:center;color:var(--text-secondary);font-size:.8rem;margin-top:30px;padding-top:20px;border-top:1px solid var(--border)">© 2024 PageTurner. All rights reserved.</p></div></footer>`
}

// UTILS
function observeFadeIns(){
const obs=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}})},{threshold:0.1});
document.querySelectorAll('.fade-in:not(.visible)').forEach(el=>obs.observe(el))
}

// SCROLL TOP
window.addEventListener('scroll',()=>{
document.getElementById('scrollTop').classList.toggle('visible',window.scrollY>400)
});

// INIT
window.addEventListener('hashchange',route);
window.addEventListener('DOMContentLoaded',()=>{
lucide.createIcons();updateBadges();route();
setTimeout(()=>document.getElementById('loader').classList.add('hide'),600)
});
 