import Image from "next/image";

export default function AboutUsPage() {
  return (
    <main className="about-page">
      <div className="about-container">
        <div className="about-image">
          <Image
            src="/about-us.jpg"
            alt="Sistech Cafe team"
            fill
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="about-text">
          <h1 className="about-title">About Us</h1>
          <p className="about-description">
            Sistech Cafe is a local coffee shop that serves local coffee with
            a warm and welcoming atmosphere. What makes it special is that
            the cafe is fully operated by talented and inspiring women who
            bring creativity, care, and teamwork into every part of the
            business.
          </p>
        </div>
      </div>
    </main>
  );
}