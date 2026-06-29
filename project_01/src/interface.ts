function makeChai(order:{type:string,sugar:number,strong:boolean}){
    console.log(order);
}


type TeaRecipe = {
    water:number
    milk:number

}

class MasalaChai implements TeaRecipe{
    water=100;
    milk=50;
}

interface CupSize {
    size: "small" | "medium" | "large";
}

class Chai implements CupSize{
    water=100;
    milk=50;
    size:CupSize["size"];
    constructor(size:CupSize){
        this.size=size.size;
    }
}