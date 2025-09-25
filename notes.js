
let btn = document.querySelector(".btn");
let container = document.querySelector(".container");


btn.addEventListener("click",()=>{
    console.log("clicked");
    let outerDiv = document.createElement("div");
    outerDiv.className="text-field";

    let textarea = document.createElement("textarea");
    textarea.className=("textarea");
    textarea.placeholder="Write your Note Here.....";

    let img = document.createElement("img");
    img.src="./images/delete.png";
    img.className="delete-btn";

    outerDiv.appendChild(textarea);
    outerDiv.appendChild(img)
    container.appendChild(outerDiv);

   img.addEventListener("click",()=>{
       outerDiv.remove();
    })
})
