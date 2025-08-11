export function App()
{
  return(<div>
    <Header />
    <FruitManger />
    <Footer />
  </div>);
}
function Header()
{
  return(<div>inside Header Component
    <Search /> </div>);
}
function Footer()
{
  return(<div> inside Footer Component 
    <IconComponent /> </div>);
}
function Search()
{
  return(<div>inside Search Component </div>);
}
function FruitManger()
{
  return(<div>inside FruitManager Component <Addfruit /><FruitList />  </div>);
}
function Addfruit()
{
  return(<div> inside Add fruit Component </div>);
}
function IconComponent()
{
  return(<div> inside Icon Component </div>);
}

function FruitList()
{
  return(<div>inside FruitList Component <Fruitcard /> </div>);
}
function Fruitcard()
{
  return(<div>inside FruitCard Component  </div>);
}