import Image from "next/image";

type Promo = {
  title: string;
  description: string;
  tag: string;
  image: string;
};

const promos: Promo[] = [
  {
    title: "Buy 1 Get 1",
    description: "Beli 1 Caramel Latte, gratis 1 lagi. Berlaku setiap hari Senin-Jumat, jam 14.00-17.00.",
    tag: "Weekday Special",
    image: "/promo/b1g1.jpg",
  },
  {
    title: "Coffee + Snack Bundle",
    description: "Paket hemat: 1 kopi pilihan + 1 snack (Croissant atau Banana Bread) cuma Rp 35.000.",
    tag: "Bundling",
    image: "/promo/bundle.png",
  },
  {
    title: "Student Discount 20%",
    description: "Tunjukkan kartu pelajar/mahasiswa dan dapatkan diskon 20% untuk semua menu.",
    tag: "Diskon Pelajar",
    image: "/promo/student.jpg",
  },
];

export default function PromoPage() {
  return (
    <main className="promo-page">
      <h1 className="promo-page-title">Promo</h1>
      <div className="promo-grid">
        {promos.map((promo) => (
          <div className="promo-card" key={promo.title}>
            <div className="promo-card-image">
              <Image
                src={promo.image}
                alt={promo.title}
                fill
                style={{ objectFit: "cover" }}
              />
              <span className="promo-tag">{promo.tag}</span>
            </div>
            <div className="promo-card-body">
              <h2 className="promo-card-title">{promo.title}</h2>
              <p className="promo-card-description">{promo.description}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}