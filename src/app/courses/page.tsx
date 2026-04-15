import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { courseTracks, featuredCourses } from "@/lib/site-data";

export const metadata = {
  title: "课程",
  description: "查看 AI编程俱乐部课程体系，从入门课到实战课逐步提升。",
};

export default function CoursesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Courses"
        title="每门课都围绕一个实际结果来设计"
        description="不是学完一堆概念，而是学完就能做出工具、自动化流程、Agent 或可上线的小产品。"
      />

      <section className="mx-auto max-w-7xl px-6 py-18 lg:px-8">
        <div className="grid gap-6 xl:grid-cols-3">
          {courseTracks.map((course) => (
            <article key={course.name} className="surface-card rounded-[2rem] p-7">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-indigo-100 bg-indigo-50/80 px-3 py-1 text-sm font-semibold text-indigo-700/90">
                  {course.tag}
                </span>
                <span className="text-base text-slate-500">{course.price}</span>
              </div>
              <h2 className="mt-6 text-3xl font-semibold text-slate-950">{course.name}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600">{course.description}</p>
              <ul className="mt-6 space-y-3 text-base leading-7 text-slate-600">
                {course.bullets.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-indigo-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <SectionHeading
          eyebrow="课程亮点"
          title="内容设计偏互联网实战，不会把你带进纯理论"
          description="你会看到大量真实业务场景，比如内容自动化、工作流提效、Agent 项目和副业工具。"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {featuredCourses.map((course) => (
            <article key={course.title} className="surface-card rounded-[2rem] p-6">
              <p className="text-base font-medium text-indigo-700/90">{course.audience}</p>
              <h3 className="mt-3 text-2xl font-semibold text-slate-950">{course.title}</h3>
              <p className="mt-4 text-base leading-7 text-slate-600">{course.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-22 pt-10 lg:px-8">
        <div className="surface-card rounded-[2rem] p-8 md:p-10">
          <h2 className="text-3xl font-semibold text-slate-950">想更快拿到成果？</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            如果你更看重输出结果、项目上线和陪跑反馈，建议直接加入训练营。
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/bootcamp">查看训练营</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              咨询适合我的课程
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
