"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { getSiteContent } from "@/content/site";
import type { Locale } from "@/lib/i18n";
import styles from "./anniversary-content.module.css";

interface AnniversaryContentProps { locale: Locale; }
type Entry = { key: string; name: string; award: string; image: string; alt: string };

const entries: Entry[] = [
  { key: "es-ego", name: "Es_ego", award: "一等奖 · FIRST PLACE", image: "/images/anniversary/es-ego.webp", alt: "Es_ego 获奖作品" },
  { key: "sent-zz", name: "sent-zz", award: "二等奖 · SECOND PLACE", image: "/images/anniversary/sent-zz.webp", alt: "sent-zz 获奖作品" },
  { key: "koishi", name: "糸云恋Koishi", award: "二等奖 · SECOND PLACE", image: "/images/anniversary/koishi.webp", alt: "糸云恋Koishi 获奖作品" },
];

const jury = [
  ["Kosmik", "@kosmik_vr", "评委", "/images/anniversary/jury-0.webp"],
  ["eson", "@EsonAdventures", "评委", "/images/anniversary/jury-1.webp"],
  ["CluelessCthulu", "@CluelessCthulu", "评委", "/images/anniversary/jury-2.webp"],
  ["HIPU☆", "@hipu_star", "评委", "/images/anniversary/jury-3.webp"],
] as const;

function SpectrumMark() {
  return <span className={styles.spectrumMark} aria-hidden="true"><i /><i /><i /></span>;
}

