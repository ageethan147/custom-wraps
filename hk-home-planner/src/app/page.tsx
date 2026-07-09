import Link from "next/link";
import { getEstateStats } from "@/data/estates";

export default function HomePage() {
  const stats = getEstateStats();
  const features = [
    {
      icon: "🎲",
      title: "3D 效果預覽",
      description:
        "即時 3D 預覽你嘅設計方案，拖動旋轉睇清楚每個角度。",
    },
    {
      icon: "🎨",
      title: "10 種設計風格",
      description:
        "日式、北歐、工業、輕奢、侘寂等風格，一鍵套用全屋配色。",
    },
    {
      icon: "📤",
      title: "匯出分享方案",
      description:
        "下載平面圖同設計文件，直接 Email 或 WhatsApp 俾裝修公司。",
    },
    {
      icon: "🏢",
      title: "全港屋苑資料庫",
      description:
        "涵蓋香港島、九龍、新界，私人屋苑、公屋、居屋、村屋。",
    },
  ];

  const highlights = [
    { value: `${stats.total}+`, label: "屋苑" },
    { value: `${stats.unitTypes}+`, label: "單位類型" },
    { value: "10", label: "設計風格" },
    { value: "4", label: "房屋類型" },
  ];

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏠</span>
            <div>
              <div className="text-lg font-bold text-stone-800">居設計</div>
              <div className="text-xs text-stone-400">HK Home Planner</div>
            </div>
          </div>
          <Link
            href="/plan"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            開始規劃 →
          </Link>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-4 py-16 text-center">
          <p className="mb-4 text-sm font-medium text-blue-600">
            香港新屋裝修 · 零設計經驗都搞得掂
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-stone-900 sm:text-5xl">
            用實際尺寸
            <br />
            <span className="text-blue-600">規劃你嘅理想家居</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-stone-600 leading-relaxed">
            買咗新樓但唔識設計？居設計幫你按香港屋苑嘅實際單位尺寸，
            自由搭配家具，規劃出屬於自己嘅家居空間。
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/plan"
              className="rounded-xl bg-blue-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all"
            >
              立即開始規劃
            </Link>
            <Link
              href="/plan"
              className="rounded-xl border border-stone-300 px-8 py-3.5 text-base font-medium text-stone-700 hover:bg-stone-100 transition-all"
            >
              了解功能
            </Link>
          </div>
        </section>

        <section className="border-y border-stone-200 bg-white py-8">
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-4 sm:grid-cols-4">
            {highlights.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-blue-600">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-stone-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-16">
          <h2 className="text-center text-2xl font-bold text-stone-800 mb-10">
            點解選擇居設計？
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-stone-200 bg-white p-6 hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-stone-800">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-gradient-to-br from-blue-600 to-indigo-700 py-16">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              準備好設計你嘅新屋？
            </h2>
            <p className="mt-4 text-blue-100 leading-relaxed">
              唔使請設計師，唔使自己量度。揀返你嘅屋苑，我哋幫你按實際尺寸規劃。
            </p>
            <Link
              href="/plan"
              className="mt-8 inline-block rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-blue-600 shadow-lg hover:bg-blue-50 transition-all"
            >
              免費開始使用 →
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 bg-white py-8">
        <div className="mx-auto max-w-5xl px-4 text-center text-sm text-stone-400">
          <p>居設計 HK Home Planner · 幫香港人規劃理想家居</p>
          <p className="mt-1">
            屋苑尺寸資料僅供參考，實際尺寸請以物業合約為準
          </p>
        </div>
      </footer>
    </div>
  );
}
