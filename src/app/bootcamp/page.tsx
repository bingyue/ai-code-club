import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { bootcampPlans } from "@/lib/site-data";

const bootcampHighlights = [
  "从 0 到 1 做产品，不是只听课。",
  "有作业、有点评、有群内答疑。",
  "从域名、部署到演示，一路陪跑。",
  "把项目推进到能展示、能交付、能变现的状态。",
];

export const metadata = {
  title: "训练营",
  description: "AI Agent训练营，结果导向的高强度陪跑项目。",
};

export default function BootcampPage() {
  return (
    <div>
      <PageHero
        eyebrow="Bootcamp"
        title="不是学会一点，而是把项目真正做出来"
        description="训练营是 AICodeClub 的核心产品。高密度实操、作业反馈和结果导向，是它和普通课程最大的区别。"
      />

      <section className="mx-auto max-w-7xl px-6 py-18 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            eyebrow="为什么选择训练营"
            title="如果你的目标是作品、上线和结果，这里更适合你"
            description="训练营不讲虚的。我们会聚焦你的方向、产品目标和执行节奏，推动项目持续往前走。"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {bootcampHighlights.map((item) => (
              <div key={item} className="surface-card rounded-[1.75rem] p-6 text-base leading-7 text-slate-700">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <SectionHeading
          eyebrow="营期设计"
          title="不同阶段，不同强度，目标都很明确"
          description="你可以根据时间安排和结果预期，选择适合自己的训练节奏。"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {bootcampPlans.map((plan) => (
            <article key={plan.duration} className="surface-card rounded-[2rem] p-7">
              <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-indigo-700/90 md:text-sm">
                {plan.duration}
              </p>
              <h2 className="mt-5 text-3xl font-semibold text-slate-950">{plan.fit}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600">{plan.result}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-22 pt-10 lg:px-8">
        <div className="surface-card rounded-[2rem] p-8 md:p-10">
          <h2 className="text-3xl font-semibold text-slate-950">训练营适合什么人</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              "已经有方向，但总是做不出成品的人。",
              "需要老师和社群推动执行的人。",
              "希望尽快拿作品、找机会、做变现的人。",
            ].map((item) => (
              <div key={item} className="rounded-[1.5rem] border border-slate-200 bg-slate-50/80 p-5 text-base leading-8 text-slate-600">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/contact">咨询训练营席位</ButtonLink>
            <ButtonLink href="/courses" variant="secondary">
              先看课程
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
