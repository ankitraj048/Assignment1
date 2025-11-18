let products = [
  {
    name: "Apple Headphones",
    imageUrl: "https://tse3.mm.bing.net/th/id/OIP.VBTpjqT-QJ2asoFy2Yx1hgHaE8?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
    detail: "Wireless headphones with active noise cancellation and long battery life.",
    productCode: 1001,
    description: "Premium over-ear headphones featuring spatial audio, high fidelity sound, and seamless pairing with Apple devices.",
    originalPrice: 6000,
    discountPrice: 4500,
  },
  {
    name: "Samsung Galaxy Watch 6",
    imageUrl: "https://tse1.mm.bing.net/th/id/OIP.1Y16t9Y0maWFUpXC9_wN1AHaEK?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
    detail: "Smartwatch with advanced fitness tracking and AMOLED display.",
    productCode: 1002,
    description: "Track workouts, monitor heart rate, sleep, and receive notifications directly on your wrist.",
    originalPrice: 25000,
    discountPrice: 19999,
  },
  {
    name: "Sony Bluetooth Speaker",
    imageUrl: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6412/6412152cv11d.jpg",
    detail: "Portable wireless speaker with deep bass and waterproof design.",
    productCode: 1003,
    description: "Compact yet powerful speaker that delivers immersive 360° sound, perfect for outdoor use.",
    originalPrice: 12000,
    discountPrice: 8999,
  },
  {
    name: "Logitech Wireless Mouse M720",
    imageUrl: "https://tse1.mm.bing.net/th/id/OIP.j0PpwRrZhj87kW9iJE6obQHaEK?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
    detail: "Multi-device wireless mouse with ergonomic design.",
    productCode: 1004,
    description: "Easily switch between 3 computers, smooth tracking, and comfortable grip for long hours of use.",
    originalPrice: 2500,
    discountPrice: 1999,
  },
  {
    name: "Dell 24-inch Monitor",
    imageUrl: "https://cdn.thewirecutter.com/wp-content/media/2020/09/24inchmonitor-2048px-2421.jpg",
    detail: "Full HD LED monitor with ultra-thin bezel and vibrant color output.",
    productCode: 1005,
    description: "Enjoy sharp visuals, flicker-free screen, and adjustable stand for better viewing comfort.",
    originalPrice: 13000,
    discountPrice: 9999,
  },
  {
    name: "HP Pavilion Laptop 15",
    imageUrl: "https://sg-files.apjonlinecdn.com/landingpages/content-pages/visid-rich-content/hp-pavilion-15-laptop/images/w100_hero_banner_v1.jpg",
    detail: "15-inch laptop with Intel i5, 16GB RAM, and fast SSD storage.",
    productCode: 1006,
    description: "A sleek and powerful laptop designed for work and entertainment, offering long battery life and crisp display.Node.js is a JavaScript runtime built on the V8 JavaScript engine, designed to build scalable network applications. The official Node.js documentation provides comprehensive information on its API, usage, and features.",
    originalPrice: 75000,
    discountPrice: 68999,
  }
];

let wishlistProducts = [

]



