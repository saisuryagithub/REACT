import { MySampleComp1 } from "./Demo1";
import { Profile } from "./Profile";

export function App()
{
  return(<div>
    <MySampleComp1 />
   <Header />
    <Header /> <br />
   <Navbar /> <br />
   <Profile />
     <h1>Welcome to React App using create-react-app tool</h1>
     <ol>
      <li>Install create-react-app</li>
      <li>create project using tool</li>
      <li>start n check for output</li>
     </ol>
     <Footer />
  </div>);
}
export function Header()  //component--JSX
{
  return(<div>
    Furniture Mart         
 </div>);
}
export function Navbar()
{
  return(<div>
    <a href="">Home</a>||
     <a href="">About</a> ||
      <a href="">Contact</a> ||
       <a href="">Login</a> ||
        <a href="">Register</a>
  </div>);
}
export function Footer()
{
  const url1="images/p1.jpg";
  return(<div>
    <img src={url1}/>
    @copyright @furnituremart    
  </div>);
}