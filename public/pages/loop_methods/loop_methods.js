export function showShoppingCartForEach() {
    const shoppingCart = ["Milk", "Meat", "Berries", "Juice"];
    shoppingCart.forEach(item => console.log(item));
    const code = `
    const shoppingCart = ["Milk", "Meat", "Berries", "Juice"];
    shoppingCart.forEach(item => console.log(item));
    `
    document.getElementById("forEachCode").textContent = code;
    document.getElementById("forEachOutput").textContent = shoppingCart.join("\n");
}


export function calculateMemberDiscountsMap() {
    const ticketPrices = [10, 20, 50, 90];
    const membersDiscount = ticketPrices.map(price => price / 0.2);

    const code = `
    const ticketPrices = [10, 20, 50, 90];
    const membersDiscount = ticketPrices.map(price => price / 0.2);
    `.trim();

    document.getElementById("mapCode").textContent = code;
    document.getElementById("mapOutput").textContent = JSON.stringify(membersDiscount, null, 2);
}

export function filterAdultsFilter() {
    const ages = [12, 17, 22, 30];
    const adults = ages.filter(age => age >= 18);
    const code = `
    const ages = [12, 17, 22, 30];
    const adults = ages.filter(age => age >= 18);
    `
    document.getElementById("filterCode").textContent = code;
    document.getElementById("filterOutput").textContent = JSON.stringify(adults, null, 2);
}

export function calculateAverageReduce() {
    const numbers = [10, 20, 90, 60, 30];
    const average = numbers.reduce((sum, num) => sum + num, 0) / numbers.length;
    const code = `
    const numbers = [10, 20, 90, 60, 30];
    const average = numbers.reduce((sum, num) => sum + num, 0) / numbers.length;    
    `
    document.getElementById("reduceCode").textContent = code;
    document.getElementById("reduceOutput").textContent = average.toFixed(2);
}

export function findLongMovieFind() {
    const movies = [
        { title: "Avatar", length: 162 },
        { title: "Star Strek", length: 127 },
        { title: "Lord of the Rings", length: 179 }
    ];
    const longMovie = movies.find(movie => movie.length > 170);
    const code = `
    const movies = [
        { title: "Avatar", length: 162 },
        { title: "Star Strek", length: 127 },
        { title: "Lord of the Rings", length: 179 }
    ];
    const longMovie = movies.find(movie => movie.length > 170);    
    `
    document.getElementById("findCode").textContent = code;
    document.getElementById("findOutput").textContent = JSON.stringify(longMovie, null, 2);
}

export function findFoodIndexOf() {
    const foods = ["Beef", "Chicken", "Spaghetti", "Lasagna", "Pizza"];
    const index = foods.indexOf("Spaghetti");
    const code = `
    const foods = ["Beef", "Chicken", "Spaghetti", "Lasagna", "Pizza"];
    const index = foods.indexOf("Spaghetti");    
    `
    document.getElementById("indexOfCode").textContent = code;
    document.getElementById("indexOutput").textContent = index;
}
