const formEl=document.querySelector("form")
console.log(formEl);


async function getData(url) {
    try{
        let response=await fetch(url);
        console.log(response);
        console.log(response);        
    }catch (error){}    
}

const btnEl=document.querySelector(".btnnnn")

btnEl.addEventListener("click", ()=>{
    getData("https://jsonbek.uz/api/products")
})

async function PostBook(url, bookData) {
    try{
        let res=await fetch(url,{
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(bookData),
        })
        console.log(res);
        if(!res.ok){
            throw new Error( " Post kilish muammo")
        }
        let data=await res.json()
        console.log(data);
        
    }catch(error){
        console.log(error);        
    }    
}


formEl.addEventListener("submit",(e)=>{
    e.preventDefault();
    let formData= new FormData(e.target);
    let bookData={
        name: formData.get("name"),
        auther: formData.get("auther"),
        description: formData.get("dec")
    }
    PostBook("https://book-crud-olive.vercel.app/api/books", bookData);    
})