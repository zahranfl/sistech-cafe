import Image from "next/image";

type MenuItem = {
  name: string;
  price: string;
  image: string;
};

const coffeeMenu: MenuItem[] = [
  { name: "Espresso", price: "Rp 18.000", image: "/menu/espresso.jpg" },
  { name: "Cappuccino", price: "Rp 25.000", image: "/menu/cappuccino.jpg" },
  { name: "Caramel Latte", price: "Rp 28.000", image: "/menu/caramel-latte.jpg" },
];

const nonCoffeeMenu: MenuItem[] = [
  { name: "Matcha Latte", price: "Rp 27.000", image: "/menu/matcha-latte.png" },
  { name: "Chocolate", price: "Rp 24.000", image: "/menu/chocolate.png" },
];

const snackMenu: MenuItem[] = [
  { name: "Croissant", price: "Rp 20.000", image: "/menu/croissant.jpg" },
  { name: "Banana Bread", price: "Rp 22.000", image: "/menu/banana-bread.jpg" },
];

function MenuSection({ title, items }: { title: string; items: MenuItem[] }) {
  return (
    <div className="menu-section">
      <h2 className="menu-category-title">{title}</h2>
      <div className="menu-grid">
        {items.map((item) => (
          <div className="menu-card" key={item.name}>
            <div className="menu-card-image">
              <Image
                src={item.image}
                alt={item.name}
                width={280}
                height={200}
                style={{ objectFit: "cover" }}
              />
            </div>
            <h3 className="menu-card-name">{item.name}</h3>
            <p className="menu-card-price">{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <main className="menu-page">
      <h1 className="menu-page-title">Our Menu</h1>
      <MenuSection title="Coffee" items={coffeeMenu} />
      <MenuSection title="Non-Coffee" items={nonCoffeeMenu} />
      <MenuSection title="Snack" items={snackMenu} />
    </main>
  );
}