function generateProductCard(){
    
    let productContainer = document.getElementsByClassName("product-container")[0]

    products.map(product =>{
        // console.log(product)

        const card = document.createElement("div")
        card.classList = "card"
        
        const img = document.createElement("img")
        img.src = product.imageUrl
        img.classList.add("product-image")

        card.appendChild(img)

        const ptextdiv = document.createElement("div")
        ptextdiv.classList.add("ptextdiv")


        let pname = document.createElement("p")
        pname.style.fontWeight = "bold"
        pname.textContent = product.name

        ptextdiv.appendChild(pname)

        let pdetails = document.createElement("p")
        pdetails.textContent = product.detail

        ptextdiv.appendChild(pdetails)

        let pcode = document.createElement("p")
        pcode.textContent = `Product Code: ${product.productCode}`

        ptextdiv.appendChild(pcode)

        let detailElement = document.createElement("details")
        let summaryElement = document.createElement("summary")
        summaryElement.textContent = 'See More Information'
        summaryElement.style.color="blue"
        detailElement.classList.add("details")


        let pdescription = document.createElement("p")
        pdescription.textContent = product.description
        pdescription.classList.add("description")

        detailElement.appendChild(summaryElement)
        detailElement.appendChild(pdescription)

        ptextdiv.appendChild(detailElement)

      

        const pDiscountPrice = document.createElement("span")
        pDiscountPrice.textContent = `Price : SEK ${product.discountPrice}`
        // pDiscountPrice.style.position="relative"
        // pDiscountPrice.style.top="60px"

        ptextdiv.appendChild(pDiscountPrice)

          
        const pOrgPrice = document.createElement("del")
        pOrgPrice.textContent = `${product.originalPrice}`
        pOrgPrice.style.color ="red"
        pOrgPrice.style.marginLeft = "30px"

        ptextdiv.appendChild(pOrgPrice)


        const btndiv = document.createElement("div")
        const button = document.createElement("button")
        button.textContent = "Add to list"
        button.classList.add("addtolistbtn")
        button.setAttribute("productcode" , product.productCode)

        

        btndiv.appendChild(button)
        ptextdiv.appendChild(btndiv)



        card.appendChild(ptextdiv)
        productContainer.appendChild(card)
    })
}

generateProductCard()


function generateWishlist(product){
    
    let wishlistContainer = document.getElementsByClassName("wishlist-container")[0]
    let ul = document.getElementsByTagName("ul")[0]

   
        let li = document.createElement("li")
        li.textContent = `${product.name} - SEK ${product.discountPrice} ( you saved ${product.originalPrice - product.discountPrice})`

        let rmvbtn = document.createElement("button")
        rmvbtn.textContent = "remove"
        rmvbtn.classList.add('rmvbtn')
        rmvbtn.setAttribute("productCode" , product.productCode)

        // Removing item from the wishList
        rmvbtn.onclick = function(event){
          let code = Number(event.target.getAttribute("productCode"))

          console.log(event.target)
          
          let prod = wishlistProducts.filter(pr => pr.productCode === code)
          
          // console.log(typeof code)
          // console.log(typeof wishlistProducts[0].productCode)

          let index = wishlistProducts.findIndex(wishprod => wishprod.productCode === code)
          console.log(index)
          wishlistProducts.splice(index , 1)   
        
          ul.removeChild(li)

          console.log(wishlistProducts)
          updateWishlistBill()
          
        }
        
        li.appendChild(rmvbtn)
        ul.appendChild(li)
    
        updateWishlistBill()
        
    
}




function updateWishlistBill(){
  // determine the  total cost of all products from the wishlist
        let total = document.createElement("h3")
        let totalAmount =0;
        for(let wishProd of wishlistProducts){
            totalAmount = totalAmount +  wishProd.discountPrice;
        }

        // console.log(totalAmount)


        let totalBill = document.getElementById("totalBill")
        // console.log(totalBill.textContent)
        // totalBill.innerHTML = `Your wishlist total is: SEK ${totalBill}`
        let text = `Your wishlist total is: SEK ${totalAmount}`
        totalBill.textContent = text
}



function addToWishList(product){

  if(wishlistProducts.includes(product)){
    alert("This  item already exist in the list")
    return
  }
    wishlistProducts.push(product)

    // console.log(wishlistProducts)

    generateWishlist(product)
}








let btns = document.getElementsByClassName("addtolistbtn")

for(let btn of btns){
    btn.addEventListener("click" , (event)=>{
        let btndetail = event.target;
        let code = btndetail.getAttribute("productcode")
        
        // as we have determined the product code , now determine the product using code

        

        let prods = products.filter(prod => prod.productCode == code)
        let prod = prods[0];
        
        // call the method to add to wishlist
        addToWishList(prod)
    })
}





//!----------------------------------------------------------------------

// let isdisplay = true;

// let details = document.getElementsByClassName("details")

// for(let detail of details){
//   detail.addEventListener("click" , (event)=>{

 
//   let description = document.getElementsByClassName("description")
//   console.log(description)

//   if(isdisplay){
//     console.log("Helo")
//     description.style.display = "none"
//   }

  
// })
// }

