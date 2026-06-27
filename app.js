const RAZORPAY_KEY = 'rzp_test_T6VW3zRMVdNyEO';

const movies = [
  { id:1,  title:"LEO",              year:2023, genre:["Action","Thriller"],        language:"Tamil",   duration:"164 min", cert:"UA", director:"Lokesh Kanagaraj",   cast:["Vijay","Trisha Krishnan","Sanjay Dutt","Arjun"],                          rating:2.0, votes:12450, poster:"movie posters/leo.jpg", banner:"hero section/leo.jpg", desc:"A mild-mannered cafe owner's dark past resurfaces when his family is threatened by a dangerous drug syndicate. A stylish LCU action thriller.",             price:{normal:180,premium:280,recliner:450}, status:"now_showing",  theaters:["PVR Phoenix Palassio","INOX Anupam","Sathyam Cinemas","SPI Palazzo"],          showtimes:["10:00 AM","1:30 PM","5:00 PM","9:00 PM"],  bgColor:"#4a0f0f", bgGrad:"linear-gradient(135deg,#1a0505,#4a0f0f)" },
  { id:2,  title:"Oppenheimer",      year:2023, genre:["Biography","Drama"],         language:"English", duration:"180 min", cert:"A",  director:"Christopher Nolan",   cast:["Cillian Murphy","Emily Blunt","Matt Damon","Robert Downey Jr."],          rating:8.9, votes:89200, poster:"movie posters/oppenheimer.jpg", banner:"hero section/oppenheimer.webp",       desc:"The story of J. Robert Oppenheimer and the Manhattan Project. A monumental historical epic about triumph, tragedy, and moral consequence.",                       price:{normal:200,premium:320,recliner:520}, status:"now_showing",  theaters:["PVR Phoenix Palassio","INOX Anupam","Luxe by PVR"],                           showtimes:["11:00 AM","2:30 PM","6:00 PM","9:30 PM"],  bgColor:"#0f0f4a", bgGrad:"linear-gradient(135deg,#050514,#0f0f4a)" },
  { id:3,  title:"Jawan",            year:2023, genre:["Action","Thriller"],        language:"Hindi",   duration:"169 min", cert:"UA", director:"Atlee Kumar",          cast:["Shah Rukh Khan","Nayanthara","Vijay Sethupathi","Deepika Padukone"],    rating:6.9, votes:45600, poster:"movie posters/jawan.jpg", banner:"hero section/jawan.jpg",       desc:"A man driven by personal vendetta comes up against a monstrous outlaw and an entire system to rectify wrongs in society.",                                       price:{normal:180,premium:280,recliner:450}, status:"now_showing",  theaters:["PVR Phoenix Palassio","INOX Anupam","Rohini Silver Screens"],                showtimes:["10:30 AM","2:00 PM","5:30 PM","9:00 PM"],  bgColor:"#0f3a1a", bgGrad:"linear-gradient(135deg,#051405,#0f3a1a)" },
  { id:4,  title:"Animal",           year:2023, genre:["Action","Crime","Drama"],   language:"Hindi",   duration:"204 min", cert:"A",  director:"Sandeep Reddy Vanga", cast:["Ranbir Kapoor","Anil Kapoor","Bobby Deol","Rashmika Mandanna"],          rating:6.5, votes:67800, poster:"movie posters/animal.jpg", banner:"hero section/animal.jpg",       desc:"A son's turbulent relationship with his powerful father drives him to extreme lengths. Ranbir Kapoor delivers a career-defining performance.",                   price:{normal:180,premium:280,recliner:450}, status:"now_showing",  theaters:["PVR Phoenix Palassio","INOX Anupam","Cinepolis"],                             showtimes:["10:00 AM","2:00 PM","6:00 PM","10:00 PM"], bgColor:"#3a1a05", bgGrad:"linear-gradient(135deg,#140a00,#3a1a05)" },
  { id:5,  title:"Salaar",           year:2023, genre:["Action","Drama"],           language:"Telugu",  duration:"175 min", cert:"UA", director:"Prashanth Neel",       cast:["Prabhas","Prithviraj Sukumaran","Shruti Haasan"],                        rating:10.0, votes:34500, poster:"movie posters/Salaar.jpg", banner:"hero section/salaar.avif",       desc:"A ferocious man bound by a promise to his dying friend enters a violent lawless empire. From the director of KGF.",                                              price:{normal:180,premium:280,recliner:450}, status:"now_showing",  theaters:["PVR Phoenix Palassio","Cinepolis","SPI Palazzo"],                             showtimes:["11:30 AM","3:00 PM","6:30 PM","10:00 PM"], bgColor:"#1a0f3a", bgGrad:"linear-gradient(135deg,#080514,#1a0f3a)" },
  { id:6,  title:"Pushpa 2",         year:2024, genre:["Action","Crime","Drama"],   language:"Telugu",  duration:"192 min", cert:"A",  director:"Sukumar",              cast:["Allu Arjun","Rashmika Mandanna","Fahadh Faasil"],                        rating:8.1, votes:78900, poster:"movie posters/Pushpa 2.jpg", banner:"hero section/pushpa-2.avif",       desc:"Pushpa Raj tightens his grip on the red sandalwood empire. The blockbuster sequel to Pushpa: The Rise.",                                                       price:{normal:200,premium:300,recliner:500}, status:"now_showing",  theaters:["PVR Phoenix Palassio","INOX Anupam","Cinepolis","SPI Palazzo"],               showtimes:["9:30 AM","1:00 PM","4:30 PM","8:30 PM"],   bgColor:"#3a2800", bgGrad:"linear-gradient(135deg,#140e00,#3a2800)" },
  { id:7,  title:"Fighter",          year:2024, genre:["Action","Drama"],           language:"Hindi",   duration:"TBA",     cert:"UA", director:"Siddharth Anand",      cast:["Hrithik Roshan","Deepika Padukone","Anil Kapoor"],                       rating:null, votes:0,   poster:"movie posters/Fighter.jpg", banner:"banners/Fighter.jpg", desc:"India's first aerial action franchise. Air Force officers defend the nation in this spectacular blockbuster.",                                                  price:{normal:200,premium:300,recliner:500}, status:"coming_soon", releaseDate:"Jan 25, 2024", bgColor:"#001a3a", bgGrad:"linear-gradient(135deg,#000814,#001a3a)" },
  { id:8,  title:"Merry Christmas",  year:2024, genre:["Thriller","Drama"],         language:"Hindi",   duration:"TBA",     cert:"UA", director:"Sriram Raghavan",      cast:["Katrina Kaif","Vijay Sethupathi"],                                       rating:null, votes:0,   poster:"movie posters/Merry christmas.jpg", banner:"banners/Merry christmas.jpg", desc:"A chance encounter between two strangers on Christmas night leads to confessions, love, and murder.",                                                           price:{normal:180,premium:280,recliner:450}, status:"coming_soon", releaseDate:"Jan 12, 2024", bgColor:"#0a2a14", bgGrad:"linear-gradient(135deg,#041008,#0a2a14)" },
  { id:9,  title:"Dunki",            year:2023, genre:["Drama","Comedy"],           language:"Hindi",   duration:"161 min", cert:"U",  director:"Rajkumar Hirani",      cast:["Shah Rukh Khan","Taapsee Pannu","Vicky Kaushal"],                        rating:5.9, votes:23400, poster:"movie posters/Dunki.jpg", banner:"banners/Dunki.jpg",       desc:"A heartfelt story of friendship and the human desire to seek a better life abroad. A Rajkumar Hirani emotional drama.",                                         price:{normal:180,premium:280,recliner:450}, status:"coming_soon", releaseDate:"Dec 21, 2023", bgColor:"#2a0a2a", bgGrad:"linear-gradient(135deg,#0f040f,#2a0a2a)" },
  { id:10, title:"Captain Miller",   year:2024, genre:["Action","Period Drama"],    language:"Tamil",   duration:"TBA",     cert:"UA", director:"Arun Matheswaran",     cast:["Dhanush","Shiva Rajkumar","Priyanka Mohan"],                             rating:null, votes:0,   poster:"movie posters/Captain miller.jpg", banner:"banners/Captain miller.jpg", desc:"Set in pre-independence India, a rebel leader rises against British colonial powers in an explosive period action drama.",                                       price:{normal:180,premium:280,recliner:450}, status:"coming_soon", releaseDate:"Jan 12, 2024", bgColor:"#2a1400", bgGrad:"linear-gradient(135deg,#0f0800,#2a1400)" }
];

