 // Write your code below:
function handleFormSubmit(event) {
    event.preventDefault()
    const userDetails = {
    username : event.target.username.value,
    email : event.target.email.value,
    phone : event.target.phone.value,
    }
    axios.post("https://crudcrud.com/api/endpoint/user", userDetails)
        .then(res => displayUser(res.data))
        .catch(err => console.log(err))
    e.target.reset();
}
document.addEventListener("DOMContentLoaded", () => {
    axios.get("https://crudcrud.com/api/yourendpoint/user")
        .then((res) => {
        res.data.forEach(displayUser)
        })
    .catch(err=>console.log(err))
})

function displayUser(user) {
    const ul = document.querySelector("ul")
    const li = document.createElement("li")
    li.textContent = `${user.username} - ${user.email} - ${user.phone}`;


    const del = document.createElement("button")
    del.textContent('Delete')


    del.onclick = () => {
        axios.delete(`urlOfCrudCrud/${user._id}`)
            .then(() => li.remove())
            .catch(err => console.log(err))
    }
    const edit = document.createElement('button')
    edit.textContent("Edit")


    edit.onclick = () => {
        document.getElementById("username").value = user.username;

        document.getElementById("email").value = user.email;

        document.getElementById("phone").value = user.phone;    
        axios.delete(`url/users/${user._id}`)
            .then(() => li.remove())
            .catch((err)=>console.log(err))
    }
    li.appendChild("edit")
    li.appendChild("del")
    ul.appendChild("li")
}



// Do not touch the code below
module.exports = handleFormSubmit;
