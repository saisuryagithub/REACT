const data = [
  {
    id: 1,
    name: "apple",
    image: "fruits/apple.jpg",
    price: 100,
    discount: 10,
    unit: "kg",
  },
  {
    id: 2,
    name: "apricot",
    image: "fruits/apricot.jpg",
    price: 200,
    unit: "kg",
  },
  {
    id: 3,
    name: "banana",
    image: "fruits/banana.jpg",
    price: 70,
    unit: "kg",
  },
  {
    id: 4,
    name: "dragonfruit",
    image: "fruits/dragonfruit.jpg",
    price: 230,
    discount: 20,
    unit: "piece",
  },
  {
    id: 5,
    name: "jackfruit",
    image: "fruits/jackfruit.jpg",
    price: 120,
    unit: "piece",
  },
  {
    id: 6,
    name: "orange",
    image: "fruits/orange.jpg",
    price: 80,
    unit: "kg",
  },
  {
    id: 7,
    name: "pineapple",
    image: "fruits/pineapple.jpg",
    price: 80,
    discount: 30,
    unit: "piece",
  },
  {
    id: 8,
    name: "grapes",
    image: "fruits/grapes.jpg",
    price: 120,
    unit: "kg",
  },
  {
    id: 9,
    name: "coconut",
    image: "fruits/coconut.jpg",
    price: 30,
    unit: "piece",
  },
  {
    id: 10,
    name: "strawberry",
    image: "fruits/strawberry.jpg",
    price: 240,
    discount: 10,
    unit: "kg",
  },
  {
    name: "papaya",
    price: 40,
    discount: 12,
    unit: "kg",
    image: "fruits/papaya.jpg",
    id: 11,
  },
  {
    name: "lemon",
    price: 5,
    unit: "piece",
    image: "fruits/lemon.jpg",
    id: 12,
  }
];

export function FruitDemo() {
  return (
    <div>
      <Header />
      <FruitManager />
      <Footer />
    </div>
  );
}

function Header() {
  const title = "FruitFantasy";
  return (
    <header className="header">
      <span className="logo">{title}</span>
    </header>
  );
}

function FruitManager() {
  return (
    <div className="fruit-manager">
      <h2> Nutritious Organic Fruits</h2>
      <FruitList />
    </div>
  );
}

function FruitList() {
  const fruits = data;
  return (
    <ul>
      {fruits?.map((fruit) => {
        const isDiscountAvailable = fruit.discount && true;
        let newPrice;
        if (isDiscountAvailable) {
          newPrice = fruit.price - (fruit.price * fruit.discount) / 100;
          newPrice = Math.round(newPrice * 100) / 100;
        }
        return (
          <li key={fruit.id}>
            <img src={fruit.image} alt={fruit.name} style={{width:50,height:50}} />
            <h3>{fruit.name}</h3>
            {isDiscountAvailable ? (
              <div>
                <p className="price">
                  Rs {newPrice} per {fruit.unit}
                </p>
                <p className="strike">
                  Rs {fruit.price} per {fruit.unit}
                </p>
              </div>
            ) : (
              <p className="price">
                $ {fruit.price} per {fruit.unit}
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function FruitCard() {
  return <div></div>;
}

function Footer() {
  return (
    <footer className="footer">
      <ul className="social-icons">
        <li>
          <a href="https://facebook.com">
            <i className="fab fa-facebook-f"></i>
          </a>
        </li>
        <li>
          <a href="https://instagram.com">
            <i className="fab fa-instagram"></i>
          </a>
        </li>
        <li>
          <a href="https://twitter.com">
            <i className="fab fa-twitter"></i>
          </a>
        </li>
      </ul>
      <p>&copy; 2024 FruitFantasy. All rights reserved.</p>
    </footer>
  );
}