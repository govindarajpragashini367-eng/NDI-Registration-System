// NDI Front-end Logic (jQuery + Ajax + JSON)
const API = '/api/citizens';

const rowHtml = (c) => `
  <tr data-ndi="${c.NDI_ID}">
    <td>${c.NDI_ID}</td>
    <td>${c.FirstName}</td>
    <td>${c.LastName}</td>
    <td>${c.DoB}</td>
    <td>${c.Email}</td>
    <td>${c.Phone}</td>
    <td>${(c.Occupation||[]).join(', ')}</td>
    <td>${c.Nationality||''}</td>
    <td>${c.Blood_Group||''}</td>
    <td>
      <button class="btn btn-sm btn-outline-danger btn-delete">Delete</button>
      <button class="btn btn-sm btn-outline-secondary btn-fill">Fill</button>
    </td>
  </tr>
`;

$(document).ready(function() {
  // 1) jQuery event handling + form validation
  $('#citizenForm').on('submit', function(e) {
    e.preventDefault();
    const payload = getFormData();
    if (!isValidDob(payload.DoB)) {
      toast('Invalid DoB format. Use DD-MM-YYYY', true);
      return;
    }
    // 2) Ajax POST with JSON
    $.ajax({
      url: API,
      method: 'POST',
      contentType: 'application/json',
      data: JSON.stringify(payload)
    })
    .done(citizen => {
      $('#citizenTableBody').prepend(rowHtml(citizen)); // 3) DOM manipulation
      toast('Citizen inserted ');
      $('#citizenForm')[0].reset(); // 4) jQuery form reset
    })
    .fail(err => toast(err.responseJSON?.error || 'Insert failed', true));
  });

  // Update by first name (Ajax PUT)
  $('#btnUpdateByFirst').on('click', function() {
    const firstName = $('#FirstName').val().trim();
    if (!firstName) return toast('Enter First Name to update', true);
    const payload = getFormData();
    $.ajax({
      url: API + '/update-by-firstname/' + encodeURIComponent(firstName),
      method: 'PUT',
      contentType: 'application/json',
      data: JSON.stringify(payload)
    })
    .done(info => toast(`Updated ${info.modified} record(s) `))
    .fail(err => toast(err.responseJSON?.error || 'Update failed', true));
  });

  // Update NDI by old NDI
  $('#btnUpdateNdi').on('click', function() {
    const oldNdi = $('#oldNdi').val();
    const newNdi = $('#newNdi').val();
    if (!oldNdi || !newNdi) return toast('Enter both old and new NDI', true);
    $.ajax({
      url: API + '/update-ndi/' + oldNdi,
      method: 'PUT',
      contentType: 'application/json',
      data: JSON.stringify({ newNdi })
    })
    .done(updated => {
      toast('NDI updated');
      // 5) jQuery selector + replace row
      const $row = $('#citizenTableBody').find(`tr[data-ndi="${oldNdi}"]`);
      if ($row.length) $row.replaceWith(rowHtml(updated));
    })
    .fail(err => toast(err.responseJSON?.error || 'Update failed', true));
  });

  // Table actions: delete + fill form
  $('#citizenTableBody').on('click', '.btn-delete', function() {
    const ndi = $(this).closest('tr').data('ndi');
    if (!confirm('Delete citizen ' + ndi + '?')) return;
    $.ajax({ url: API + '/by-ndi/' + ndi, method: 'DELETE' })
      .done(res => { $(e= $(this).closest('tr')).fadeOut(200, () => e.remove()); toast('Deleted 🗑️'); })
      .fail(err => toast(err.responseJSON?.error || 'Delete failed', true));
  });
  $('#citizenTableBody').on('click', '.btn-fill', function() {
    const $tr = $(this).closest('tr');
    // 6) jQuery to fill form from row
    $('#NDI_ID').val($tr.find('td:eq(0)').text());
    $('#FirstName').val($tr.find('td:eq(1)').text());
    $('#LastName').val($tr.find('td:eq(2)').text());
    $('#DoB').val($tr.find('td:eq(3)').text());
    $('#Email').val($tr.find('td:eq(4)').text());
    $('#Phone').val($tr.find('td:eq(5)').text());
    $('#Occupation').val($tr.find('td:eq(6)').text());
    $('#Nationality').val($tr.find('td:eq(7)').text());
    $('#Blood_Group').val($tr.find('td:eq(8)').text());
    toast('Form filled from row ');
  });

  // Clear actions
  $('#btnClear').on('click', () => $('#citizenForm')[0].reset());
  $('#btnClearTable').on('click', () => $('#citizenTableBody').empty());

  // Fetch all
  $('#btnFetchAll').on('click', function() {
    $.getJSON(API, data => {
      const rows = data.map(rowHtml).join('');
      $('#citizenTableBody').html(rows);
      toast(`Loaded ${data.length} record(s)`);
    });
  });

  // Searches (Ajax GET)
  $('#btnSearchNdi').on('click', () => search(`/by-ndi/${$('#searchNdi').val()}`, true));
  $('#btnSearchFirst').on('click', () => search(`/by-firstname/${encodeURIComponent($('#searchFirst').val())}`));
  $('#btnSearchLast').on('click', () => search(`/by-lastname/${encodeURIComponent($('#searchLast').val())}`));
  $('#btnSearchDob').on('click', () => search(`/by-dob/${$('#searchDob').val()}`));
  $('#btnSearchEmail').on('click', () => search(`/by-email/${encodeURIComponent($('#searchEmail').val())}`));
  $('#btnSearchPhone').on('click', () => search(`/by-phone/${encodeURIComponent($('#searchPhone').val())}`));
  $('#btnSearchOcc').on('click', () => search(`/by-occupation/${encodeURIComponent($('#searchOcc').val())}`));

  // 7) jQuery input masking (basic) for DoB
  $('#DoB, #searchDob').on('input', function() {
    this.value = this.value.replace(/[^\d-]/g, '').slice(0, 10);
  });
});

function getFormData() {
  const occText = $('#Occupation').val().trim();
  const occArr = occText ? occText.split(',').map(s => s.trim()).filter(Boolean) : [];
  return {
    NDI_ID: Number($('#NDI_ID').val()),
    FirstName: $('#FirstName').val().trim(),
    LastName: $('#LastName').val().trim(),
    DoB: $('#DoB').val().trim(),
    Email: $('#Email').val().trim(),
    Phone: $('#Phone').val().trim(),
    Occupation: occArr,
    Nationality: $('#Nationality').val().trim(),
    Blood_Group: $('#Blood_Group').val()
  };
}

// Ajax search helper
function search(path, single=false) {
  $.getJSON(API + path)
    .done(res => {
      const rows = single ? [res].map(rowHtml).join('') : res.map(rowHtml).join('');
      $('#citizenTableBody').html(rows);
      const count = single ? (res?1:0) : res.length;
      toast(`Found ${count} record(s)`);
    })
    .fail(() => {
      $('#citizenTableBody').empty();
      toast('No results', true);
    });
}

// Simple DoB validation
function isValidDob(s) {
  return /^\d{2}-\d{2}-\d{4}$/.test(s);
}

// 8) jQuery toast-like helper (DOM insert + effects)
function toast(msg, isErr=false) {
  const $t = $(`<div class="toast-msg ${isErr?'err':''}">${msg}</div>`)
    .hide().appendTo('body').fadeIn(150);
  setTimeout(() => $t.fadeOut(300, () => $t.remove()), 1800);
}