export function AnniversaryContent({ locale }: AnniversaryContentProps) {
  const hero = getSiteContent(locale).pages.anniversary.hero;
  const [selected, setSelected] = useState(0);
  const [lightbox, setLightbox] = useState<Entry | null>(null);
  const [dragging, setDragging] = useState(false);
  const startX = useRef<number | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowLeft") setSelected((current) => (current + entries.length - 1) % entries.length);
      if (event.key === "ArrowRight") setSelected((current) => (current + 1) % entries.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!hero) return null;
  const current = entries[selected];
  const previous = entries[(selected + entries.length - 1) % entries.length];
  const next = entries[(selected + 1) % entries.length];
  const move = (direction: number) => setSelected((selected + direction + entries.length) % entries.length);
  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    startX.current = event.clientX;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (startX.current !== null && Math.abs(event.clientX - startX.current) > 45) move(event.clientX < startX.current ? 1 : -1);
    startX.current = null;
    setDragging(false);
  };

  return (
    <main className={styles.page} id="main">
      <section className={styles.hero} aria-labelledby="anniversary-title">
        <div className={styles.heroGrid} aria-hidden="true" />
        <div className={styles.heroLayout}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>{hero.eyebrow}</p>
            <div className={styles.wordmark} data-anniversary-wordmark="one-year" aria-hidden="true"><span>{hero.title}</span><span>{hero.ghostTitle}</span></div>
            <p className={styles.dateLine}>2026 / PRISMSHOT / FIRST ANNIVERSARY</p>
          </div>
          <div className={styles.prismStage} data-anniversary-prism="one" aria-hidden="true">
            <span className={`${styles.orbit} ${styles.orbitOuter}`} /><span className={`${styles.orbit} ${styles.orbitInner}`} />
            <span className={styles.lightBeam} /><span className={styles.oneGlow}>1</span><span className={styles.oneOutline}>1</span>
            <span className={`${styles.facet} ${styles.facetCyan}`} /><span className={`${styles.facet} ${styles.facetMagenta}`} /><span className={`${styles.facet} ${styles.facetAmber}`} />
          </div>
          <div className={styles.heroTitle}><span className={styles.brandLabel}>PRISMSHOT</span><h1 id="anniversary-title">{hero.statement}</h1><p><span />{hero.description}</p></div>
        </div>
        <div className={styles.bottomRail}><span>PRISMSHOT</span><span>ONE / YEAR</span><span>{hero.statement}</span><span>{hero.description}</span></div>
      </section>

      <section className={styles.contentWrap} aria-labelledby="winners-heading">
        <div className={styles.sectionHeading}><span>01 / AWARD WINNERS</span><h2 id="winners-heading">获奖作品展</h2><p>一周年 VRChat 摄影赛 · 定格</p></div>
        <div className={styles.gallery}>
          <div className={styles.picker} aria-label="选择获奖作品">{entries.map((entry, index) => <button key={entry.key} className={index === selected ? styles.selected : ""} onClick={() => setSelected(index)}><span>{String(index + 1).padStart(2, "0")}</span><strong>{entry.name}</strong><small>{entry.award}</small><b>→</b></button>)}</div>
          <div className={`${styles.galleryColumn} ${dragging ? styles.dragging : ""}`} onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
            <div className={styles.sidePreview}><Image src={previous.image} alt="" fill sizes="14vw" /></div>
            <div className={styles.viewport}><button className={styles.frame} onClick={() => setLightbox(current)} aria-label={`查看 ${current.name} 的作品`}><Image src={current.image} alt={current.alt} fill sizes="(max-width: 820px) 92vw, 58vw" priority /></button><div className={styles.caption}><span>{current.award}</span><strong>{current.name}</strong><small>VRCHAT PHOTOGRAPHY COMPETITION / 2026</small></div></div>
            <div className={styles.sidePreview}><Image src={next.image} alt="" fill sizes="14vw" /></div>
            <div className={styles.controls}><button onClick={() => move(-1)} aria-label="上一幅">←</button><span>{String(selected + 1).padStart(2, "0")} / 03</span><button onClick={() => move(1)} aria-label="下一幅">→</button></div>
          </div>
        </div>
      </section>

      <section className={`${styles.contentWrap} ${styles.awardSection}`} aria-labelledby="award-heading">
        <div className={styles.sectionHeading}><span>02 / PHYSICAL AWARD</span><h2 id="award-heading">实体奖品</h2><p>将获奖作品装裱，留住这一年的定格。</p></div>
        <div className={styles.gift}><button className={styles.giftImage} onClick={() => setLightbox({ key: "prize", name: "实体奖品", award: "SPONSORED AWARD", image: "/images/anniversary/prize.webp", alt: "实体装裱奖品" })} aria-label="查看实体奖品"><Image src="/images/anniversary/prize.webp" alt="获奖作品实体装裱奖品" fill sizes="(max-width: 820px) 92vw, 56vw" /></button><div><SpectrumMark /><h2>把影像装进生活。</h2><p>一等奖作品将制作成实体装裱作品，作为一周年摄影赛的纪念奖品。</p><p className={styles.sponsor}>实体奖品由 <strong>川云集团</strong> 赞助</p></div></div>
      </section>

      <section className={`${styles.contentWrap} ${styles.jury}`} aria-labelledby="jury-heading">
        <div className={styles.sectionHeading}><span>03 / JURY</span><h2 id="jury-heading">评委阵容</h2><p>感谢每位评委认真评选与持续支持。</p></div>
        <div className={styles.people}>{jury.map(([name, handle, role, image]) => <article className={styles.person} key={name}><div className={styles.portrait}><Image src={image} alt="" fill sizes="64px" /></div><strong>{name}</strong><span>{handle}</span><small>{role}</small></article>)}</div>
        <p className={styles.thanks}>感谢评委的认真评选和支持，让每一张作品都被认真看见。</p>
      </section>

      <section className={`${styles.contentWrap} ${styles.archive}`} aria-labelledby="archive-heading">
        <div><div className={styles.sectionHeading}><span>04 / ARCHIVE</span><h2 id="archive-heading">赛事记录</h2></div><div className={styles.dates}><div><b>11.01</b><span>开始投稿</span></div><div><b>11.20</b><span>投稿截止</span></div><div><b>11.27</b><span>公布结果</span></div></div></div>
        <div><div className={styles.sectionHeading}><span>05 / PRIZES</span><h2>奖项设置</h2></div><ul className={styles.prizes}><li><b>一等奖</b><span>1 名</span><strong>4,000 日元 + BOOTH 自选礼 + 实体作品定制</strong></li><li><b>二等奖</b><span>2 名</span><strong>2,000 日元 + BOOTH 自选礼</strong></li><li><b>三等奖</b><span>4 名</span><strong>1,000 日元 + BOOTH 自选礼</strong></li></ul></div>
      </section>

      {lightbox && <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={lightbox.name} onClick={() => setLightbox(null)}><button className={styles.close} onClick={() => setLightbox(null)} aria-label="关闭">×</button><Image src={lightbox.image} alt={lightbox.alt} width={1800} height={1200} onClick={(event) => event.stopPropagation()} /></div>}
    </main>
  );
}


