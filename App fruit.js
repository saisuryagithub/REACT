import { useState } from "react";
import { allproducts } from "./mydata";

const productdata=[
{pid:101,pname:"Dell Laptop",price:25000},
{pid:102,pname:"Hp Laptop",price:35000},
{pid:103,pname:"Samsung Laptop",price:15000},
{pid:104,pname:"Dell Keyboard",price:5000},
{pid:105,pname:"Dell Mouse",price:2500}
];

export function App()
{
  const[data,setData]=useState(allproducts);
  return(<div>
   <Header/>
  <ProductManager p1={data} />
   <Footer />
  </div>);
}
function Header()
{
   return(<div>
     <h1>XYZ Electronics</h1>
  </div>);
}
function ProductManager({p1})
{
   return(<div>
  <ProductList products={p1}/>
  </div>);
}
function ProductList({products})
{
   return(<div>
    <h4>Product List</h4>
    <ol style={{display:'flex',flexWrap:'wrap'}}>
    {
     products.map((p)=>(
      <ProductCard singleproduct={p} />
     ))
    }
    </ol>
  </div>);
}
function ProductCard({singleproduct})
{
   return(<div>
  <h6>Product Card Component</h6>
 <div class="card" style={{width: '18rem',backgroundColor:'pink',border:'2px solid black'}} >
  <img src="" class="card-img-top" alt="..."/>
  <div class="card-body">
    <h5 class="card-title">{singleproduct.pid}</h5>
    <p class="card-text">{singleproduct.pname}</p>
    <p class="card-text">{singleproduct.price}</p>
  </div>
</div>
  </div>);
}

function Footer()
{
   return(<div>
<h6>copyright@xyzelectronics</h6>
  </div>);
}