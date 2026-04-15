import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { teamValues } from "@/lib/site-data";

export const metadata = {
  title: "关于我们",
  description: "了解 AI编程俱乐部的定位、方法和价值观。",
};

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="About"
        title="我们想做的，不只是一个卖课网站"
        description="AICodeClub 更像是一套训练系统，帮助普通人和开发者用 AI 做产品、做效率、做新的收入机会。"
      />

      <section className="mx-auto max-w-7xl px-6 py-18 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <SectionHeading
            eyebrow="我们的理解"
            title="AI 编程最大的价值，不是代码本身，而是把创造门槛降下来"
            description="过去做产品需要较强技术背景，现在你只要能提出问题、拆解需求、理解业务，就能借助 AI 和现代工具更快完成落地。"
          />
          <div className="surface-card rounded-[2rem] p-8">
            <p className="text-base leading-8 text-slate-600">
              我们服务的核心人群主要有三类：零基础但想做产品的人、已经会编程但想把 AI
              真正用起来的人，以及希望通过 AI 做副业或提高收入的人。AICodeClub 的内容设计，会同时兼顾理解门槛、实战落地和商业场景，让学习不止停留在“看懂”，而是推进到“做成”。
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <SectionHeading
          eyebrow="价值观"
          title="我们坚持这三件事"
          description="它们决定了课程、训练营和社区为什么长这个样子。"
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {teamValues.map((item) => (
            <article key={item.title} className="surface-card rounded-[2rem] p-7">
              <h2 className="text-2xl font-semibold text-slate-950">{item.title}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-22 pt-10 lg:px-8">
        <div className="surface-card rounded-[2rem] p-8 md:p-10">
          <h2 className="text-3xl font-semibold text-slate-950">差异化在哪里</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              "不只讲写代码，更讲怎么用 AI 做产品和业务。",
              "不只讲工具功能，更讲完整工作流和落地方法。",
              "不只卖内容，更强调项目结果、社群和长期复用。",
            ].map((item) => (
              <div key={item} className="rounded-[1.5rem] border border-slate-200 bg-slate-50/80 p-5 text-base leading-8 text-slate-600">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
