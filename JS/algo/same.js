const same = (x,y) => {
    if(x.length !== y.length) return false;

    const objectX = {};
    const objectY = {};

    for(let elt of x) {
        objectX[elt] = ++objectX[elt] || 1;
    }
    for(let elt of y) {
        objectY[elt] = ++objectY[elt] || 1;
    }

    for(let elt in objectX) {
        if(!(elt ** 2 in objectY)){
            return false;
        }

        if(objectX[elt] !== objectY[elt ** 2]) {
            return false;
        }
    }

    return true;
}

const x = [1,2,3,4,3];
const y = [1,9,4,16,9];
const x1 = [1,5,6];
const y1 = [1,10,36];
const x2 = [1,2,3,4,5];
const y2 = [1,4,9,16];

console.log(same(x,y)) //true
console.log(same(x1,y1)) //false
console.log(same(x2,y2)) // false