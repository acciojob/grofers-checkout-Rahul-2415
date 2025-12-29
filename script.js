const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
	const priceCells = document.querySelectorAll(".price");
  
  
  let total = 0;
  priceCells.forEach(cell => {
    total += Number(cell.textContent);
  });

  
  const table = document.querySelector("table");
  const existingTotalRow = table.querySelector(".total-row");
  if (existingTotalRow) {
    existingTotalRow.remove();
  }

  const row = document.createElement("tr");
  row.className = "total-row"; 
  const cell = document.createElement("td");
  cell.colSpan = 2; 
  cell.textContent = `Total Price: Rs ${total}`;
  row.appendChild(cell);
  table.appendChild(row);
//Add your code here
  
};

getSumBtn.addEventListener("click", getSum);

