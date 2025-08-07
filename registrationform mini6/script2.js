document.getElementById('registerform').addEventListener('submit', function (e) {
  e.preventDefault(); // prevent form from refreshing the page

  // Get form values
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const aadhar = document.getElementById('aadhar').value.trim();
  const gender = document.querySelector('input[name="type"]:checked')?.value || 'Not specified';

  // Validation (optional but useful)
  if (!name || !email || !aadhar) {
    alert("Please fill in all fields!");
    return;
  }

  // Create new row
  const newRow = document.createElement('tr');
  newRow.innerHTML = `
    <td>${name}</td>
    <td>${email}</td>
    <td>${aadhar}</td>
    <td>${gender}</td>
  `;

  // Append row to table body
  document.getElementById('tableBody').appendChild(newRow);

  // Clear form after submission
  document.getElementById('registerform').reset();
});

