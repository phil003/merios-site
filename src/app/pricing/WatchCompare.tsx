import { WATCH_COMPARE } from "./content";
import s from "./pricing.module.css";

/**
 * The watch side (two-paths P1): what a morning read of recovery and sleep
 * costs with Merios, Livity, WHOOP and Oura. Four cards, Merios first and in
 * white; every competitor price carries its source link. Server component.
 */
export default function WatchCompare() {
  const { eyebrow, title, titleEm, lead, rows, caption } = WATCH_COMPARE;
  return (
    <section aria-labelledby="watch-title" className={s.watch}>
      <div className={s.wrap}>
        <p className={`label ${s.eyebrow}`}>
          <span aria-hidden className="label-dot label-dot--ink" />
          <span>{eyebrow}</span>
        </p>
        <h2 id="watch-title" className={s.h2}>
          {title} <em>{titleEm}</em>
        </h2>
        <p className={s.watchLead}>{lead}</p>
        <ul className={s.watchGrid} data-rv="">
          {rows.map((row) => (
            <li key={row.name} className={"merios" in row && row.merios ? `${s.watchCard} ${s.watchMerios}` : s.watchCard}>
              <p className={s.watchName}>{row.name}</p>
              <p className={s.watchPrice}>{row.price}</p>
              <p className={s.watchWhat}>{row.what}</p>
              <p className={s.watchNote}>{row.note}</p>
              {"sources" in row && row.sources ? (
                <p className={s.watchSources}>
                  Source:{" "}
                  {row.sources.map((src, i) => (
                    <span key={src.href}>
                      {i > 0 ? ", " : null}
                      <a href={src.href} rel="nofollow noopener noreferrer" target="_blank">
                        {src.label}
                      </a>
                    </span>
                  ))}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
        <p className={s.watchCaption}>
          {caption} <a href="/apple-watch">What Merios reads from your Apple Watch</a>.
        </p>
      </div>
    </section>
  );
}
