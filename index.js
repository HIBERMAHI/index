// 1

const storeName = "NYONDO General Hardware LTD"
let minimumStockLevel = 50
let isStoreOpen = true
const closedDepartments = null
let currentManager 
  
// 2
 console.log(`store name is of type : ${typeof  storeName}`)
 console.log(`minimum stock level  is of type : ${typeof  minimumStockLevel}`)
 console.log(`is store open is of type : ${typeof  isStoreOpen}`)
 console.log(`closed department  is of type : ${typeof  closedDepartments}`)
 console.log(`current manager is of type : ${typeof  currentManager}`)


//  3
//  i chose const for store name because a store name doesn't change it remains the same forever and there is no need of updating or changing it
// I chose let for minimumStockLevel because this can be updated later on adding new stock
//   I chose let for isStoreOpen because there are two options either open or closed ,so this one can be updated also later in the system when condition changes
// I chose const for closedDepartments because these are closed forever and will never be changed , so there will be no need to allow room for changing them later
// I chose let for currentManager because any time another manager can replace the current , so there is need to give room for changing it later

// 4
let supplier = "  john HARDWARE  "
let cleanSupplierName = supplier
.trim()
.toLowerCase()
.split(" ")
.map(word => word.charAt(0).toUpperCase() + word.slice(1))
.join(" ")
console.log(`"Supplier Name:  [${cleanSupplierName}]"`)
if(cleanSupplierName.length > 2 && cleanSupplierName === "John Hardware"){
    console.log("valid supplier name")
}else {
    console.log("invalid supplier name")
}
let phoneNumber = "2568973018"
if(phoneNumber.startsWith("256") && phoneNumber.length === 10 ){
    console.log("valid ugandan number")
}else{
    console.log("invalid ugandan phone number")
}

let product = " iron sheets - box of 20"
let productDescription = product.trim()
.toUpperCase()
.replace("-", ":")
console.log(productDescription)

const category = 'ROOFING'
const itemId = 204
const branchCode = 'KLA'
let code = `NYD-${category}-${branchCode}-${itemId}`
console.log(code)

    try{
        let userRole = 'Sales Attendant'
        if(userRole === 'Store Manager'){
            console.log("register new stock")
        } else if(userRole === 'Sales Attendant'){
            throw new Error("can't record sales")
        }
    } catch(error){
        console.log("sales attendant can't register new stock ")
    }
let sellingPriceUgx = "50000Ugx"
let sellingPrice = Number(sellingPriceUgx)
console.log(typeof sellingPrice)
    
    function checkStockInventory(quantityOrdered, sellingPrice , costPrice){
if(quantityOrdered >= 10 && sellingPrice> costPrice){
    console.log("Stock entry valid")
}else{
    console.log("stock entry invalid")
}
    }
    checkStockInventory(200, 50000, 40000)

    let hardwareStock = ['Iron Sheets', 'Cement Bags', 'Steel Bars', 'Paint(20L)', 'PVC pipes']
    hardwareStock.push('binding Wire')
    hardwareStock.shift()

    console.log(hardwareStock)
    console.log(hardwareStock.includes('Cement Bags'))
    console.log(hardwareStock.length)
    let branchStock = ['Nails', 'Bolts']
    let combined = hardwareStock.concat(branchStock)
    console.log(combined)


    function calculateSalesAmount(quantityInUnits, pricePerUnit){
    if( pricePerUnit !== 'number'  || quantityInUnits <0){
        return "Invalid input";
    }else {
        return quantityInUnits * pricePerUnit
    }
    }
let total = calculateSalesAmount(6,30000)
console.log(total)
const validateNIN = (nin)=>{
    if(nin.length === 14){
        return true
    }else{
        return false
    }
}
console.log(validateNIN("12345678901234"))

function  getUserRole(userRole){
    switch (userRole){
        case 'Store Manager':
            console.log('stock and pricing');
            break;
            case 'Sales Attendant':
                console.log('Sales and Receipts');
                break;
                case 'Accounts':
                    console.log('Full Reports');
                    break;
                    default:
                        console.log('unathorised')
    }
}
let result2 = getUserRole('Sales Attendant')
console.log(result2)

function createSaleRecord(itemName, quantity, buyerContact, amountPaid,isCredit){
    return{
        itemName,
        quantity,
        buyerContact,
        amountPaid,
        isCredit
    }
}
const Record = createSaleRecord('cement', 5,'0789730185',4000000, false)
Record.branch = 'Kampala Main'
Record.isCredit = true
Record.dueDate = new   Date()
let record5 = Object.keys(Record)
console.log(record5)

