let inputbox = document.getElementById("input")
let addbtn =document.getElementById("btn")
addbtn.addEventListener("click" ,  ()=>{
    if (inputbox.value  !== ""){
        let li =document.createElement("li")
        document.getElementById("parent").appendChild(li)
        li.innerHTML =`${inputbox.value} <button>Delete</button>`

        li.addEventListener("click",()=>{
            li.remove()
            
        })
        inputbox.value= ""
    }
    else{
        alert("Please Enter the task")
    }
})
