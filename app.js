var allCards = document.getElementById("allCards")
var productMenu = document.getElementById("productMenu")
var categoryMenu = document.getElementById("categoryMenu")

var allProducts = []

fetch("https://dummyjson.com/products")
.then(res => res.json())

.then((res)=>{

    console.log(res.products);

    allProducts = res.products

    showProducts(allProducts)

    // Product Menu
    res.products.map((item)=>{

        productMenu.innerHTML += `
        
            <option value="${item.title}">
                ${item.title}
            </option>
        
        `

    })

    // Category Menu
    var categories = []

    res.products.map((item)=>{

        if(!categories.includes(item.category)){

            categories.push(item.category)

            categoryMenu.innerHTML += `
            
                <option value="${item.category}">
                    ${item.category}
                </option>
            
            `

        }

    })

})

.catch(err => console.log(err))


// Show Products Function

function showProducts(products){

    allCards.innerHTML = ""

    products.map((item)=>{

        allCards.innerHTML += `

        <div class="col">

            <div class="card h-100 shadow">

                <img src="${item.thumbnail}" class="card-img-top" height="250">

                <div class="card-body">

                    <h5 class="card-title">${item.title}</h5>

                    <p class="card-text">
                        ${item.description.slice(0,60)}
                    </p>

                    <h4>$${item.price}</h4>

                    <button class="btn btn-dark w-100 mt-2">
                        Add To Cart
                    </button>

                </div>

            </div>

        </div>

        `

    })

}


// Product Filter

function productChange(){

    var value = productMenu.value

    var filterData = allProducts.filter((item)=>{

        return item.title == value

    })

    showProducts(filterData)

}


// Category Filter

function filterProduct(){

    var value = categoryMenu.value

    var filterData = allProducts.filter((item)=>{

        return item.category == value

    })

    showProducts(filterData)

}