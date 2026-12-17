import Link from "next/link";
import BlogScene from "@/components/blog-scene";
import { getAllPosts, excerpt, formatDate } from "@/lib/posts";

const profile: [string, string][] = [
  ["İsim", "Alihan Padros Karakuş"],
  ["Öğrenim Durumu", "Üniversite Öğrencisi"],
  ["OS", "Arch Linux"],
  ["Felsefi Duruş", "Aristotelesçi Panteizm"],
];

export default function Home() {
  const posts = getAllPosts();
  const latest = posts[0];

  return (
    <>
      <BlogScene postCount={posts.length} />

      <nav className="stops" aria-label="Blog bölümleri">
        <a href="#baslangic">Başlangıç</a>
        <a href="#yazilar">Son yazı</a>
        <a href="#arsiv">Arşiv</a>
        <a href="#hakkimda">Hakkımda</a>
        <a href="#diger">Diğer</a>
      </nav>

      <main className="panels">
        <section className="panel intro-panel fade-up" id="baslangic">
          <p className="kicker">Padros&apos;un küçük kütüphanesi</p>
          <h1 className="display intro-title">
            Padrosum<span className="text-accent">.</span>
          </h1>
          <p className="lead">
            Felsefe, ilahiyat, bilgisayar bilimi ve mitoloji üzerine yazılar.
          </p>
          <p className="intro-description">
            Denemeler, şiirler ve uzun notlar. Hepsi sade, reklamsız ve izleyicisiz bir arşivde.
          </p>
          <div className="links">
            {latest && (
              <Link href={`/posts/${latest.slug}/`} className="btn primary">
                Son yazıyı oku <span aria-hidden="true">→</span>
              </Link>
            )}
            <a href="#hakkimda" className="btn">Hakkımda</a>
          </div>
        </section>

        {latest && (
          <section className="panel" id="yazilar">
            <div className="section-heading">
              <h2 className="small-head">I · Son yazı</h2>
              <span className="section-index mono">01 / {String(posts.length).padStart(2, "0")}</span>
            </div>
            <Link href={`/posts/${latest.slug}/`} className="featured-post group">
              <p className="kicker">
                {formatDate(latest.date)} · {latest.readingMinutes} dakikalık okuma
                {latest.type ? ` · ${latest.type}` : ""}
              </p>
              <h3 className="display featured-title">{latest.title}</h3>
              <p className="featured-excerpt">{excerpt(latest)}</p>
              <span className="read-more mono">
                Devamını oku <span aria-hidden="true">→</span>
              </span>
            </Link>
          </section>
        )}

        {posts.length > 1 && (
          <section className="panel" id="arsiv">
            <div className="section-heading">
              <h2 className="small-head">II · Yazı arşivi</h2>
              <span className="section-index mono">{posts.length - 1} yazı</span>
            </div>
            <ol className="post-list">
              {posts.slice(1).map((post) => (
                <li key={post.slug}>
                  <Link href={`/posts/${post.slug}/`} className="post-row group">
                    <div className="post-row-heading">
                      <h3>{post.title}</h3>
                      <time dateTime={post.date} className="mono">{formatDate(post.date)}</time>
                    </div>
                    <p>{excerpt(post)}</p>
                    <span className="post-meta mono">
                      {post.readingMinutes} dk okuma{post.type ? ` · ${post.type}` : ""}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className="panel" id="hakkimda">
          <p className="kicker">III · Hakkımda</p>
          <h2 className="display section-title">Yazıların arkasındaki kişi</h2>
          <div className="prose about-prose">
            <p>
              Ben Alihan Padros Karakuş, 21 yaşında felsefe, ilahiyat, CS ve mitoloji ile ilgilenen
              bir Türk genciyim. Çoğunlukla Twitter&apos;da siyaset, felsefe ve ilahiyat alanındaki
              tartışmalarım ile bilinirim/bilinirdim. 2024 yılının başlarında tartışma kültüründen
              vazgeçip biraz arınma sürecine girdim, aslında depresyon desek daha iyi olur.
            </p>
            <p>
              Neyse bu iki yıllık süreçte ana ilgim felsefe ve dinden biraz daha teknolojiye, internet
              protokolleri ve Özgür Yazılım fikriyatına doğru kaymış olabilirim.{" "}
              <a href="http://www.mustakildergi.com" target="_blank" rel="noopener">
                Mustakil Dergi
              </a>{" "}
              adlı bir sitede bir çok felsefe ve din konulu yazılarımı bulabilirsiniz. Ama bakın bu
              site özgür yazılım değil, Google&apos;ın Blogger servisini ve Cloudflare servisini
              kullanan bir siteden ibaret. Neyse burayı bir blog sayfası olarak kullanmak istiyorum.
            </p>
            <p>
              Felsefede Peripatetik bir panteist, dini alanda tarihselci bir müslüman, siyasette ise
              Cenabı Allah dünyayı yaratmış, Atatürk vatanı kurtarmış çizgisinde biriyim.
            </p>
            <p>
              İletişim:{" "}
              <a href="mailto:padrosum@disroot.org" className="contact-mail">
                padrosum@disroot.org
              </a>{" "}
              — bu adres üzerinden XMPP protokolünde de bir hesabım mevcuttur.
            </p>
          </div>
          <dl className="facts">
            {profile.map(([key, val]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{val}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="panel other-panel" id="diger">
          <p className="kicker">IV · Diğer</p>
          <h2 className="display section-title">Bir de PDF</h2>
          <a href="/files/Temel_Sorunlar_Uzerine.pdf" className="resource-card group">
            <span>
              <strong>Temel Sorunlar Üzerine</strong>
              <small className="mono">PDF dosyasını aç</small>
            </span>
            <span className="resource-arrow" aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
    </>
  );
}
