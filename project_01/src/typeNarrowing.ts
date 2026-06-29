function getCoffee(kind:string  | number){
    if(typeof kind === "string"){
        return `You have chosen ${kind}`;
    }
    return `You have chosen ${kind}`;
}

console.log(getCoffee("coffee"));
console.log(getCoffee(10));


class HotCoffee{
    serve(){
        return `Hot coffee is served`;
    }
}

class ColdCoffee{
    serve(){
        return `Cold coffee is served`;
    }
}

function serve(coffee:HotCoffee | ColdCoffee){
    if(coffee instanceof HotCoffee){
        return coffee.serve();
    }
    return coffee.serve();
}

type CoffeeOrder = {
    type:string
    sugar:number
}

function isChaiOrder(obj:any):obj is CoffeeOrder{
    return (
        typeof obj === "object" &&
        obj !== null &&
        typeof obj.type === "string" &&
        typeof obj.sugar === "number"
    )
}

function serveOrder(item:CoffeeOrder | string){
    if(isChaiOrder(item)){
        return `Serving ${item.type} with ${item.sugar} sugar`;
    }
    return `Serving ${item}`;
}