import Link from "next/link";
import { Localized, T } from "@/components/language-provider";
import { ContentSection } from "@/components/content-section";
import { ProfileHero } from "@/components/profile-hero";
import { News } from "@/components/news";
import { Timeline } from "@/components/timeline";
import { education, internships } from "@/data/resume";
import { site } from "@/data/site";

export default function Home() {
  return (
    <main className="home-main">
      <div className="content-container academic-layout">
        <ProfileHero />
        <div className="home-sections">
          <ContentSection index="01" title="About Me" id="about">
            <div className="about-copy">
              <p><Localized
                en={<>I am <strong>Zixuan Jiang (Andrew)</strong>, an undergraduate studying Artificial Intelligence at <a href="https://www.xjtu.edu.cn/">Xi&apos;an Jiaotong University</a>. My research interests span <strong>audio, visual, and multimodal intelligence</strong>, with a current focus on speech interaction and full-duplex models.</>}
                zh={<>我是<strong>蒋梓轩（Zixuan Jiang / Andrew）</strong>，西安交通大学人工智能专业本科生。我的研究兴趣是<strong>音频、视觉与多模态智能</strong>，目前主要关注语音交互与全双工模型。</>}
              /></p>
              <p><Localized
                en={<>I am currently a research intern at <strong>Huawei Noah’s Ark Lab</strong>, mentored by <a href="https://xzf-thu.github.io/">Zhifei Xie</a>. I also work with <a href="https://chenxie95.github.io/">Xie Chen</a> on speech recognition, generation, and editing. In <strong>2027</strong>, I will begin a PhD in Computer Science at <a href="https://www.sii.edu.cn/">Shanghai Innovation Institute</a> and <a href="https://cs.sjtu.edu.cn/">Shanghai Jiao Tong University</a>, advised by Xie Chen.</>}
                zh={<>目前，我在<strong>华为诺亚研究院</strong>实习，指导者为<a href="https://xzf-thu.github.io/">谢之非</a>。我也正在跟随<a href="https://chenxie95.github.io/">陈谐老师</a>开展语音识别、生成与编辑研究。我将在 <strong>2027 年</strong>正式进入<a href="https://www.sii.edu.cn/">上海创智学院</a>与<a href="https://cs.sjtu.edu.cn/">上海交通大学</a>攻读计算机科学博士学位，导师为陈谐老师。</>}
              /></p>
              <p><Localized
                en={<>During my undergraduate studies, I also conducted research on remote sensing image interpretation at XJTU&apos;s School of Computer Science with <strong>Xiangyong Cao</strong> and <a href="https://likyoo.github.io/">Dr. Kaiyu Li</a>. I entered XJTU through the Young Gifted Program in 2021 and joined its Artificial Intelligence Experimental Class in 2023.</>}
                zh={<>本科阶段，我也在西安交通大学计算机学院跟随<strong>曹相湧老师</strong>和<a href="https://likyoo.github.io/">李开宇博士</a>进行遥感图像解译相关研究。我于 2021 年进入西安交大少年班，2023 年进入人工智能试验班。</>}
              /></p>
              <p className="collaboration-note"><Localized en={<>For research collaborations in audio, vision, or multimodal learning, please <a href={`mailto:${site.email}`}>get in touch</a>.</>} zh={<>欢迎就音频、视觉与多模态学习方向的科研合作<a href={`mailto:${site.email}`}>邮件联系我</a>。</>} /></p>
              <p className="personal-interests"><Localized en="Outside research, I enjoy music and playing the piano. I served as Music Director and Head of the Qian Xuesen Honors College Student Union Scientist Spirit Drama Troupe." zh="科研之外，我喜欢音乐与钢琴，也曾担任钱学森书院学生会科学家精神话剧团音乐总监和团长。" /></p>
            </div>
          </ContentSection>

          <ContentSection index="02" title="Research Interests" id="research">
            <ul className="research-interests">
              <li><Localized en={<><strong>Multimodal understanding & representation.</strong> I study how audio and video can be combined to understand what is happening and why, and how models can learn representations that capture both.</>} zh={<><strong>多模态理解与表征。</strong>我研究如何结合音频与视频来理解正在发生什么、为何发生，以及模型如何学习保留两种模态信息的表征。</>} /></li>
              <li><Localized en={<><strong>Human–AI interaction & collaboration.</strong> I study how audio-visual systems can interpret human intent, learn from feedback, and support natural interaction.</>} zh={<><strong>人机交互与协作。</strong>我关注音视频系统如何理解人的意图、利用反馈，并支持自然的交互与协作。</>} /></li>
            </ul>
            <p className="earlier-research"><Localized en={<>My earlier work focused on <strong>remote sensing image interpretation</strong>, especially detailed localized captioning and open-vocabulary perception.</>} zh={<>我此前的研究聚焦<strong>遥感图像解译</strong>，尤其是精细区域描述与开放词汇感知。</>} /> <Link href="/publications/"><T zh="完整论文列表">Full publication list</T> →</Link></p>
          </ContentSection>

          <ContentSection index="03" title="News" id="news"><News /></ContentSection>
          <ContentSection index="04" title="Education" id="education"><Timeline items={education} /></ContentSection>
          <ContentSection index="05" title="Experiences" id="research-experience"><Timeline items={internships} /></ContentSection>
        </div>
      </div>
    </main>
  );
}
