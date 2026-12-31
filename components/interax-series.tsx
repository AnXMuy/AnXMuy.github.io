"use client";

import { Layers3 } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { ResourceLinks } from "@/components/publication-tree";
import { interax } from "@/data/interax";

export function InteraxSeries() {
  const { language, translate } = useLanguage();
  const zh = language === "zh";
  const blog = zh ? interax.blogZh : interax.blog;
  return (
    <section id="interax" className="publication-series" data-depth={0} aria-labelledby="interax-title">
      <header className="series-header">
        <div>
          <p>{zh ? "开源系列 01" : "Open Source Series 01"}</p>
          <h2 id="interax-title">{zh ? "实时交互智能体" : "Real-Time Interactive Agents"}</h2>
        </div>
        <div className="series-count"><Layers3 aria-hidden="true" /><strong>1</strong><span>{zh ? "项目" : "project"}</span></div>
      </header>
      <div className="series-items">
        <article className="featured-paper">
          <video className="featured-video" controls playsInline preload="none" poster={interax.poster}
            aria-label={zh ? "Interax 发布演示，1 分 54 秒" : "Interax release demo, 1 minute 54 seconds"}>
            <source src={interax.video} type="video/mp4" />
            <source src={interax.fallback} type="video/mp4" />
          </video>
          <div className="featured-copy">
            <p className="paper-type">{translate("Featured work")} · 2026</p>
            <h3><a href={blog} target="_blank" rel="noreferrer">{zh ? "Interax：面向实时交互的开源智能体框架" : "Interax: An Open-Source Framework for Real-Time Interaction"}</a></h3>
            <p className="paper-authors"><strong>Zixuan Jiang</strong> · {zh ? "核心作者" : "Core Author"} · Open Interaction Lab</p>
            <ResourceLinks resources={[
              { label: "Live Demo", href: interax.demo },
              { label: "GitHub", href: interax.github },
              { label: "Blog", href: blog },
            ]} />
            <ul className="paper-highlights">
              <li>{zh ? "智能体边听边做。你可以随时打断、追问或调整需求，实时看到页面和动画的变化。" : "Talk to the agent as it builds interactive pages and animations. Interrupt or change direction as you see the results."}</li>
              <li>{zh ? "在 Live Lecture 中，讲到难点时可以直接说“换个例子”，AI 会边讲边更新课件。" : "In Live Lecture, ask for a different example mid-lesson and watch the slides change as the AI explains it."}</li>
              <li>{zh ? "我的主要贡献是设计与实现 Interax Work，并负责在线部署与维护。" : "My primary contributions are designing and implementing Interax Work, and maintaining the online deployment."}</li>
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