// 16

let weeklyDeposits = [1000,20000,30000,4000, 5000, 6000, 6000]
let tota4 = 0
for(let d = 0; d < weeklyDeposits.length; d++){
tota4 = tota4 + weeklyDeposits[d]
}
let average = tota4/weeklyDeposits.length
console.log('The total is', tota4)
console.log('the average is', average)

const createSalesRecord =  [
    {item: 'nails', isCredit:true},
    {item : 'cement', isCredit:false},
    {item:'hammer', isCredit: false},
    {item :'soldering wire', isCredit:true},
    {item: 'wheel barrow', isCredit:true}
]
let creditCount = 0
for(const sales of createSalesRecord){
    if(!sales.isCredit === true)continue;
    creditCount++
}
console.log(creditCount)
const inventory = [
    {itemName: 'cement', quantity: 45},
    {itemName:'nails', quantity: 0},
    {itemName:'hammer', quantity: 2}
]
let outOfStock = 0
for(const item of inventory){
    if(item.quantity === 0)break;
    outOfStock++
}
console.log("Alert: [nails] are out of stock" , outOfStock)

const procurementRecords = [
    {
        id: 23,
        supplierName: 'mahi',
        itemName: 'cement',
        quantityInUnits: 30,
        costInUgx: 400000,
        deliveryDate: new Date(),
    },
    {
        id: 67,
        supplierName: 'hiber',
        itemName: 'nails',
        quantityInUnits: 80,
        costInUgx: 800000,
        deliveryDate: new Date(),
    },
    {
        id: 34,
        supplierName: 'mage',
        itemName: 'hammers',
        quantityInUnits: 54,
        costInUgx: 9870000,
        deliveryDate: new Date(),
    },
    {
        id: 76,
        supplierName: 'suma',
        itemName: 'Iron sheets',
        quantityInUnits: 87,
        costInUgx: 321000,
        deliveryDate: new Date(),
    },
    {
        id:54,
        supplierName: 'sumi',
        itemName: 'PVC pipes',
        quantityInUnits: 70,
        costInUgx:890000,
        deliveryDate: new Date(),
    },
    {
        id: 49,
        supplierName: 'maya',
        itemName: 'wood',
        quantityInUnits: 70,
        costInUgx: 9340000,
        deliveryDate: new Date(),
    }
]
console.log(procurementRecords)


// 17
const newArray = procurementRecords.map((record)=>{
    return{
        ...record,
        costPerUnit:record.costInUgx /record.quantityInUnits
    }
})
console.log(newArray)


// 18
const array5 = procurementRecords.filter(record5 => record5.quantityInUnits >=50)
console.log('Filtered array', array5.length)
// 19

const totalCost = procurementRecords.reduce((sum,record5)=>  sum + record5.costInUgx ,0)
const totalQuantity = procurementRecords.reduce((sum, record5)=> sum + record5.quantityInUnits, 0)
console.log(`The total cost is ${totalCost}`)
console.log(`The total quantity in units is ${totalQuantity}`)


// 20
// a
function getUniqueSuppliers(procurementRecords) {
    const suppliersSet = new Set(procurementRecords.map(record => record.supplierName));
    return Array.from(suppliersSet); // convert Set back to array
}

const authorizedRoles = new Set(["Store Manager", "Accounts/Admin"]);

function canRegisterStock(role) {
    return authorizedRoles.has(role);
}

// Usage
console.log(getUniqueSuppliers(procurementRecords));
console.log(canRegisterStock("Store Manager")); // true
console.log(canRegisterStock("Cashier"));       // false

//  b

const nyondoPriceList = new Map([
    ["Cement", 50000],
    ["Paint", 30000],
    ["Iron Sheets", 70000],
    ["Nails", 500],
    ["Hammer", 20000]
]);

function calculateSaleTotal(itemName, quantityInUnits) {
    if (!nyondoPriceList.has(itemName)) {
        return "Item not found";
    }
    const pricePerUnit = nyondoPriceList.get(itemName);
    return pricePerUnit * quantityInUnits;
}

// Usage
console.log(calculateSaleTotal("Cement", 10)); // 500000
console.log(calculateSaleTotal("Wheelbarrow", 2)); // "Item not found"

// Iterate over Map
for (const [item, price] of nyondoPriceList) {
    console.log(`${item}: ${price} UGX`);
}

// Find highest-priced item
const prices = Array.from(nyondoPriceList.values());
const highestPrice = prices.reduce((max, price) => Math.max(max, price), 0);
console.log("Highest price:", highestPrice);
