import Link from "next/link";

export default function Header() {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <Link href="/">SISTECH CAFE</Link>
      </div>
      <nav className="navbar-links">
        <Link href="/menu">Menu</Link>
        <Link href="/about-us">About Us</Link>
        <Link href="/promo">Promo</Link>
        <Link href="/login" className="btn-login">
          Login
        </Link>
      </nav>
    </header>
  );
}