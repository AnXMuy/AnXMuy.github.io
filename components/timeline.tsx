import { T } from "@/components/language-provider";
type TimelineItem = {
  date: string;
  title: string;
  tag?: string;
  detail?: string;
  meta?: string;
  metaHref?: string;
  focus?: string;
  mentor?: string;
  mentorHref?: string;
};

export function Timeline({ items }: { items: readonly TimelineItem[] }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li key={`${item.date}-${item.title}`}>
          <span className="timeline-dot" aria-hidden="true" />
          <time><T>{item.date}</T></time>
          <div>
            <strong><T>{item.title}</T>{item.tag ? <span className="timeline-tag"><T>{item.tag}</T></span> : null}</strong>
            {item.detail ? <p><T>{item.detail}</T></p> : null}
            {item.meta ? item.metaHref ? <a className="timeline-meta" href={item.metaHref} target="_blank" rel="noreferrer"><T>{item.meta}</T></a> : <span className="timeline-meta"><T>{item.meta}</T></span> : null}
            {item.mentor ? <p className="timeline-mentor">{item.mentorHref ? <a className="timeline-meta" href={item.mentorHref} target="_blank" rel="noreferrer"><T>{item.mentor}</T></a> : <T>{item.mentor}</T>}</p> : null}
            {item.focus ? <p className="timeline-focus"><T>{item.focus}</T></p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
