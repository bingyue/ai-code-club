import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  benefits,
  courseTracks,
  featuredCourses,
  heroStats,
  learningPath,
  problemCards,
  site,
} from "@/lib/site-data";

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="grid-fade absolute inset-0 opacity-60" />
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
          <div>
            <div className="inline-flex items-center rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-[15px] font-medium text-slate-700 shadow-[0_8px_24px_rgba(191,219,254,0.18)]">
              AI时代的编程第一站
            </div>
            <h1 className="mt-8 max-w-4xl text-5xl font-semibold leading-tight tracking-tight text-slate-950 md:text-7xl">
              人人都能用AI写代码，
              <span className="bg-[linear-gradient(135deg,#38bdf8_0%,#818cf8_52%,#c4b5fd_100%)] bg-clip-text text-transparent">
                把想法变成产品。
              </span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600">
              {site.description}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/bootcamp">加入训练营</ButtonLink>
              <ButtonLink href="/courses" variant="secondary">
                查看课程体系
              </ButtonLink>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {heroStats.map((item) => (
                <div key={item.label} className="surface-card rounded-3xl p-5 transition duration-300 hover:-translate-y-1">
                  <p className="text-3xl font-semibold text-slate-950">{item.value}</p>
                  <p className="mt-2 text-base leading-7 text-slate-500">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="surface-card relative rounded-[2rem] p-6 md:p-8">
            <div className="absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(196,181,253,0.9),transparent)]" />
            <div className="rounded-[1.5rem] border border-slate-200/90 bg-white/92 p-6 shadow-[0_18px_40px_rgba(148,163,184,0.08)]">
              <p className="text-base font-semibold text-indigo-700/90">为什么现在要学 AI 编程</p>
              <div className="mt-6 space-y-5">
                {[
                  "不再被技术门槛卡住，普通人也能做工具、做产品、做自动化。",
                  "程序员效率提升不止一点，开发、测试、文档、协作都能 AI 化。",
                  "会用 AI 做产品的人，正在拿走未来 3 年的红利。",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-slate-200/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(248,250,252,0.82))] p-4 text-base leading-8 text-slate-600 transition duration-300 hover:border-indigo-100 hover:bg-white"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] border border-slate-200/85 bg-white/82 p-5">
                <p className="text-[15px] font-medium text-slate-500">适合谁</p>
                <p className="mt-3 text-lg font-semibold text-slate-950">
                  零基础用户、程序员、想做副业的人
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-slate-200/85 bg-white/82 p-5">
                <p className="text-[15px] font-medium text-slate-500">核心结果</p>
                <p className="mt-3 text-lg font-semibold text-slate-950">
                  学会用 AI 做产品，并真正拿到成果
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-18 lg:px-8">
        <SectionHeading
          eyebrow="产品介绍"
          title="AI 编程能帮你解决什么问题"
          description="不只是学一门新技术，而是把从想法到产品的整个过程压缩到普通人也能掌控的程度。"
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {problemCards.map((card) => (
            <article
              key={card.title}
              className="surface-card rounded-[2rem] p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo-100"
            >
              <h3 className="text-2xl font-semibold tracking-tight text-slate-950">{card.title}</h3>
              <p className="mt-4 text-base leading-7 text-slate-600">{card.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-18 lg:px-8">
        <SectionHeading
          eyebrow="课程体系"
          title="从入门到实战，再到高强度训练营"
          description="你可以根据自己的基础和目标选择路径，也可以沿着完整学习曲线持续升级。"
        />
        <div className="mt-10 grid gap-6 xl:grid-cols-3">
          {courseTracks.map((course) => (
            <article
              key={course.name}
              className="surface-card rounded-[2rem] p-7 transition duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full border border-indigo-100 bg-indigo-50/80 px-3 py-1 text-sm font-semibold text-indigo-700/90">
                  {course.tag}
                </span>
                <span className="text-base text-slate-500">{course.price}</span>
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-slate-950">{course.name}</h3>
              <p className="mt-4 text-base leading-7 text-slate-600">{course.description}</p>
              <ul className="mt-6 space-y-3 text-base leading-7 text-slate-600">
                {course.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-indigo-300" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-18 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="学完收获"
            title="你拿到的不只是知识，而是能持续复用的能力"
            description="我们更在意你能不能在现实工作和业务里真正用起来，所以课程设计从第一天就围绕成果物展开。"
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map((item) => (
              <div
                key={item}
                className="surface-card rounded-[1.75rem] p-6 text-base leading-7 text-slate-700 transition duration-300 hover:-translate-y-1"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-18 lg:px-8">
        <SectionHeading
          eyebrow="学习路径"
          title="一条适合普通人的 AI 编程成长路线"
          description="先建立认知，再快速出成果，再把成果推向更完整的产品和商业化场景。"
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-4">
          {learningPath.map((item) => (
            <article
              key={item.step}
              className="surface-card rounded-[2rem] p-6 transition duration-300 hover:-translate-y-1"
            >
              <p className="text-[13px] font-semibold tracking-[0.22em] text-indigo-700/90 md:text-sm">
                {item.step}
              </p>
              <h3 className="mt-4 text-2xl font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-4 text-base leading-8 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-18 lg:px-8">
        <SectionHeading
          eyebrow="热门内容"
          title="围绕结果设计，而不是围绕概念堆砌"
          description="每一门课都希望你学完就能做出真实成果，不是看完就结束。"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {featuredCourses.map((course) => (
            <article
              key={course.title}
              className="surface-card rounded-[2rem] p-6 transition duration-300 hover:-translate-y-1"
            >
              <p className="text-base font-medium text-indigo-700/90">{course.audience}</p>
              <h3 className="mt-3 text-2xl font-semibold text-slate-950">{course.title}</h3>
              <p className="mt-4 text-base leading-7 text-slate-600">{course.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-22 pt-10 lg:px-8">
        <div className="surface-card relative overflow-hidden rounded-[2.25rem] p-8 md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(186,230,253,0.2),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(221,214,254,0.26),transparent_35%)]" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.24em] text-indigo-700/90 md:text-sm">
                CTA
              </p>
              <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
                如果你想用 AI 做产品、提效率、搞副业，现在就是最好的开始时间。
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                先从课程入门，或者直接加入训练营，在更密集的反馈和实操里把项目做出来。
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
              <ButtonLink href="/bootcamp">加入训练营</ButtonLink>
              <ButtonLink href="/courses" variant="secondary">
                购买课程
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
