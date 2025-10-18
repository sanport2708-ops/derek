// Array Methods in javascript continuation
// Unshift, IndexOf, concat, shift, slice, pop, push & includes are some of the array method in javascript.
let A = ["ada","obi","bobo"]
console.log(A.unshift("valentine"))
console.log(A)

let B = ["ada","obi","bobo"]
console.log(B.indexOf("ada"))

let a = ["ada","obi","bobo"]
let b = ["coma","dot"]
let c = a.concat(b)
console.log(c)

let D = ["ada","obi","bobo"]
console.log(D.shift())
console.log(D);

console.log("slicemethod")
let d = ["ada","obi","bobo","valentine"]
let e = d.slice(1,4)
console.log(e);


let E = ["ada","obi","bobo"]
console.log(E.pop());
console.log(E);

let F = ["ada","obi","bobo"]
console.log(F.push("valentine"));
console.log(F);

// reverse method in javascript used to reverse the data in an array
let G = [1,2,3,4]
let H = G.reverse()
console.log(H);

// sort method in javascript used to arrange te data in an array
let I = ["banana","apple","orange"]
let J = I.sort()
console.log(J);

let K = [9,8,7,6]
let L = K.sort()
console.log(L)

let M = ["ac","ad","ab","bc"]
let N = M.sort()
console.log(N);

let O = [2,4,5,1,9,3,6,10,8,7]
let P = O.sort()
console.log(P);

// join method in javascript used turn everything in the array to a string
let Q = ["am","you","me","them"]
let R = Q.join()
console.log(R);

// toString method in javascript also converts the array to a string
let S = ["fish","pig","goat"]
let T = S.toString()
console.log(T);

// length method in javascript used to know how many datas you have inside your array
let U = ["ada","obi","bobo"]
let V = U.length
console.log(V)

let W = ["sere"]
console.log(W)