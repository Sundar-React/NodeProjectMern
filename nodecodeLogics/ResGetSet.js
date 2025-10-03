const o = {}; 
let bValue = 38;
Object.defineProperty(o, "b", {
  get() {
    return bValue;
  },
  set(newValue) {
    bValue = newValue;
  },
});
o.b = 90;
console.log(o.b); // 38
