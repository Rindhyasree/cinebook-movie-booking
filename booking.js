var movie = null, selDate = null, selDateLabel = '', selTheater = null, selTime = null, selSeats = [], seatState = {};

var SEAT_CONFIG = [
  { label: 'RECLINER', rows: ['A', 'B'],                count: 8,  priceKey: 'recliner', color: '#b8860b' },
  { label: 'PREMIUM',  rows: ['C', 'D', 'E', 'F'],      count: 10, priceKey: 'premium',  color: '#1a6fc4' },
  { label: 'NORMAL',   rows: ['G', 'H', 'I', 'J', 'K'], count: 10, priceKey: 'normal',   color: '#2e7d32' }
];

function initBookingPage() {
  var id = getQueryParam('id');
  console.log('initBookingPage: id from URL =', id);
  movie = getMovieById(id);
  console.log('initBookingPage: movie =', movie);
  var topbar = document.getElementById('bookingTopbar');
  if (!movie) {
    topbar.innerHTML = '<div class="booking-topbar-inner"><p style="color:#999;padding:20px;text-align:center;">Movie not found (id=' + id + '). <a href="index.html" style="color:#cc0c39;">Go Home</a></p></div>';
    return;
  }
  if (movie.status !== 'now_showing') {
    topbar.innerHTML = '<div class="booking-topbar-inner"><p style="padding:20px;color:#999;text-align:center;">Tickets not available yet. <a href="index.html" style="color:#cc0c39;">Go Home</a></p></div>';
    return;
  }
  document.title = 'Book Tickets - ' + movie.title + ' - CineBook';
  renderTopbar();
  renderDates();
}

function renderTopbar() {
  var topbar = document.getElementById('bookingTopbar');
  var inner = document.createElement('div');
  inner.className = 'booking-topbar-inner';

  var posterEl = document.createElement('div');
  posterEl.className = 'btp-poster-fb';
  posterEl.style.background = movie.bgGrad;
  if (movie.poster) {
    var img = document.createElement('img');
    img.src = movie.poster;
    img.className = 'btp-poster';
    img.alt = movie.title;
    // Only fall back to the title text if the poster fails to load, so the
    // name never overlaps a successfully loaded image.
    img.onerror = function() {
      if (this.parentNode) this.parentNode.removeChild(this);
      posterEl.appendChild(document.createTextNode(movie.title));
    };
    posterEl.appendChild(img);
  } else {
    posterEl.appendChild(document.createTextNode(movie.title));
  }
  inner.appendChild(posterEl);

  var infoEl = document.createElement('div');
  infoEl.className = 'btp-info';
  infoEl.innerHTML = '<h2>' + movie.title + ' (' + movie.year + ')</h2><p>' + movie.genre.join(', ') + ' &bull; ' + movie.language + ' &bull; ' + movie.duration + '</p>';
  inner.appendChild(infoEl);

  var backEl = document.createElement('a');
  backEl.href = 'movie.html?id=' + movie.id;
  backEl.className = 'btp-back';
  backEl.innerHTML = '<i class="fas fa-arrow-left"></i> Back';
  inner.appendChild(backEl);

  topbar.innerHTML = '';
  topbar.appendChild(inner);
}

var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Formats an ISO date (YYYY-MM-DD) into a BookMyShow-style label, e.g. "Tue, 05 Jul".
function fmtDate(iso) {
  var p = iso.split('-');
  var d = new Date(+p[0], +p[1] - 1, +p[2]);
  var dd = ('0' + d.getDate()).slice(-2);
  return DAYS[d.getDay()] + ', ' + dd + ' ' + MONTHS[d.getMonth()];
}

