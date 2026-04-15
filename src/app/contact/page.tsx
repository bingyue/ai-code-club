import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { contactWays } from "@/lib/site-data";

export const metadata = {
  title: "联系方式",
  description: "联系 AI编程俱乐部，咨询课程、训练营和合作。",
};

export default function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title="想学课程、加入训练营，或者聊合作，都可以来找我们"
        description="目前网站是静态站版本，联系链路以邮箱和微信为主，后续可以继续扩展成表单、支付和用户系统。"
      />

      <section className="mx-auto max-w-7xl px-6 py-18 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {contactWays.map((item) => (
            <article key={item.label} className="surface-card rounded-[2rem] p-7">
              <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-indigo-700/90 md:text-sm">
                {item.label}
              </p>
              <h2 className="mt-5 text-2xl font-semibold text-slate-950">{item.value}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-22 pt-8 lg:px-8">
        <div className="surface-card rounded-[2rem] p-8 md:p-10">
          <h2 className="text-3xl font-semibold text-slate-950">推荐联系场景</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              "如果你不知道自己适合先上入门课还是直接进训练营，可以先来聊目标。",
              "如果你是企业团队，想做 AI 培训或 Agent 定制，也欢迎直接沟通。",
              "如果你想合作内容、品牌联名或资源互推，也可以邮件联系。",
            ].map((item) => (
              <div key={item} className="rounded-[1.5rem] border border-slate-200 bg-slate-50/80 p-5 text-base leading-8 text-slate-600">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="mailto:hello@aicodeclub.cn">发送邮件</ButtonLink>
            <ButtonLink href="/bootcamp" variant="secondary">
              先看训练营
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
