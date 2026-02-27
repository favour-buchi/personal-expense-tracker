const balanceEl = document.querySelector('#balance-total')
const incomeEl = document.querySelector('#money-plus')
const expenseEl = document.querySelector('#money-minus')

const transactionForm = document.querySelector('form')
const typeInput = document.querySelector('#text')
const amountInput = document.querySelector('#amount')

const transactionList = document.querySelector('#list')
const deleteBtn = document.querySelector('#delete-btn')

let transactions = [
  // { type: 'Freelance Project', amount: 5000},
  // { type: 'New Laptop', amount: -800},
  // { type: 'Iphone XR', amount: -200},

]

function init() {
  const data = JSON.parse(localStorage.getItem('transactions'))


  if (!data) return
  transactions = data

  render(transactions)
  updateValues(transactions)
}

init()

function setLocalStorage() {
  localStorage.setItem('transactions', JSON.stringify(transactions) )
}

function updateValues(transaction) {
  if (transaction == []) return

  const amounts = transaction.map(txn => txn.amount )
  const total = amounts.reduce( (acc, curr) => acc += curr)
  const income = amounts.filter(curr => curr > 0).reduce( (acc, curr) => acc += curr, 0)
  const expenses = amounts.filter(curr => curr < 0).reduce((acc, curr) => acc += curr, 0)
  // income += +formObject.amount
  // const formatIncome = formatCur(income, 'en-US', 'USD')
    
    // balance = income + expense
  balanceEl.textContent = `$${total.toLocaleString()}`
  incomeEl.textContent =  `+$${income.toLocaleString()}`
  expenseEl.textContent = `-$${Math.abs(expenses).toLocaleString()}`

}

// updateValues(transactions)
// render(transactions)

function render(transaction) {
  if (transaction == []) return

  const markup = transaction.map(txn => {
    return `
        <li class="${txn.amount > 0 ? 'plus' : 'minus'} transaction" data-id = "${txn.id}">
            ${txn.type} <span>${txn.amount > 0 ? '+' : '-'}$${Math.abs(txn.amount)}</span>
           <button class="delete-btn" >×</button>
        </li>`
  }).join('')
  transactionList.innerHTML = ''
  transactionList.insertAdjacentHTML('afterbegin', markup)

}

// render(transactions)

transactionForm.addEventListener('submit', function(e) {
    e.preventDefault()

    const formObject = Object.fromEntries(new FormData(this))

    const data = {
      type: formObject.type,
      amount: +formObject.amount,
      id : (Date.now() + '').slice(-10)
    }

    transactions.push(data)
    updateValues(transactions)
    render(transactions)

    typeInput.value = ''
    amountInput.value = ''

    setLocalStorage()
})


transactionList.addEventListener('click', function(e) {
  const button = e.target.closest('.delete-btn')

  if (button) {
    const transactionEl = button.closest('.transaction')
    
    const delIndex = transactions.findIndex( txn => txn.id === transactionEl.dataset.id)
    transactions.splice(delIndex, 1)

    // console.log(transactions)
    render(transactions)
    updateValues(transactions)
    setLocalStorage()

  }
})