const sampleReviews = {
  1:[
    {id:1,author:"Vijay Fan 2023",rating:5,date:"2023-11-20",text:"Absolute masterpiece! The LCU connection was mind-blowing. Lokesh has outdone himself!"},
    {id:2,author:"Movie Critic Hub",rating:4,date:"2023-11-19",text:"Stylish action thriller. Sanjay Dutt steals every scene. Anirudh BGM is fire!"},
    {id:3,author:"Tamil Cinema Lover",rating:5,date:"2023-11-18",text:"Best Tamil film of 2023. Top-notch action sequences!"}
  ],
  2:[
    {id:1,author:"Nolan Fan",rating:5,date:"2023-08-01",text:"Nolan greatest work. Cillian Murphy deserves every award. IMAX is absolutely worth it."},
    {id:2,author:"History Buff",rating:5,date:"2023-07-30",text:"Technically stunning and emotionally resonant. A true cinematic achievement."}
  ],
  6:[
    {id:1,author:"Pushpa Fan",rating:5,date:"2024-01-05",text:"Allu Arjun is unstoppable! Fahadh Faasil villain role is brilliant. Complete package!"},
    {id:2,author:"Cinema Addict",rating:4,date:"2024-01-04",text:"Bigger and better than the first part. The climax is mind-blowing."}
  ]
};

