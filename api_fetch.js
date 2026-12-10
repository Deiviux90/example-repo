async function asyncFunc() {
    let response = await fetch("https://zenquotes.io/api/today")
    let data = await response.json();
    console.log(data[0].q); //don't know how to get author name printed also
}
asyncFunc();