function summarizeWorkOrders(workOrders) {
  var total = workOrders.length;  
  var open = workOrders.filter(function(wo) {
    return wo.status === 'OPEN';
  }).length;  
  var closed = workOrders.filter(function(wo) {
    return wo.status === 'CLOSE';
  }).length;  
  var totalHours = workOrders.reduce(function(sum, wo) {
    return sum + wo.labourHours;
  }, 0); 
  var avgLabourHours = parseFloat((totalHours / total).toFixed(1)); 
  return {
    total: total,
    open: open,
    closed: closed,
    avgLabourHours: avgLabourHours
  };
}
const wos = [
  {id: "WO1001", status: "OPEN",  labourHours: 3.5},
  {id: "WO1002", status: "CLOSE", labourHours: 6.0},
  {id: "WO1003", status: "OPEN",  labourHours: 2.0}
];
console.log(summarizeWorkOrders(wos));