/* ---- Utilities ---- */
function getMovieById(id) {
  var numId = parseInt(id, 10);
  for (var i = 0; i < movies.length; i++) {
    if (movies[i].id === numId) return movies[i];
  }
  return null;
}
function getQueryParam(p) {
  return new URLSearchParams(window.location.search).get(p);
}
function formatVotes(n) {
  return n >= 1000 ? (n / 1000).toFixed(1) + 'K' : String(n);
}
function renderStars(rating) {
  var half = rating / 2, html = '';
  for (var i = 1; i <= 5; i++) {
    if (half >= i) html += '<i class="fas fa-star"></i>';
    else if (half >= i - 0.5) html += '<i class="fas fa-star-half-alt"></i>';
    else html += '<i class="far fa-star"></i>';
  }
  return html;
}
function clickableStars(sel) {
  var html = '';
  for (var i = 1; i <= 5; i++) {
    html += '<span class="star-btn' + (i <= sel ? ' active' : '') + '" onclick="selectStar(' + i + ')" title="' + i + ' star">&#9733;</span>';
  }
  return html;
}
function getReviews(movieId) {
  var stored = localStorage.getItem('cb_rev_' + movieId);
  if (stored) return JSON.parse(stored);
  if (sampleReviews[movieId]) {
    localStorage.setItem('cb_rev_' + movieId, JSON.stringify(sampleReviews[movieId]));
    return sampleReviews[movieId];
  }
  return [];
}
function saveReview(movieId, rev) {
  var all = getReviews(movieId);
  all.unshift(rev);
  localStorage.setItem('cb_rev_' + movieId, JSON.stringify(all));
}
function avgRating(movieId) {
  var r = getReviews(movieId);
  if (!r.length) return null;
  return (r.reduce(function(s, x) { return s + x.rating; }, 0) / r.length).toFixed(1);
}

