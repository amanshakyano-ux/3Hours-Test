//  const API_URL = "https://crudcrud.com/api/c95d5583ad964c5fa6e50f4bd11cb78f/passwords";

// const titleInput = document.getElementById("title");
// const passwordInput = document.getElementById("password");
// const addBtn = document.getElementById("addBtn");
// const list = document.getElementById("list");
// const total = document.getElementById("total");
// const search = document.getElementById("search");
 

// function userDetails (){
//     axios.post(API_URL,()=>{
//         `tital:${titleInput.value}-password`
//     })
// }
//  addBtn.addEventListener("click",userDetails)
 
const API_URL = "https://crudcrud.com/api/c95d5583ad964c5fa6e50f4bd11cb78f/passwords";


  document.addEventListener('DOMContentLoaded', () => {
            const form = document.getElementById("passwordForm");

            // Load existing passwords on page load
            axios.get(API_URL)
                .then(res => {
                    res.data.forEach(displayInAllPassSection);
                })
                .catch(err => console.log(err));
            }
        )
 function handlePasswordevent(e){
    e.preventDefault()
    
    const passwordDetais = {
        title : e.target.title.value,
        password:e.target.password.value
    }
    axios.post(API_URL,passwordDetais)
    .then((res)=>{ displayInAllPassSection(res.data)

    })
    .catch(err=>console.log(err))

 }
 function displayInAllPassSection(passwordDetais){
const li = document.createElement("li")
const ul= document.getElementById("list")
li.textContent = `${passwordDetais.title} - ${passwordDetais.password}`
const del = document.createElement("button")
del.textContent="DELETE"

del.onclick =()=>{
    axios.delete(`${API_URL}/${passwordDetais._id}`)
    .then((res)=>{
        li.remove()
    })
    .catch((err) => {
        console.log(err)
    })
}
const edit = document.createElement("button")
edit.textContent = "EDIT"
edit.onclick = ()=>{
    document.getElementById("title").value = passwordDetais.title
    document.getElementById("password").value = passwordDetais.password
   axios.delete(`${API_URL}/${passwordDetais._id}`)
    .then(()=>{li.remove()})
    .catch((err)=>{console.log(err)})
}

li.appendChild(edit)
li.appendChild(del)
ul.appendChild(li)
}
 
