function getLowStockItems(inventory, threshold) {
  var lowStock = [];  
  for (var i = 0; i < inventory.length; i++) {
    if (inventory[i].quantity <= threshold) {
      lowStock.push(inventory[i]);
    }
  } 
  lowStock.sort(function(a, b) {
    return a.quantity - b.quantity;
  });
  
  var result = [];
  for (var j = 0; j < lowStock.length; j++) {
    result.push(lowStock[j].name);
  } 
  return result;
}
const inventory = [
  {name: "Pump Seal", quantity: 3},
  {name: "Bolt M12",  quantity: 120},
  {name: "Filter",    quantity: 5},
  {name: "Gasket",    quantity: 1}
];
console.log(getLowStockItems(inventory, 5)); // → ["Gasket", "Pump Seal", "Filter"]