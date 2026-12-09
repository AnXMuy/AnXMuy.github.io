import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { education, internships, honors, competitionGroups } from "@/data/resume";
import { publications, type PublicationNode } from "@/data/publications";
import { translations } from "@/data/translations";
import { PrintButton } from "@/components/print-button";
import "./resume.css";

export function generateStaticParams() {
  return [{ language: "en" }, { language: "zh" }];
}

function flatten(nodes: PublicationNode[]): Exclude<PublicationNode, { kind: "series" }>[] {
  return nodes.flatMap((node) => node.kind === "series" ? flatten(node.items) : [node]);
}

export default async function ResumePage({ params }: { params: Promise<{ language: string }> }) {
  const { language } = await params;
  if (language !== "en" && language !== "zh") notFound();
  const zh = language === "zh";
  const tr = (text: string) => zh ? translations[text] ?? text.replace(/Present/g, "至今") : text;
  const papers = flatten(publications);
  return (
    <main className="academic-cv" lang={zh ? "zh-CN" : "en"}>
      <div className="cv-toolbar">
        <a href={zh ? "/cv/en/" : "/cv/zh/"}>{zh ? "English CV" : "中文简历"}</a>
        <PrintButton zh={zh} />
      </div>
      <article className="cv-paper">
        <header className="cv-heading">
          <p className="cv-kicker">{zh ? "学术简历 · 研究与实践" : "ACADEMIC CURRICULUM VITAE"}</p>
          <h1>{zh ? "蒋梓轩" : site.name} <span>{zh ? "Zixuan Jiang" : `(${site.preferredName})`}</span></h1>
          <p className="cv-focus">{zh ? "音视频多模态智能 · 人机交互与协作" : "Audio-visual multimodal intelligence · Human–AI interaction"}</p>
          <div className="cv-contact">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href="https://anxmuy.github.io/">anxmuy.github.io</a>
            <a href={site.links.github}>github.com/AnXMuy</a>
            <a href={site.links.orcid}>orcid.org/0009-0008-2706-553X</a>
          </div>
        </header>
        <section className="cv-section">
          <h2>{zh ? "教育经历" : "Education"}</h2>
          {education.map((item) => <div className="cv-entry" key={item.title}>
            <div className="cv-entry-head"><strong>{tr(item.title)} <span className="cv-tag">{tr(item.tag)}</span></strong><span>{tr(item.date)}</span></div>
            <p>{tr(item.detail)}</p>{"meta" in item && <p>{tr(item.meta)}</p>}
          </div>)}
        </section>
        <section className="cv-section">
          <h2>{zh ? "科研经历" : "Research Experience"}</h2>
          {internships.map((item) => <div className="cv-entry" key={item.title}>
            <div className="cv-entry-head"><strong>{tr(item.title)}</strong><span>{tr(item.date)}</span></div>
            <p>{tr(item.detail)} · {tr(item.meta)}</p><p>{tr(item.focus)}</p>
          </div>)}
        </section>
        <section className="cv-section">
          <h2>{zh ? "学术论文" : "Publications"}</h2>
          <p className="cv-note">{zh ? "* 共同贡献 · † 通讯作者。作者名单及发表状态以主页记录为准。" : "* Equal contribution · † Corresponding author. Author lists and publication status follow the homepage record."}</p>
          <ol className="cv-publications">{papers.map((paper) => <li key={paper.id}>
            <a className="cv-paper-title" href={paper.href}>{paper.title}</a>
            <p>{paper.authors}</p>
            <p><strong>{paper.venue}</strong> · {paper.year}{"venueNote" in paper && paper.venueNote ? ` · ${paper.venueNote}` : ""}{paper.submission ? ` · ${zh ? "投稿至" : "Submitted to"} ${paper.submission}` : ""}</p>
            <a className="cv-url" href={paper.href}>{paper.href.replace(/^https?:\/\//, "")}</a>
          </li>)}</ol>
        </section>
        <section className="cv-section">
          <h2>{zh ? "荣誉与奖项" : "Honors & Awards"}</h2>
          <ul className="cv-awards">{honors.map((item) => <li key={`${item.date}-${item.title}`}><span>{tr(item.title)}{"detail" in item && item.detail ? ` · ${tr(item.detail)}` : ""}</span><span>{item.date}</span></li>)}</ul>
        </section>
        <section className="cv-section">
          <h2>{zh ? "竞赛获奖" : "Competitions"}</h2>
          <ul className="cv-awards">{competitionGroups.flatMap((group) => [...group.items] as { date: string; title: string; detail: string }[]).map((item) => <li key={`${item.date}-${item.detail}`}><span>{tr(item.detail)} · {tr(item.title)}</span><span>{item.date}</span></li>)}</ul>
        </section>
      </article>
    </main>
  );
}
