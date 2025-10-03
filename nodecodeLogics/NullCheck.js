let obj;
obj = { a:{ b: { c: { d:'sundar'}}}};
console.log(obj.a?.b?.c?.d ?? "X");