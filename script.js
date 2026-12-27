const itemsBody = document.querySelector("#items");
const subtotalEl = document.querySelector("#subtotal");
const totalEl = document.querySelector("#total");

function money(value) {
  return new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" }).format(value);
}

function addItem(description = "", quantity = 1, unitCost = 0) {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td><input aria-label="Description" placeholder="e.g. Concrete" value="${description}"></td>
    <td><input aria-label="Quantity" type="number" min="0" step="0.01" value="${quantity}"></td>
    <td><input aria-label="Unit cost" type="number" min="0" step="0.01" value="${unitCost}"></td>
    <td class="line-total">$0.00</td>
    <td><button class="remove" type="button" aria-label="Remove item">Remove</button></td>
  `;
  row.querySelectorAll("input").forEach(input => input.addEventListener("input", updateTotals));
  row.querySelector(".remove").addEventListener("click", () => {
    row.remove();
    updateTotals();
  });
  itemsBody.appendChild(row);
  updateTotals();
}

function updateTotals() {
  let subtotal = 0;
  for (const row of itemsBody.rows) {
    const quantity = Math.max(0, Number(row.cells[1].querySelector("input").value) || 0);
    const unitCost = Math.max(0, Number(row.cells[2].querySelector("input").value) || 0);
    const lineTotal = quantity * unitCost;
    row.querySelector(".line-total").textContent = money(lineTotal);
    subtotal += lineTotal;
  }
  subtotalEl.textContent = money(subtotal);
  totalEl.textContent = money(subtotal);
}

document.querySelector("#add-item").addEventListener("click", () => addItem());
addItem("Concrete", 2, 180);
addItem("Timber", 10, 12.5);
addItem("Labour", 4, 45);
