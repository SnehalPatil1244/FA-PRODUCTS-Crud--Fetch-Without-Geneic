const cl = console.log;

const ProductForm = document.getElementById('ProductForm')
const productcontainer = document.getElementById('productcontainer')
const proidcontrol = document.getElementById('proid')
const titlecontrol = document.getElementById('title')
const pricecontrol = document.getElementById('price')
const descriptioncontrol = document.getElementById('description')
const categorycontrol = document.getElementById('category')
const imagecontrol = document.getElementById('image')
const addprobtn = document.getElementById('addprobtn')
const Updateprobtn = document.getElementById('Updateprobtn')
const spinner = document.getElementById('spinner')


const BASE_URL = `https://fakestoreapi.com`
const PRODUCT_URL = `https://fakestoreapi.com/products`

function snacbar(msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000
    })
}
let ProductArr = []

function togglespinner(flag) {
    if (flag) {
        spinner.classList.remove('d-none')
    } else {
        spinner.classList.add('d-none')
    }
}
//read

function createproductscard(arr){
    let result = '';
    for(let i = arr.length-1; i >= 0; i--){
        result += `<div class="col-md-4 col-lg-3 mb-4" id="${arr[i].id}">
            <div class="card h-100 shadow-sm border-0 rounded-4">
                <img src="${arr[i].image}" class="card-img-top" style="height:200px; object-fit:cover;">
                <div class="card-body d-flex flex-column">
                    <h5>${arr[i].title}</h5>
                    <p class="text-muted small">${arr[i].description}</p>
                    <div class="mt-auto">
                        <h6 class="text-primary">₹ ${arr[i].price}</h6>
                    </div>
                </div>
                 <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                        <button  onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Delete</button>
                        </div>
            </div>
        </div>`
    }
      productcontainer.innerHTML = result;
}
function fetchproduct(){
    togglespinner()
    fetch(PRODUCT_URL,{
        method : "GET",
        body : null,
        headers : {
            "content-type" : "application/json",
            "auth": "Token From LS"
        }
    })
    .then(res =>{
        return res.json()
    })
    .then(data =>{
        createproductscard(data)
    })
    .catch(err =>{
        cl(err)
    })
    .finally(()=>{
        togglespinner()
    })
}

fetchproduct()


//create


function onproductsubmit(eve){
    eve.preventDefault()
    let pro_obj ={
         id: proidcontrol.value,
        title: titlecontrol.value,
        price: pricecontrol.value,
        description: descriptioncontrol.value,
        category: categorycontrol.value,
        image: imagecontrol.value
    }

    let post_url = `${PRODUCT_URL}`

    let congigobj = {
        method : "POST",
        body : JSON.stringify(pro_obj),
        headers : {
            "content-type":"application/json",
            "auth":"Token From LS"
        }
    }

    fetch(post_url,congigobj)
    .then(res =>{
        if(res.ok){
        return res.json()
        }
    })
    .then(res =>{
        ProductForm.reset()
        let col = document.createElement('div')
        col.className = `col-md-4 col-lg-3 mb-4`
        col.id = res.id
        col.innerHTML = `<div class="card h-100 shadow-sm border-0 rounded-4">
                <img src="${res.image}" class="card-img-top" style="height:200px; object-fit:cover;">
                <div class="card-body d-flex flex-column">
                    <h5>${res.title}</h5>
                    <p class="text-muted small">${res.description}</p>
                    <div class="mt-auto">
                        <h6 class="text-primary">₹ ${res.price}</h6>
                    </div>
                </div>
                 <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)" class="btn btn-outline-primary btn-sm">Edit</button>
                        <button  onclick="onRemove(this)" class="btn btn-outline-danger btn-sm">Delete</button>
                        </div>
            </div>`

            productcontainer.prepend(col)
            snacbar(`The New product With Id ${res.id} Is Added Successfully !!`, 'success')
    })
    .catch(err =>{
        cl(err)
    })
    .finally(()=>{
        togglespinner()
    })
}

//edit

function onEdit(ele){
    let EDIT_ID = ele.closest('.col-md-4').id
    localStorage.setItem('EDIT_ID',EDIT_ID)
    let EDIT_URL = `${PRODUCT_URL}/${EDIT_ID}`

    let configobj = {
        method : "GET",
        body : null,
        headers : {
            "content-type" : "application/json",
            "auth": "Token From LS"
        }
    }

    fetch(EDIT_URL,configobj)
    .then(res =>{
        if(res.ok){
            return res.json()
        }
    })
    .then(data =>{
        proidcontrol.value = data.id
        titlecontrol.value = data.title
        pricecontrol.value = data.price
        descriptioncontrol.value = data.description
        categorycontrol.value = data.category
        imagecontrol.value = data.image

        Updateprobtn.classList.remove('d-none')
        addprobtn.classList.add('d-none')

    })
    .catch(err =>{
        cl(err)
    })
    .finally(()=>{
        togglespinner()
    })
}

function onproductupdate(){
    let UPDATE_ID = localStorage.getItem('EDIT_ID')
    let UPDATED_URL = `${PRODUCT_URL}/${UPDATE_ID}`
    let UPDATED_OBJ = {
         id: proidcontrol.value,
        title: titlecontrol.value,
        price: pricecontrol.value,
        description: descriptioncontrol.value,
        category: categorycontrol.value,
        image: imagecontrol.value

    }
    const configobj = {
        method : "PATCH",
        body : JSON.stringify(UPDATED_OBJ),
        headers : {
            "content-type" : "application/json",
            "auth" : "Token From LS"

        }
    }

    fetch(UPDATED_URL,configobj)
    .then(res =>{
        if(res.ok){
            return res.json()
        }
    })
    .then(res =>{
        ProductForm.reset()
        let col = document.getElementById(UPDATE_ID)
        let img = col.querySelector('img').src = res.image
        let h5 = col.querySelector('.card-body h5').innerText = res.title
        let p = col.querySelector('.card-body p').innerText = res.description
        let h6 = col.querySelector('.card-body h6').innerText = res.price

        Updateprobtn.classList.add('d-none')
        addprobtn.classList.remove('d-none')

        togglespinner()
        snacbar(`The New product with id ${res.id} is Updated Successfully !!! `, 'success')
    })
    .catch(err =>{
        cl(err)
    })
    .finally(()=>{
        togglespinner()
    })
}

function onRemove(ele){
    let REMOVE_ID = ele.closest('.col-md-4').id
    let REMOVE_URL = `${PRODUCT_URL}/${REMOVE_ID}`

    let configobj = {
        method : "DELETE",
        body : null,
        headers : {
            "content-type":"application/json",
            "auth" : "Token From LS"
        }
    }

    Swal.fire({
        title: "Do you want to remove this?",
        showCancelButton: true,
        confirmButtonText: "REMOVE",
    }).then((result) => {
        if (result.isConfirmed) {
           togglespinner()

                fetch(REMOVE_URL, configobj)
                    .then(res => {
                        if (res.ok) {
                            return res.json()
                        }
                    })
                    .then(() => {
                        ele.closest('.col-md-4').remove()
                        snacbar(`the product with id ${REMOVE_ID}is removed successfully !!!`, 'success')

                    })
                    .catch(err => {
                        cl(err)
                    })
                    .finally(() => {
                        togglespinner()

                    })

        }


    });
}

ProductForm.addEventListener('submit',onproductsubmit)
Updateprobtn.addEventListener('click',onproductupdate)

