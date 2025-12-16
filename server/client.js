import input from 'analiza-sync';
import {generateGreeting, average, transformWord, del } from './localServerFetch.js';

const menu = `1. Generate a greeting\n2. Calculate the average\n3. Transform a word\n4. Delete a protected\n5. Call each server endpoint one after the other (in sequence)\n6. Call all server endpoints in parallel\n7. Exit`
let flag = true

while (flag) {
    console.log(menu);
    const choice = input('your choice: ')
    switch (choice) {
        case '1':
            const name = input('your name: ')
            const lang = input('lang (or enter for default): ')
            console.log(await generateGreeting(name, lang));
            break;
        case '2':
            let numbersStr = input('the numbers: ')
            let numbers = []
            numbersStr = numbersStr.split(' ')
            for (const number of numbersStr) {
                numbers.push(Number(number))
            }
            console.log(await average(numbers));
            break;
        case '3':
            const word = input('the word: ')
            console.log(await transformWord(word));
            break;
        case '4':
            const role = input('your role: ')
            console.log(await del(role));
            break;
        case '5':
            const name5 = input('your name: ')
            const lang5 = input('lang (or enter for default): ')
            let numbersStr5 = input('the numbers: ')
            let numbers5 = []
            numbersStr5 = numbersStr5.split(' ')
            for (const number of numbersStr5) {
                numbers5.push(Number(number))
            }
            const word5 = input('the word: ')
            const role5 = input('your role: ')
            const all = generateGreeting(name5, lang5)
                        .then(() => average(numbers5))
                        .then(() => transformWord(word5))
                        .then(() => del(role5))
                        
            console.log(await all);
    
            break;
        case '6':
            const name6 = input('your name: ')
            const lang6 = input('lang (or enter for default): ')
            let numbersStr6 = input('the numbers: ')
            let numbers6 = []
            numbersStr6 = numbersStr6.split(' ')
            for (const number of numbersStr6) {
                numbers6.push(Number(number))
            }
            const word6 = input('the word: ')
            const role6 = input('your role: ')
            const [fun1, fun2, fun3, fun4] = await Promise.all([
                generateGreeting(name6, lang6).then(res=>{console.log(res)}),
                average(numbers6).then(res=>{console.log(res)}),
                transformWord(word6).then(res=>{console.log(res)}),
                del(role6).then(res=>{console.log(res)})
            ])
            
            break;
        case '7':
            flag = false
            break;
    
        default:
            break;
    }
}