/* ---- Movie Card ---- */
function movieCard(m) {
  var soon = m.status === 'coming_soon';
  var card = document.createElement('div');
  card.className = 'mc' + (soon ? ' mc-soon' : '');

  /* poster */
  var poster = document.createElement('div');
  poster.className = 'mc-poster';
  poster.style.background = m.bgGrad;
  poster.onclick = function() { location.href = 'movie.html?id=' + m.id; };

  if (m.poster) {
    var img = document.createElement('img');
    img.src = m.poster;
    img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:10px;';
    img.onerror = function() { this.parentNode.removeChild(this); };
    poster.appendChild(img);
  }

  var titleOv = document.createElement('div');
  titleOv.className = 'mc-title-overlay';
  titleOv.textContent = m.title;
  poster.appendChild(titleOv);

  if (soon) {
    var soonBadge = document.createElement('div');
    soonBadge.className = 'mc-soon-badge';
    soonBadge.textContent = 'Coming Soon';
    poster.appendChild(soonBadge);
  } else {
    var ratBadge = document.createElement('div');
    ratBadge.className = 'mc-badge';
    ratBadge.innerHTML = '<i class="fas fa-star" style="color:#f5c518;font-size:9px;margin-right:2px;"></i>' + m.rating;
    poster.appendChild(ratBadge);
  }
  card.appendChild(poster);

  /* info */
  var info = document.createElement('div');
  info.className = 'mc-info';

  var name = document.createElement('div');
  name.className = 'mc-name';
  name.textContent = m.title;
  name.onclick = function() { location.href = 'movie.html?id=' + m.id; };
  info.appendChild(name);

  var tags = document.createElement('div');
  tags.className = 'mc-tags';
  tags.innerHTML = '<span class="mc-tag">' + m.language + '</span><span class="mc-tag">' + m.cert + '</span>';
  if (m.rating) tags.innerHTML += '<span class="mc-tag" style="color:#f5c518;"><i class="fas fa-star" style="font-size:8px;margin-right:2px;"></i>' + m.rating + '</span>';
  if (soon) tags.innerHTML += '<span class="mc-tag">' + m.releaseDate + '</span>';
  info.appendChild(tags);

  /* action buttons */
  var actions = document.createElement('div');
  actions.className = 'mc-actions';
  if (!soon) {
    var bookBtn = document.createElement('button');
    bookBtn.className = 'mc-book-btn-bottom';
    bookBtn.textContent = 'Book Tickets';
    bookBtn.onclick = function(e) {
      e.stopPropagation();
      location.href = 'booking.html?id=' + m.id;
    };
    actions.appendChild(bookBtn);
  } else {
    var notifyBtn = document.createElement('button');
    notifyBtn.className = 'mc-notify-btn';
    notifyBtn.textContent = 'Notify Me';
    notifyBtn.onclick = function(e) {
      e.stopPropagation();
      alert('You will be notified when ' + m.title + ' tickets go live!');
    };
    actions.appendChild(notifyBtn);
  }
  info.appendChild(actions);
  card.appendChild(info);
  return card;
}

/* ---- Hero Slider ---- */
var slideIdx = 0, slideTimer = null;
function goSlide(idx) {
  var slides = document.querySelectorAll('.hero-slide');
  var dots = document.querySelectorAll('.hero-dot');
  slides.forEach(function(s) { s.classList.remove('active'); });
  dots.forEach(function(d) { d.classList.remove('active'); });
  if (slides[idx]) slides[idx].classList.add('active');
  if (dots[idx]) dots[idx].classList.add('active');
  slideIdx = idx;
}
function startAutoSlide(total) {
  if (slideTimer) clearInterval(slideTimer);
  slideTimer = setInterval(function() { goSlide((slideIdx + 1) % total); }, 4500);
}
function initHero(list) {
  var wrap = document.getElementById('heroSlider');
  var dotsWrap = document.getElementById('heroDots');
  if (!wrap) return;
  wrap.innerHTML = '';
  if (dotsWrap) dotsWrap.innerHTML = '';
  list.forEach(function(m, i) {
    var slide = document.createElement('div');
    slide.className = 'hero-slide' + (i === 0 ? ' active' : '');
    slide.innerHTML =
      '<div class="hero-bg" style="background:' + m.bgGrad + ';">' +
        ((m.banner || m.poster) ? '<img src="' + encodeURI(m.banner || m.poster) + '" data-poster="' + encodeURI(m.poster || '') + '" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 20%;" onerror="if(this.dataset.tried||!this.dataset.poster){this.style.display=\'none\';}else{this.dataset.tried=1;this.src=this.dataset.poster;}">' : '') +
      '</div>' +
      '<div class="hero-overlay"></div>' +
      '<div class="hero-content">' +
        '<div class="hero-badge"><i class="fas fa-fire"></i> NOW SHOWING</div>' +
        '<div class="hero-title">' + m.title + '</div>' +
        '<div class="hero-meta">' + m.year + ' &bull; ' + m.genre.join(', ') + ' &bull; ' + m.language + ' &bull; ' + m.duration + '</div>' +
        (m.rating ? '<div class="hero-rating"><i class="fas fa-star" style="color:#f5c518;"></i><span class="hero-score">' + m.rating + '</span><span class="hero-votes">/ 10 &bull; ' + formatVotes(m.votes) + ' votes</span></div>' : '') +
        '<div class="hero-btns">' +
          '<a href="movie.html?id=' + m.id + '" class="btn-primary"><i class="fas fa-info-circle"></i> View Details</a>' +
          '<a href="booking.html?id=' + m.id + '" class="btn-secondary"><i class="fas fa-ticket-alt"></i> Book Tickets</a>' +
        '</div>' +
      '</div>';
    wrap.appendChild(slide);
    if (dotsWrap) {
      var dot = document.createElement('div');
      dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('onclick', 'goSlide(' + i + ')');
      dotsWrap.appendChild(dot);
    }
  });
  startAutoSlide(list.length);
}

