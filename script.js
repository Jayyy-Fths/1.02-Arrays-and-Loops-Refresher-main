// Demo data array we will use in all examples
const foods = ['Pizza', 'Tacos', 'Ice Cream', 'Burgers', 'Pasta'];

// helper function: will display whatever HTML/text we pass into the #out div
function render(html) {
  document.getElementById('out').innerHTML = html;
}

/* 
  1) listFoods()
     - Use a for...of loop
     - Output all foods into the #out div (as <p> tags or list items)
*/
function listFoods() {
  let html = '';
  for (const food of foods) {
    html += `<p>${food}</p>`;
  }
  render(html);
}

/* 
  2) numberedFoods()
     - Use a classic for loop with index
     - Output foods as an ordered list (<ol><li>...</li></ol>)
*/
function numberedFoods() {
  let html = '<ol>';
  for (let i = 0; i < foods.length; i++) {
    html += `<li>${foods[i]}</li>`;
  }
  html += '</ol>';
  render(html);
}

/* 
  3) filterFoods()
     - Prompt the user for a letter
     - Loop through foods
     - Only show foods that start with that letter
     - If no matches, display a "not found" message
*/
function filterFoods() {
  const letter = prompt('Enter a letter to filter foods:');
  if (!letter) return;

  const lower = letter.toLowerCase();
  let html = '';
  let found = false;

  for (const food of foods) {
    if (food.toLowerCase().startsWith(lower)) {
      html += `<p>${food}</p>`;
      found = true;
    }
  }

  if (!found) {
    html = `<p>No foods found starting with "${letter.toUpperCase()}".</p>`;
  }

  render(html);
}

/* 
  4) forEachFoods()
     - Use foods.forEach()
     - Output each food as a Bootstrap card
*/
function forEachFoods() {
  let html = '<div class="row justify-content-center">';
  foods.forEach(food => {
    html += `
      <div class="col-md-3">
        <div class="card text-center m-2 shadow-sm">
          <div class="card-body">
            <h5 class="card-title">${food}</h5>
          </div>
        </div>
      </div>
    `;
  });
  html += '</div>';
  render(html);
}

// ---- Event listeners (buttons) ----
document.getElementById('btnList').addEventListener('click', listFoods);
document.getElementById('btnNums').addEventListener('click', numberedFoods);
document.getElementById('btnFilter').addEventListener('click', filterFoods);
document.getElementById('btnForEach').addEventListener('click', forEachFoods);

// --------------- STUDENT WORK SECTION ---------------

/* 
  Task 1 — Uppercase List
*/
function uppercaseList() {
  const upperFoods = foods.map(food => food.toUpperCase());
  let html = '<ul>';
  upperFoods.forEach(food => (html += `<li>${food}</li>`));
  html += '</ul>';
  render(html);
}

/* 
  Task 2 — Reverse List
*/
function reverseList() {
  const reversed = [...foods].reverse();
  let html = '<ul>';
  reversed.forEach(food => (html += `<li>${food}</li>`));
  html += '</ul>';
  render(html);
}

/* 
  Task 3 — Random Food Picker
*/
function randomFoodPicker() {
  const randomIndex = Math.floor(Math.random() * foods.length);
  const pickedFood = foods[randomIndex];
  const html = `
    <div class="card text-center shadow-sm mx-auto" style="width: 18rem;">
      <div class="card-body">
        <h5 class="card-title text-primary">Today's Pick</h5>
        <p class="card-text fs-5">${pickedFood}</p>
      </div>
    </div>
  `;
  render(html);
}

/* 
  Task 4 — Word Lengths
*/
function wordLengths() {
  let html = '<ul>';
  foods.forEach(food => {
    html += `<li>${food} — ${food.length} letters</li>`;
  });
  html += '</ul>';
  render(html);
}

// ---- Event listeners for new buttons ----
document.getElementById('btnUppercase').addEventListener('click', uppercaseList);
document.getElementById('btnReverse').addEventListener('click', reverseList);
document.getElementById('btnRandom').addEventListener('click', randomFoodPicker);
document.getElementById('btnLengths').addEventListener('click', wordLengths);
