import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
  <section className="hero">
        <Image
          src="/bg-hero.jpg"
          alt="Cafe background"
          fill
          priority
          style={{ objectFit: "cover", zIndex:-1 }}
      />
      
      <h1 className="hero-title">Sistech Cafe</h1>
      <p className="hero-subtitle">
        Local Coffee brewed by Extraordinary Women in Indonesia
      </p>
      <Link href="/menu" className="btn-hero">
        See our Menu
      </Link>
      </section>    
  );
}