function renderDates() {
  var strip = document.getElementById('dateStrip');
  if (!strip) return;
  strip.innerHTML = '';
  for (var i = 0; i < 7; i++) {
    var d = new Date();
    d.setDate(d.getDate() + i);
    // Build ISO from local parts so the chip and stored date always match the day shown.
    var val = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    var lbl = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : DAYS[d.getDay()];
    var btn = document.createElement('button');
    btn.className = 'date-chip';
    btn.innerHTML = '<div class="date-day">' + lbl + '</div><div class="date-num">' + d.getDate() + '</div><div class="date-mon">' + MONTHS[d.getMonth()] + '</div>';
    (function(v, l, b) {
      b.onclick = function() { selectDate(v, l, b); };
    })(val, lbl, btn);
    strip.appendChild(btn);
  }
}

function selectDate(val, lbl, el) {
  selDate = val; selDateLabel = lbl; selTheater = null; selTime = null; selSeats = [];
  document.querySelectorAll('.date-chip').forEach(function(b) { b.classList.remove('sel'); });
  el.classList.add('sel');
  document.getElementById('step2').classList.remove('locked');
  renderTheaters();
  resetStep3();
  updateSummary();
}

function renderTheaters() {
  var el = document.getElementById('theaterList');
  if (!el) return;
  var seed = selDate ? parseInt(selDate.replace(/-/g, '').slice(-3)) : 0;
  el.innerHTML = '';
  movie.theaters.forEach(function(t, ti) {
    var row = document.createElement('div');
    row.className = 'theater-row';
    row.id = 'tr-' + ti;

    var nameEl = document.createElement('div');
    nameEl.className = 'tr-name';
    nameEl.innerHTML = '<i class="fas fa-map-marker-alt"></i>' + t;
    row.appendChild(nameEl);

    var timesEl = document.createElement('div');
    timesEl.className = 'tr-times';
    movie.showtimes.forEach(function(time, si) {
      var full = ((ti + si + seed) % 7 === 0);
      var chip = document.createElement('span');
      chip.className = 'time-chip' + (full ? ' full' : '');
      chip.textContent = time + (full ? ' (Full)' : '');
      if (!full) {
        (function(th, idx, tm, c) {
          c.onclick = function() { selectShowtime(th, idx, tm, c); };
        })(t, ti, time, chip);
      } else {
        chip.title = 'Housefull';
      }
      timesEl.appendChild(chip);
    });
    row.appendChild(timesEl);
    el.appendChild(row);
  });
}