/* ---- Filter & Render ---- */
var activeFilter = 'all';
function filterMovies(lang) {
  activeFilter = lang;
  document.querySelectorAll('.filter-tab').forEach(function(t) {
    t.classList.toggle('active', t.getAttribute('data-lang') === lang);
  });
  var nowEl = document.getElementById('nowRow');
  var soonEl = document.getElementById('soonRow');
  var nowList = movies.filter(function(m) { return m.status === 'now_showing' && (lang === 'all' || m.language.toLowerCase() === lang); });
  var soonList = movies.filter(function(m) { return m.status === 'coming_soon' && (lang === 'all' || m.language.toLowerCase() === lang); });
  if (nowEl) {
    nowEl.innerHTML = '';
    if (nowList.length) nowList.forEach(function(m) { nowEl.appendChild(movieCard(m)); });
    else nowEl.innerHTML = '<p style="color:#555;padding:20px 0;font-size:14px;">No movies for this filter.</p>';
  }
  if (soonEl) {
    soonEl.innerHTML = '';
    if (soonList.length) soonList.forEach(function(m) { soonEl.appendChild(movieCard(m)); });
    else soonEl.innerHTML = '<p style="color:#555;padding:20px 0;font-size:14px;">No movies for this filter.</p>';
  }
}

function renderHomepage() {
  var nowShowing = movies.filter(function(m) { return m.status === 'now_showing'; });
  // Hero order: show Salaar first
  var heroList = nowShowing.slice().sort(function(a, b) {
    if (a.title === 'Salaar') return -1;
    if (b.title === 'Salaar') return 1;
    return 0;
  });
  initHero(heroList);
  filterMovies('all');
}

/* ---- Search ---- */
function handleSearch() {
  var inp = document.getElementById('searchInput');
  var q = inp ? inp.value.trim().toLowerCase() : '';
  var el = document.getElementById('searchResults');
  if (!el) return;
  if (!q) { el.style.display = 'none'; el.innerHTML = ''; return; }
  var matched = movies.filter(function(x) {
    return x.title.toLowerCase().indexOf(q) >= 0 ||
           x.language.toLowerCase().indexOf(q) >= 0 ||
           x.director.toLowerCase().indexOf(q) >= 0 ||
           x.genre.join(' ').toLowerCase().indexOf(q) >= 0;
  });
  var html = '';
  if (!matched.length) {
    html = '<div class="sr-empty">No results for "' + q + '"</div>';
  } else {
    matched.forEach(function(x) {
      html += '<div class="sr-item" onclick="location.href=\'movie.html?id=' + x.id + '\'">';
      html += '<div class="sr-poster" style="background:' + x.bgGrad + ';"></div>';
      html += '<div class="sr-info"><strong>' + x.title + '</strong>';
      html += '<span>' + x.year + ' &bull; ' + x.genre[0] + ' &bull; ' + x.language + '</span>';
      if (x.rating) html += '<span class="sr-rating"><i class="fas fa-star"></i> ' + x.rating + '</span>';
      else html += '<span class="sr-soon">Coming Soon</span>';
      html += '</div></div>';
    });
  }
  el.innerHTML = html;
  el.style.display = 'block';
}

