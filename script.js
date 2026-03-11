
function delayedPromise(delay, message) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(message)
        }, delay);
    })
}

const output1 = document.querySelector('.output1');
const output2 = document.querySelector('.output2');

const messages = ['The first', 'the second', 'the third', 'the fourth', 'the fifth'];

let promises = messages.map((val, idx) => delayedPromise(1000 * (idx + 1), val));

Promise.all(promises)
    .then(values => output1.textContent = values.join(', then '));


let RacePromises = messages.map(val => delayedPromise(1000 * (Math.random() * 5 + 1), val));

Promise.race(RacePromises)
    .then(value => output2.textContent = 'The first promise is:' + value);