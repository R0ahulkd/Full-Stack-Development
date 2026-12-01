let arr = [1, 2, 3, [4, 5, [6, 7, 8, [9, 10]]]];
console.log(arr.flat()); // Flattening 1 layer
console.log(arr.flat(2)); // Flattening 2 layer
console.log(arr.flat(Infinity)); // Flattening whole array 


// Using Recursion
let arr2 = [1, 2, 3, [4, 5, [6, 7, 8, [9, 10]]]];
function recursiveFlat(arr2) {
    let flattenArr = [];
    arr2.forEach(element => {
        if(Array.isArray(element)) {
            flattenArr = flattenArr.concat(recursiveFlat(element));
        } else {
            flattenArr.push(element);
        }
    });
    return flattenArr;
}
console.log(recursiveFlat(arr2));