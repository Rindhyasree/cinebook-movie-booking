function getBookings() {
  return JSON.parse(localStorage.getItem('cb_bookings') || '[]');
}

// Formats an ISO date (YYYY-MM-DD) into a BookMyShow-style label, e.g. "Tue, 05 Jul".
function fmtDate(iso) {
  if (!iso || iso.indexOf('-') < 0) return iso || '';
  var days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  var months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var p = iso.split('-');
  var d = new Date(+p[0], +p[1] - 1, +p[2]);
  if (isNaN(d.getTime())) return iso;
  return days[d.getDay()] + ', ' + ('0' + d.getDate()).slice(-2) + ' ' + months[d.getMonth()];
}

function posterFor(title) {
  if (typeof movies === 'undefined') return null;
  var m = movies.filter(function(x) { return x.title === title; })[0];
  return m ? (m.poster || null) : null;
}

function bookingQR(b) {
  var data = 'CineBook Ticket%0A' +
    'ID: ' + b.bookingId + '%0A' +
    'Movie: ' + encodeURIComponent(b.movie) + '%0A' +
    'Date: ' + b.date + ' ' + b.time + '%0A' +
    'Theater: ' + encodeURIComponent(b.theater) + '%0A' +
    'Seats: ' + encodeURIComponent(b.seats) + '%0A' +
    'Paid: INR ' + b.total;
  return 'https://api.qrserver.com/v1/create-qr-code/?size=120x120&margin=8&data=' + data;
}

function downloadTicket(elId, fileName) {
  var node = document.getElementById(elId);
  if (!node) return;
  if (typeof html2canvas === 'undefined') { window.print(); return; }
  html2canvas(node, { backgroundColor: '#1c1c24', scale: 2, useCORS: true }).then(function(canvas) {
    var link = document.createElement('a');
    link.download = (fileName || 'CineBook-Ticket') + '.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }).catch(function() { window.print(); });
}

function renderBookings() {
  var wrap = document.getElementById('bookingsList');
  if (!wrap) return;
  var list = getBookings();
  if (!list.length) {
    wrap.innerHTML =
      '<div style="text-align:center;padding:60px 20px;color:var(--text3);">' +
        '<i class="fas fa-ticket-alt" style="font-size:48px;display:block;margin-bottom:16px;opacity:.4;"></i>' +
        '<p style="font-size:15px;margin-bottom:18px;">You have no bookings yet.</p>' +
        '<a href="index.html" class="btn-primary"><i class="fas fa-film"></i> Browse Movies</a>' +
      '</div>';
    return;
  }
  var html = '<div class="bookings-grid">';
  list.forEach(function(b, i) {
    var poster = posterFor(b.movie);
    var when = b.bookedAt ? new Date(b.bookedAt).toLocaleString() : '';
    html +=
      '<div class="booking-card" id="bcard-' + i + '">' +
        '<div class="bc-poster" ' + (poster ? 'style="background-image:url(\'' + encodeURI(poster) + '\');"' : '') + '></div>' +
        '<div class="bc-body">' +
          '<div class="bc-top">' +
            '<h3>' + b.movie + '</h3>' +
            '<span class="bc-id">' + b.bookingId + '</span>' +
          '</div>' +
          '<div class="ti-row"><span class="ti-label">Theater</span><span class="ti-val">' + b.theater + '</span></div>' +
          '<div class="ti-row"><span class="ti-label">Date &amp; Time</span><span class="ti-val">' + fmtDate(b.date) + ' &bull; ' + b.time + '</span></div>' +
          '<div class="ti-row"><span class="ti-label">Seats</span><span class="ti-val">' + b.seats + '</span></div>' +
          '<div class="ti-row"><span class="ti-label">Amount Paid</span><span class="ti-val" style="color:#4caf50;font-weight:800;">&#8377;' + b.total + '</span></div>' +
          '<div class="ti-row"><span class="ti-label">Txn ID</span><span class="ti-val" style="font-size:10px;word-break:break-all;">' + b.paymentId + '</span></div>' +
          '<div class="ti-qr"><img src="' + bookingQR(b) + '" alt="Ticket QR" crossorigin="anonymous" width="120" height="120"><span>Scan at theater entrance</span></div>' +
          (when ? '<div class="bc-when">Booked on ' + when + '</div>' : '') +
          '<div class="bc-actions">' +
            '<button class="btn-print" onclick="downloadTicket(\'bcard-' + i + '\',\'CineBook-' + b.bookingId + '\')"><i class="fas fa-download"></i> Download</button>' +
            '<button class="btn-cancel-pay" style="flex:1;" onclick="cancelBooking(' + i + ')"><i class="fas fa-times"></i> Cancel</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  });
  html += '</div>';
  wrap.innerHTML = html;
}

function cancelBooking(idx) {
  if (!confirm('Cancel this booking? This cannot be undone.')) return;
  var list = getBookings();
  list.splice(idx, 1);
  localStorage.setItem('cb_bookings', JSON.stringify(list));
  renderBookings();
}

function clearAllBookings() {
  var list = getBookings();
  if (!list.length) { alert('No bookings to clear.'); return; }
  if (!confirm('Delete all ' + list.length + ' booking(s)? This cannot be undone.')) return;
  localStorage.removeItem('cb_bookings');
  renderBookings();
}