/* ---- Reviews ---- */
var currentRating = 0;
function selectStar(val) {
  currentRating = val;
  var el = document.getElementById('rfStars');
  if (el) el.innerHTML = clickableStars(val);
  var lbl = document.getElementById('rfLbl');
  if (lbl) lbl.textContent = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][val];
}
function reviewsHTML(list) {
  if (!list.length) return '<p class="no-reviews">No reviews yet. Be the first!</p>';
  var html = '';
  list.forEach(function(r) {
    html += '<div class="review-card">';
    html += '<div class="rc-head">';
    html += '<div class="rc-avatar">' + r.author.charAt(0).toUpperCase() + '</div>';
    html += '<div><div class="rc-name">' + r.author + '</div><div class="rc-date">' + r.date + '</div></div>';
    html += '<div class="rc-stars">' + renderStars(r.rating * 2) + '</div>';
    html += '</div><div class="rc-text">' + r.text + '</div></div>';
  });
  return html;
}
function submitReview(movieId) {
  var nameEl = document.getElementById('rfName');
  var textEl = document.getElementById('rfText');
  var msg = document.getElementById('rfMsg');
  var name = nameEl ? nameEl.value.trim() : '';
  var text = textEl ? textEl.value.trim() : '';
  if (!currentRating) { msg.textContent = 'Please select a rating.'; msg.className = 'rf-msg rf-error'; return; }
  if (!name)           { msg.textContent = 'Please enter your name.'; msg.className = 'rf-msg rf-error'; return; }
  if (text.length < 10){ msg.textContent = 'Write at least 10 characters.'; msg.className = 'rf-msg rf-error'; return; }
  saveReview(movieId, { id: Date.now(), author: name, rating: currentRating, date: new Date().toISOString().split('T')[0], text: text });
  nameEl.value = ''; textEl.value = '';
  document.getElementById('rfStars').innerHTML = clickableStars(0);
  currentRating = 0;
  document.getElementById('rfLbl').textContent = 'Click to rate';
  msg.textContent = 'Review submitted! Thank you.'; msg.className = 'rf-msg rf-success';
  document.getElementById('revList').innerHTML = reviewsHTML(getReviews(movieId));
  var avg = avgRating(movieId);
  var ro = document.getElementById('roBox');
  if (ro && avg) ro.innerHTML = '<span class="ro-big">' + avg + '</span><div class="ro-stars">' + renderStars(parseFloat(avg) * 2) + '</div><span class="ro-count">' + getReviews(movieId).length + ' reviews</span>';
  setTimeout(function() { msg.textContent = ''; }, 3000);
}

