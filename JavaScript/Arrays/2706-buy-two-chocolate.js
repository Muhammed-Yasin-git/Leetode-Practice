let buyChoco = function(prices, money) {
    prices.sort((a,b) => a-b)

    let total = prices[0] +  prices[1]

    if(total <= money ){
        return money- total
    }

    return money
};

let prices = [3,2,3]
let money = 3

console.log(buyChoco(prices,money))