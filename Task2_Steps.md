# Task 2 — How to Add a New Service (Example: Find by Nationality)

This is a step-by-step guide to add a NEW API + UI feature. We'll add **Find Citizen by Nationality**.

## 1) Update Route
Edit `routes/citizens.js` and add:

```js
// Find Citizen by Nationality
router.get('/by-nationality/:nation', async (req, res) => {
  const regex = new RegExp(`^${req.params.nation}$`, 'i');
  const results = await Citizen.find({ Nationality: regex });
  res.json(results);
});
```

## 2) (Optional) Update Model
`models/Citizen.js` already has `Nationality`. No change needed.

## 3) Update Frontend (UI)
In `public/index.html`, add an input group in the Search section:

```html
<div class="col-md-6 col-lg-4">
  <div class="input-group input-group-sm">
    <span class="input-group-text">Nationality</span>
    <input type="text" id="searchNation" class="form-control">
    <button class="btn btn-outline-primary" id="btnSearchNation">Go</button>
  </div>
</div>
```

## 4) Update Frontend (JS)
In `public/app.js`, add a handler:

```js
$('#btnSearchNation').on('click', () => search(`/by-nationality/${encodeURIComponent($('#searchNation').val())}`));
```

## 5) Test via Postman / Browser
- `GET http://localhost:3000/api/citizens/by-nationality/Sri%20Lankan`

## 6) Demo Script (Viva)
1. Explain requirement
2. Show code change in `routes/citizens.js`
3. Restart server (if needed)
4. Use UI to search by nationality
5. Explain how regex enables case-insensitive exact matches
6. Mention input validation & security considerations (rate limit, sanitize, indexes)
