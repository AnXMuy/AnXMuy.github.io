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
  const papers = flatten(publications).sort((a, b) => Number(b.year) - Number(a.year));
  return (
    <main className="academic-cv" lang={zh ? "zh-CN" : "en"}>
      <div className="cv-toolbar">
        <PrintButton zh={zh} />
      </div>
      <article className="cv-paper">
        <header className="cv-heading">
          <h1>{zh ? "蒋梓轩" : site.name} <span>{zh ? "Zixuan Jiang (Andrew)" : `(${site.preferredName})`}</span></h1>
          <p className="cv-focus">{zh ? "音视频多模态智能 · 人机交互与协作" : "Audio-visual multimodal intelligence · Human–AI interaction"}</p>
          <div className="cv-contact">
            <a href={`mailto:${site.email}`}>Gmail</a>
            <a href="https://anxmuy.github.io/">Homepage</a>
            <a href={site.links.github}>GitHub</a>
            <a href={site.links.orcid}>ORCID</a>
          </div>
        </header>
        <section className="cv-section">
          <h2>{zh ? "教育经历" : "Education"}</h2>
          {education.map((item) => <div className="cv-entry" key={item.title}>
            <div className="cv-entry-head"><strong>{tr(item.title)} <span className="cv-tag">{tr(item.tag)}</span></strong><span>{tr(item.date)}</span></div>
            <p>{tr(item.detail)}</p>{"meta" in item && <p>{tr(item.meta)}</p>}
            {item.tag === "Bachelor" && <p>{zh ? "前六学期平均成绩 94.78/100，专业排名 5/66；CET-6 575。" : "Average 94.78/100 over six semesters; class rank 5/66; CET-6 575."}</p>}
            {item.tag === "Preparatory" && <p>{zh ? "专业排名 17/234（前 8%）。" : "Class rank 17/234 (top 8%)."}</p>}
          </div>)}
        </section>
        <section className="cv-section">
          <h2>{zh ? "科研经历" : "Research Experience"}</h2>
          {internships.map((item) => <div className="cv-entry" key={item.title}>
            <div className="cv-entry-head"><strong>{tr(item.title)}</strong><span>{tr(item.date)}</span></div>
            <p>{tr(item.detail)} · {tr(item.meta)}</p><p>{tr(item.focus)}</p>
            <p className="cv-research-detail">{item.detail === "X-LANCE Lab"
              ? (zh ? "AgenticASR 共同第一作者，研究保留最终意图的语音识别及评测；参与交互式语音识别、AuK 音频生成与编辑研究。" : "Co-first author of AgenticASR, studying intent-preserving speech recognition and evaluation; contributed to interactive ASR and AuK audio generation and editing.")
              : (zh ? "DescribeEarth 共同第一作者，研究遥感图像细粒度描述；参与开放词汇感知、遥感分割与评测基准研究。" : "Co-first author of DescribeEarth on fine-grained remote-sensing image captioning; contributed to open-vocabulary perception, segmentation, and benchmarks.")}</p>
          </div>)}
        </section>
        <section className="cv-section">
          <h2>{zh ? "项目与学生工作" : "Projects & Leadership"}</h2>
          <div className="cv-entry"><div className="cv-entry-head"><strong>MotionPilotX</strong><span>2025.09 – 2026.06</span></div>
            <p>{zh ? "项目负责人。主持开发基于 YOLOv11 的实时目标检测与运动姿态回归系统，部署于 Orange Pi RK3588，用于无人机端侧感知与控制；获西安交通大学腾飞杯创业赛道铜奖。" : "Project leader. Led a YOLOv11-based detection and motion-pose regression system on Orange Pi RK3588 for UAV perception and control; Bronze Prize, XJTU Tengfei Cup entrepreneurship track."}</p>
          </div>
          <p>{zh ? "学生工作：钱学森书院学生会科学家精神话剧团团长（2025）；钱学森书院 AI 学组成员，参与 DeepSeek 青年交流分享会。" : "Leadership: Head of the Qian Xuesen Honors College Scientist Spirit Drama Troupe (2025); AI Study Group member and speaker at the DeepSeek Youth Exchange Event."}</p>
        </section>
        <section className="cv-section">
          <h2>{zh ? "荣誉与奖项" : "Honors & Awards"}</h2>
          <ul className="cv-awards">{honors.map((item) => <li key={`${item.date}-${item.title}`}><span>{tr(item.title)}{"detail" in item && item.detail ? ` · ${tr(item.detail)}` : ""}</span><span>{item.date}</span></li>)}</ul>
        </section>
        <section className="cv-section">
          <h2>{zh ? "竞赛获奖" : "Competitions"}</h2>
          <ul className="cv-awards">{competitionGroups.flatMap((group) => [...group.items] as { date: string; title: string; detail: string }[]).map((item) => <li key={`${item.date}-${item.detail}`}><span>{tr(item.detail)} · {tr(item.title)}</span><span>{item.date}</span></li>)}</ul>
        </section>
        <section className="cv-section cv-papers-section">
          <h2>{zh ? "学术论文" : "Publications"}</h2>
          <p className="cv-note">{zh ? "* 共同贡献 · † 通讯作者。作者名单及发表状态以主页记录为准。" : "* Equal contribution · † Corresponding author. Author lists and publication status follow the homepage record."}</p>
          <ol className="cv-publications">{papers.map((paper) => <li key={paper.id}>
            <a className="cv-paper-title" href={paper.href}>{paper.title}</a>
            <p>{paper.authors.split("Zixuan Jiang").map((part, index) => <span key={index}>{index > 0 && <strong>Zixuan Jiang</strong>}{part}</span>)}</p>
            <p><strong>{paper.venue}</strong> · {paper.year}{"venueNote" in paper && paper.venueNote ? ` · ${paper.venueNote}` : ""}{paper.submission ? ` · ${zh ? "投稿至" : "Submitted to"} ${paper.submission}` : ""}</p>
          </li>)}</ol>
        </section>
      </article>
    </main>
  );
}
