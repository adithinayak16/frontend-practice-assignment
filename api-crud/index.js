const fetch = (...args) =>
import('node-fetch').then(({default: fetch}) => fetch(...args));

const url = "https://api.restful-api.dev/objects";

async function crud(){

// GET
let res = await fetch(url);
let data = await res.json();
console.log("GET Objects:", data);

// POST
let post = await fetch(url,{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
name:"Laptop",
data:{year:2024,price:1200}
})
});

let newObj = await post.json();
console.log("Created:", newObj);

let id = newObj.id;

// UPDATE
await fetch(url+"/"+id,{
method:"PUT",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({name:"Updated Laptop"})
});

console.log("Object Updated");

// DELETE
await fetch(url+"/"+id,{method:"DELETE"});

console.log("Object Deleted");

}

crud();