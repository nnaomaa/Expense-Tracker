const expenses = [];

function addExpenses() {
    const expensesInput = document.getElementById('expenseName');
    const amountInput = document.getElementById('expenseAmount');
    const categorySelect = document.getElementById('expenseCategory');

    const name = expensesInput.value.trim();
    const amount = parseFloat(amountInput.value);
    const category = categorySelect.value;

    if (!name || isNaN(amount) || amount <= 0 || !category) {
        alert('Please fill in all fields with valid values.');
        return;
    }

    expenses.push({ name, amount, category });

    
    expensesInput.value = '';
    amountInput.value = '';
    categorySelect.selectedIndex = 0; 
    updateList();
}

function updateList() {
    
    const tbody = document.getElementById('expenseTable');
    tbody.innerHTML = '';
    let total = 0;

    expenses.forEach((expense, index) => {
        total += expense.amount;
        
        
        const row = document.createElement('tr'); 
        row.innerHTML = `
            <td>${expense.name}</td>
            <td>$${expense.amount.toFixed(2)}</td>
            <td>${expense.category}</td>
            
            <td>
                <button class="edit-btn" onclick="editExpense(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteExpense(${index})">Delete</button>
            </td>
        `;

    });

    const totalFormatted = total.toFixed(2);
    document.getElementById('finalTotal').textContent = `Total: $${totalFormatted}`;
}

function editExpense(index) {
    const expense = expenses[index];
    const fixedName = prompt('Edit the Expense Name:', expense.name);
    if (fixedName === null) 
        return;

    const fixedAmount = parseFloat(prompt('Edit the Amount:', expense.amount));
    if (isNaN(fixedAmount) || fixedAmount <= 0) {
        alert('Amount isnt valid.');
        return;
    }

    const fixedCategory = prompt('Edit the Category:', expense.category);

    if (fixedCategory === null) 
        return;

    expenses[index] = 
    {
        name: fixedName.trim() || expense.name,
        amount: fixedAmount,
        category: fixedCategory.trim() || expense.category
    };
    updateList();
}

function deleteSection(index) {
    expenses.splice(index, 1);
    updateList();
}


