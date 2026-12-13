import Link from "next/link";
import { getAllPosts, excerpt, formatDate } from "@/lib/posts";

const profile: [string, string][] = [
  ["İsim", "Alihan Padros Karakuş"],
  ["Öğrenim Durumu", "Üniversite Öğrencisi"],
  ["OS", "Arch Linux"],
  ["Felsefi Duruş", "Aristotelesçi Panteizm"],
];

export default function Home() {
  const posts = getAllPosts();

  return (
    <>
      {/* ── Giriş ── */}
      <header className="fade-up pt-14 pb-4">
        <p className="kicker">Blog</p>
        <h1 className="display text-[clamp(2.6rem,7vw,4.2rem)] text-text">
          Padrosum<span className="text-accent">.</span>
        </h1>
        <p className="mt-3 text-[1.1rem] text-muted">
          Felsefe, ilahiyat, bilgisayar bilimi ve mitoloji üzerine yazılar.
        </p>
      </header>

      {/* ── Bio ── */}
      <div className="prose mt-8">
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
          <a href="mailto:padrosum@disroot.org" className="font-mono text-[0.95rem]">
            padrosum@disroot.org
          </a>{" "}
          — bu adres üzerinden XMPP protokolünde de bir hesabım mevcuttur.
        </p>
      </div>

      {/* ── Profil ── */}
      <dl className="my-6 grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-[0.6rem]">
        {profile.map(([key, val]) => (
          <div key={key} className="rounded-xl border bg-surface px-[0.9rem] py-3">
            <dt className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-faint">{key}</dt>
            <dd className="mt-1 text-[0.93rem]">{val}</dd>
          </div>
        ))}
      </dl>

      {/* ── Yazılar ── */}
      <h2 className="small-head mt-16 mb-4">Yazılar</h2>

      {posts[0] && (
        <Link
          href={`/posts/${posts[0].slug}/`}
          className="fade-up group block rounded-[14px] border bg-surface p-6 transition-colors hover:border-accent sm:p-8"
        >
          <p className="kicker">
            Son yazı, {formatDate(posts[0].date)}
          </p>
          <h3 className="display text-[clamp(1.7rem,4vw,2.2rem)] text-text transition-colors group-hover:text-accent">
            {posts[0].title}
          </h3>
          <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">{excerpt(posts[0])}</p>
          <p className="mt-5 font-mono text-[0.75rem] text-faint">
            {posts[0].readingMinutes} dakikalık okuma{posts[0].type ? `, ${posts[0].type}` : ""}
          </p>
        </Link>
      )}

      <ol className="mt-4">
        {posts.slice(1).map((post, i) => (
          <li
            key={post.slug}
            className="fade-up border-b border-dashed [border-color:var(--color-border-strong)] last:border-b-0"
            style={{ animationDelay: `${0.03 + i * 0.04}s` }}
          >
            <Link href={`/posts/${post.slug}/`} className="group block py-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-[1.3rem] leading-snug text-text transition-colors group-hover:text-accent">
                  {post.title}
                </h3>
                <time className="shrink-0 font-mono text-[0.72rem] text-faint">{formatDate(post.date)}</time>
              </div>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{excerpt(post)}</p>
            </Link>
          </li>
        ))}
      </ol>

      {/* ── Diğer ── */}
      <h2 className="small-head mt-16 mb-4">Diğer</h2>
      <p>
        <a
          href="/files/Temel_Sorunlar_Uzerine.pdf"
          className="link"
        >
          Temel Sorunlar Üzerine (PDF)
        </a>
      </p>
    </>
  );
}
