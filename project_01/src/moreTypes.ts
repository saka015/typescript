type Book ={
    name:string
}

let bookString = "{name: 'The Great Gatsby'}"
let bookObject = JSON.parse(bookString) as Book;

console.log(bookObject.name);

const inputElement = document.getElementById("username") as HTMLInputElement;



try{

}catch(error){
    if(error instanceof Error){
        console.error(error.message);
    }else{
        console.error("An unknown error occurred");
    }
    console.error(error);
}

const data:unknown="Hello World";
const strData:string =data as string;

type Role = "admin" | "user" | "guest";

function redirectBasedOnRole(role:Role):void{
    if(role === "admin"){
        console.log("Redirecting to admin dashboard");
        return;
    }

    if(role === "user"){
        console.log("Redirecting to user dashboard");
        return;
    }

    if(role === "guest"){
        console.log("Redirecting to guest dashboard");
        return;
    }

    role;
}