/* ---- Movie Detail ---- */
function renderMovieDetail() {
  var id = getQueryParam('id');
  var m = getMovieById(id);
  var c = document.getElementById('movieDetailWrap');
  if (!c) return;
  if (!m) { c.innerHTML = '<p style="padding:60px;text-align:center;color:#666;">Movie not found. <a href="index.html" style="color:#cc0c39;">Go Home</a></p>'; return; }
  document.title = m.title + ' (' + m.year + ') - CineBook';
  var reviews = getReviews(id);
  var avg = avgRating(id);
  var metaHTML = '<span class="d-tag">' + m.language + '</span><span style="color:#333;margin:0 6px;">&bull;</span><span style="font-size:13px;color:#b3b3c8;">' + m.duration + '</span><span style="color:#333;margin:0 6px;">&bull;</span>';
  m.genre.forEach(function(g) { metaHTML += '<span class="d-genre">' + g + '</span>'; });
  var rHTML = m.rating
    ? '<div class="d-rating-row"><i class="fas fa-star d-star-icon"></i><span class="d-score">' + m.rating + '</span><span class="d-score-sub">/ 10 &nbsp;&bull;&nbsp; ' + formatVotes(m.votes) + ' votes</span><span class="d-stars">' + renderStars(m.rating) + '</span></div>'
    : '<span class="cs-tag">Coming Soon</span><br><br>';
  var bookBtn = m.status === 'now_showing'
    ? '<a href="booking.html?id=' + m.id + '" class="btn-book-big"><i class="fas fa-ticket-alt"></i> Book Tickets</a>'
    : '<button class="btn-notify-big" onclick="alert(\'You will be notified when tickets go live!\')"><i class="fas fa-bell"></i> Notify Me</button>';
  var similar = movies.filter(function(x) { return x.id !== m.id && (x.genre.some(function(g) { return m.genre.indexOf(g) >= 0; }) || x.language === m.language); }).slice(0, 5);
  c.innerHTML =
    '<div class="detail-hero">' +
      '<div class="detail-hero-bg" style="background:' + (m.banner ? 'url(\'' + encodeURI(m.banner) + '\') center/cover, ' : '') + (m.poster ? 'url(\'' + encodeURI(m.poster) + '\') center/cover, ' : '') + m.bgGrad + ';"></div>' +
      '<div class="detail-hero-overlay"></div>' +
      '<div class="detail-hero-inner">' +
        '<div class="detail-poster">' +
          '<div class="detail-poster-fb" style="background:' + m.bgGrad + ';position:relative;overflow:hidden;">' +
            (m.poster ? '<img src="' + m.poster + '" id="dImg" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;">' : '') +
            '<span style="position:relative;z-index:1;font-size:18px;font-weight:800;text-align:center;text-shadow:0 2px 8px rgba(0,0,0,0.9);">' + m.title + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="detail-info">' +
          '<div class="d-title">' + m.title + ' <span class="d-year">(' + m.year + ')</span></div>' +
          '<div class="d-meta">' + metaHTML + '</div>' +
          rHTML +
          '<p class="d-desc">' + m.desc + '</p>' +
          '<div class="d-crew">' +
            '<div class="d-crew-row"><span class="d-crew-label">Director</span><span class="d-crew-val">' + m.director + '</span></div>' +
            '<div class="d-crew-row"><span class="d-crew-label">Cast</span><span class="d-crew-val">' + m.cast.join(', ') + '</span></div>' +
          '</div>' +
          bookBtn +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="detail-body">' +
      '<div class="reviews-grid">' +
        '<div class="rev-left">' +
          '<div class="ro-box" id="roBox">' + (avg ? '<span class="ro-big">' + avg + '</span><div class="ro-stars">' + renderStars(parseFloat(avg) * 2) + '</div><span class="ro-count">' + reviews.length + ' reviews</span>' : '<p class="ro-empty">No reviews yet</p>') + '</div>' +
          '<div class="rf-box"><h3>Write a Review</h3>' +
            '<div class="rf-stars" id="rfStars">' + clickableStars(0) + '</div>' +
            '<p class="rf-lbl" id="rfLbl">Click to rate</p>' +
            '<input type="text" id="rfName" placeholder="Your name" maxlength="50" style="width:100%;background:#16161f;border:1.5px solid #2a2a3a;color:#fff;padding:9px 12px;border-radius:8px;font-size:13px;margin-bottom:10px;font-family:Poppins,sans-serif;">' +
            '<textarea id="rfText" placeholder="Share your thoughts about ' + m.title + '..." rows="4" style="width:100%;background:#16161f;border:1.5px solid #2a2a3a;color:#fff;padding:9px 12px;border-radius:8px;font-size:13px;resize:vertical;margin-bottom:10px;font-family:Poppins,sans-serif;"></textarea>' +
            '<button class="btn-submit" onclick="submitReview(' + m.id + ')">Submit Review</button>' +
            '<p class="rf-msg" id="rfMsg"></p>' +
          '</div>' +
        '</div>' +
        '<div class="rev-right"><h2>User Reviews (' + reviews.length + ')</h2><div id="revList">' + reviewsHTML(reviews) + '</div></div>' +
      '</div>' +
      (similar.length ? '<div id="similarWrap"><h2 class="sec-title" style="margin-bottom:20px;">You May Also Like</h2><div class="movie-row" id="similarRow"></div></div>' : '') +
    '</div>';

  /* render similar movies using DOM (no string-escaped onclick) */
  var similarRow = document.getElementById('similarRow');
  if (similarRow) similar.forEach(function(x) { similarRow.appendChild(movieCard(x)); });

  /* fix poster image fallback */
  var dImg = document.getElementById('dImg');
  if (dImg) dImg.onerror = function() { this.parentNode.removeChild(this); };
}

document.addEventListener('click', function(e) {
  var sr = document.getElementById('searchResults');
  if (sr && !sr.contains(e.target) && e.target.id !== 'searchInput') sr.style.display = 'none';
});