function selectShowtime(theater, ti, time, el) {
  selTheater = theater; selTime = time; selSeats = [];
  document.querySelectorAll('.time-chip').forEach(function(c) { c.classList.remove('sel'); });
  document.querySelectorAll('.theater-row').forEach(function(r) { r.classList.remove('sel'); });
  el.classList.add('sel');
  var trEl = document.getElementById('tr-' + ti);
  if (trEl) trEl.classList.add('sel');
  generateSeats();
  document.getElementById('step3').classList.remove('locked');
  updateSummary();
  setTimeout(function() { document.getElementById('step3').scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 200);
}

function generateSeats() {
  seatState = {};
  var seed = (selTheater.length + parseInt(selDate.replace(/-/g, '').slice(-2)) + parseInt(selTime.replace(':', ''))) % 100;
  SEAT_CONFIG.forEach(function(sec) {
    sec.rows.forEach(function(row) {
      for (var s = 1; s <= sec.count; s++) {
        var id = row + s;
        var hash = (row.charCodeAt(0) * s + seed * 7) % 5;
        seatState[id] = hash === 0 ? 'bk' : 'av';
      }
    });
  });
  renderSeatMap();
}

function renderSeatMap() {
  var wrap = document.getElementById('seatMap');
  wrap.innerHTML = '';
  SEAT_CONFIG.forEach(function(sec) {
    var secEl = document.createElement('div');
    secEl.className = 'seat-section';

    var head = document.createElement('div');
    head.className = 'seat-sec-head';
    head.innerHTML = '<span class="ssh-name" style="color:' + sec.color + ';">' + sec.label + '</span>' +
                     '<span class="ssh-price">&#8377;' + movie.price[sec.priceKey] + ' per seat</span>';
    secEl.appendChild(head);

    sec.rows.forEach(function(row) {
      var rowWrap = document.createElement('div');
      rowWrap.className = 'seat-row-wrap';

      var lbl = document.createElement('span');
      lbl.className = 'seat-row-label';
      lbl.textContent = row;
      rowWrap.appendChild(lbl);

      var n = sec.count, mid = Math.floor(n / 2);
      for (var s = 1; s <= n; s++) {
        if (s === mid + 1) {
          var gap = document.createElement('span');
          gap.className = 'seat-gap';
          rowWrap.appendChild(gap);
        }
        var id = row + s;
        var st = seatState[id];
        var btn = document.createElement('button');
        btn.className = 'seat ' + st;
        btn.id = 'seat-' + id;
        btn.title = id;
        btn.textContent = id;
        if (st === 'bk') {
          btn.disabled = true;
        } else {
          (function(sid, pk) {
            btn.onclick = function() { toggleSeat(sid, pk); };
          })(id, sec.priceKey);
        }
        rowWrap.appendChild(btn);
      }
      secEl.appendChild(rowWrap);
    });
    wrap.appendChild(secEl);
  });
}

function toggleSeat(id, priceKey) {
  if (!seatState[id] || seatState[id] === 'bk') return;
  var el = document.getElementById('seat-' + id);
  if (seatState[id] === 'sel') {
    selSeats = selSeats.filter(function(s) { return s !== id; });
    seatState[id] = 'av';
    el.className = 'seat av';
  } else {
    if (selSeats.length >= 8) { alert('Maximum 8 seats per booking.'); return; }
    selSeats.push(id);
    seatState[id] = 'sel';
    el.className = 'seat sel';
  }
  updateSummary();
}

function getSeatPrice(id) {
  for (var i = 0; i < SEAT_CONFIG.length; i++) {
    var sec = SEAT_CONFIG[i];
    for (var j = 0; j < sec.rows.length; j++) {
      if (id.charAt(0) === sec.rows[j]) return movie.price[sec.priceKey];
    }
  }
  return movie.price.normal;
}

function getTotal() {
  return selSeats.reduce(function(s, id) { return s + getSeatPrice(id); }, 0);
}

function updateSummary() {
  var body = document.getElementById('summaryBody');
  var payBtn = document.getElementById('payBtn');
  if (!selDate || !selTheater || !selTime) {
    body.innerHTML = '<p class="bs-empty">Select a date and showtime to continue.</p>';
    payBtn.disabled = true;
    return;
  }
  var sub = getTotal(), fee = Math.round(sub * 0.05), total = sub + fee;
  var html = '';
  html += '<div class="bs-row"><span class="bs-label">Movie</span><span class="bs-val">' + movie.title + '</span></div>';
  html += '<div class="bs-row"><span class="bs-label">Date</span><span class="bs-val">' + selDateLabel + ' &bull; ' + fmtDate(selDate) + '</span></div>';
  html += '<div class="bs-row"><span class="bs-label">Show</span><span class="bs-val">' + selTime + '</span></div>';
  html += '<div class="bs-row"><span class="bs-label">Theater</span><span class="bs-val" style="font-size:11px;">' + selTheater + '</span></div>';
  html += '<hr class="bs-divider">';
  if (selSeats.length) {
    html += '<div class="bs-row"><span class="bs-label">Seats (' + selSeats.length + ')</span></div>';
    html += '<div class="bs-seat-chips">';
    selSeats.forEach(function(s) { html += '<span class="bs-chip">' + s + '</span>'; });
    html += '</div>';
    html += '<div class="bs-row"><span class="bs-label">Subtotal</span><span class="bs-val">&#8377;' + sub + '</span></div>';
    html += '<div class="bs-row"><span class="bs-label">Convenience Fee</span><span class="bs-val">&#8377;' + fee + '</span></div>';
    html += '<hr class="bs-divider">';
    html += '<div class="bs-total"><span>Total</span><span>&#8377;' + total + '</span></div>';
    html += '<p class="bs-note">Inclusive of all taxes</p>';
    payBtn.disabled = false;
  } else {
    html += '<p class="bs-empty" style="margin-top:8px;"><i class="fas fa-chair" style="font-size:22px;display:block;margin-bottom:8px;"></i>Select seats from the map above</p>';
    payBtn.disabled = true;
  }
  body.innerHTML = html;
}

function resetStep3() {
  selSeats = []; seatState = {};
  var sm = document.getElementById('seatMap');
  if (sm) sm.innerHTML = '';
  var s3 = document.getElementById('step3');
  if (s3) s3.classList.add('locked');
}

function fmtCard(el) {
  var v = el.value.replace(/\D/g, '').substring(0, 16);
  el.value = v.replace(/(.{4})/g, '$1 ').trim();
}

function initiatePayment() {
  if (!selSeats.length) return;
  var sub = getTotal();
  var total = sub + Math.round(sub * 0.05);
  if (typeof Razorpay !== 'undefined') {
    try {
      var rzp = new Razorpay({
        key: RAZORPAY_KEY,
        amount: total * 100,
        currency: 'INR',
        name: 'CineBook',
        description: movie.title + ' | ' + selSeats.join(', ') + ' | ' + selTime,
        handler: function(resp) { showSuccess(resp.razorpay_payment_id, total); },
        prefill: { name: '', email: '', contact: '' },
        notes: { movie: movie.title, theater: selTheater, date: selDate, time: selTime, seats: selSeats.join(',') },
        theme: { color: '#cc0c39' },
        modal: { ondismiss: function() {} }
      });
      rzp.on('payment.failed', function(r) { showFailure((r && r.error && r.error.description) || 'Your transaction was declined.'); });
      rzp.open();
      return;
    } catch (e) { console.warn('Razorpay error', e); }
  }
  document.getElementById('payAmount').textContent = 'Amount to Pay: ₹' + total;
  document.getElementById('payModal').classList.add('show');
}

function processPayment() {
  var card = document.getElementById('cardNum').value.replace(/\s/g, '');
  var exp = document.getElementById('cardExp').value;
  var cvv = document.getElementById('cardCvv').value;
  var name = document.getElementById('cardName').value.trim();
  if (card.length < 16) { alert('Please enter a valid 16-digit card number.'); return; }
  if (!exp || exp.length < 5) { alert('Please enter a valid expiry date (MM/YY).'); return; }
  if (cvv.length < 3) { alert('Please enter a valid CVV.'); return; }
  if (!name) { alert('Please enter the name on card.'); return; }
  document.getElementById('payModal').classList.remove('show');
  var sub = getTotal();
  var total = sub + Math.round(sub * 0.05);
  // Decline test card -> simulate a failed payment
  if (card === '4000000000000002') { showFailure('Your card was declined.'); return; }
  var fakeId = 'PAY_TEST_' + Date.now().toString(36).toUpperCase();
  showSuccess(fakeId, total);
}

function showSuccess(paymentId, total) {
  var bookingId = 'CB' + Date.now().toString(36).toUpperCase().slice(-8);
  var booking = {
    bookingId: bookingId, paymentId: paymentId, movie: movie.title,
    theater: selTheater, date: selDate, time: selTime,
    seats: selSeats.join(', '), total: total, bookedAt: new Date().toISOString()
  };
  var all = JSON.parse(localStorage.getItem('cb_bookings') || '[]');
  all.unshift(booking);
  localStorage.setItem('cb_bookings', JSON.stringify(all));
  document.getElementById('ticketInfo').innerHTML =
    '<div class="bms-ticket">' +
      '<div class="bmt-stub">' +
        '<div class="bmt-title">' + movie.title + '</div>' +
        '<div class="bmt-sub">' + movie.language + ' &bull; ' + movie.duration + ' &bull; (' + movie.year + ')</div>' +
      '</div>' +
      '<div class="bmt-grid">' +
        '<div class="bmt-cell"><span class="bmt-k">Date</span><span class="bmt-v">' + fmtDate(selDate) + '</span></div>' +
        '<div class="bmt-cell"><span class="bmt-k">Show</span><span class="bmt-v">' + selTime + '</span></div>' +
        '<div class="bmt-cell"><span class="bmt-k">Screen</span><span class="bmt-v">Audi 1</span></div>' +
        '<div class="bmt-cell"><span class="bmt-k">Seats (' + selSeats.length + ')</span><span class="bmt-v bmt-seats">' + selSeats.join(', ') + '</span></div>' +
      '</div>' +
      '<div class="bmt-venue"><i class="fas fa-map-marker-alt"></i> ' + selTheater + '</div>' +
      '<div class="bmt-perf"><span class="bmt-notch bmt-notch-l"></span><span class="bmt-notch bmt-notch-r"></span></div>' +
      '<div class="bmt-bottom">' +
        '<div class="bmt-qr">' + ticketQRImg(booking) + '</div>' +
        '<div class="bmt-meta">' +
          '<div class="bmt-mrow"><span class="bmt-k">Booking ID</span><span class="bmt-id">' + bookingId + '</span></div>' +
          '<div class="bmt-mrow"><span class="bmt-k">Amount Paid</span><span class="bmt-amt">&#8377;' + total + '</span></div>' +
          '<div class="bmt-mrow"><span class="bmt-k">Txn</span><span class="bmt-txn">' + paymentId + '</span></div>' +
          '<div class="bmt-scan"><i class="fas fa-qrcode"></i> Scan QR at the entrance</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  document.getElementById('successModal').classList.add('show');
}

function ticketQRImg(b) {
  var data = 'CineBook Ticket%0A' +
    'ID: ' + b.bookingId + '%0A' +
    'Movie: ' + encodeURIComponent(b.movie) + '%0A' +
    'Date: ' + b.date + ' ' + b.time + '%0A' +
    'Theater: ' + encodeURIComponent(b.theater) + '%0A' +
    'Seats: ' + encodeURIComponent(b.seats) + '%0A' +
    'Paid: INR ' + b.total;
  var url = 'https://api.qrserver.com/v1/create-qr-code/?size=120x120&margin=6&data=' + data;
  return '<img src="' + url + '" alt="Ticket QR" crossorigin="anonymous" width="104" height="104">';
}

function downloadTicket(elId, fileName) {
  var node = document.getElementById(elId);
  if (!node) return;
  if (typeof html2canvas === 'undefined') { window.print(); return; }
  html2canvas(node, { backgroundColor: '#15151b', scale: 2, useCORS: true }).then(function(canvas) {
    var link = document.createElement('a');
    link.download = (fileName || 'CineBook-Ticket') + '.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }).catch(function() { window.print(); });
}

function showFailure(reason) {
  document.getElementById('failInfo').innerHTML =
    '<div class="ti-row"><span class="ti-label">Movie</span><span class="ti-val">' + movie.title + '</span></div>' +
    (selTime ? '<div class="ti-row"><span class="ti-label">Show</span><span class="ti-val">' + selDate + ' &bull; ' + selTime + '</span></div>' : '') +
    (selSeats.length ? '<div class="ti-row"><span class="ti-label">Seats</span><span class="ti-val">' + selSeats.join(', ') + '</span></div>' : '') +
    '<div class="ti-row"><span class="ti-label">Status</span><span class="ti-val" style="color:#e53935;font-weight:800;">DECLINED</span></div>' +
    '<div class="ti-row"><span class="ti-label">Reason</span><span class="ti-val" style="color:#e53935;">' + (reason || 'Payment failed') + '</span></div>';
  document.getElementById('failModal').classList.add('show');
}



