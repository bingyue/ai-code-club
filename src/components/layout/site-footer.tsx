import Link from "next/link";

import { navItems, site } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/65 backdrop-blur-sm">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[1.3fr_0.7fr] lg:px-8">
        <div>
          <p className="text-xl font-semibold tracking-tight text-slate-900">{site.name}</p>
          <p className="mt-4 max-w-xl text-base leading-8 text-slate-600">
            {site.description}
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-base font-semibold text-slate-900">站点导航</p>
            <div className="mt-4 flex flex-col gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[15px] text-slate-600 transition hover:text-slate-950"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-base font-semibold text-slate-900">联系</p>
            <div className="mt-4 space-y-3 text-[15px] text-slate-600">
              <p>邮箱：{site.email}</p>
              <p>微信：{site.wechat}</p>
              <p>服务：课程 / 训练营 / 企业AI培训</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 px-6 py-5 text-center text-sm text-slate-500">
        © 2026 {site.brand}. 用 AI 把普通人变成产品创造者。
      </div>
    </footer>
  );
}
