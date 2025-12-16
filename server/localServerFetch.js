

async function generateGreeting(name, lang='en') {
    try {
        const res = await fetch(`http://localhost:3000/greet?name=${name}&lang=${lang}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        })
        const data = await res.json()
        return data;
    } catch (error) {
        return error;
    }
}

async function average(numbers) {
    try {
        const res = await fetch('http://localhost:3000/math/average', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                "numbers": numbers
            })
        })
        const data = await res.json()
        return data;
    } catch (error) {
        return error;
    }
}

async function transformWord(word) {
    try {
        const res = await fetch(`http://localhost:3000/shout/${word}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
        })
        const data = await res.json()
        return data;
    } catch (error) {
        return error;
    }
}

async function del(role) {
    try {
        const res = await fetch(`http://localhost:3000/secure/resource`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                'x-role': role
            },
            
        })
        const data = await res.json()
        return data;
    } catch (error) {
        return error;
    }
}

export {generateGreeting, average, transformWord, del}
