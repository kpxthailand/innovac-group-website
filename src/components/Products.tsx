import React from "react";
import { ArrowRight, Droplets, Layers, Sparkles, SprayCan } from "lucide-react";

interface ProductsProps {
  onOpenContact: (initialProblemType?: string) => void;
}

function ProductVisual({ color }: { color: string }) {
  return (
    <div className="relative h-48 overflow-hidden rounded-3xl bg-slate-50">
      <div className={`absolute -right-10 -top-12 h-44 w-44 rounded-full bg-gradient-to-br ${color} blur-2xl opacity-80`} />
      <div className={`absolute bottom-8 left-8 h-28 w-52 rotate-[-8deg] rounded-[45%_55%_55%_45%/45%_45%_55%_55%] bg-gradient-to-br ${color} shadow-xl opacity-95`} />
      <div className="absolute bottom-7 left-10 h-16 w-40 rotate-[-8deg] rounded-2xl bg-white/35 backdrop-blur-sm" />
      <div className="absolute bottom-4 right-6 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => <span key={i} className="h-9 w-9 rounded-xl bg-white/75 shadow-sm" />)}
      </div>
    </div>
  );
}

export default function Products({ onOpenContact }: ProductsProps) {
  const products = [
    { title: "สีพ่นพลาสติก", desc: "สีสำหรับชิ้นส่วนพลาสติกในงานอุตสาหกรรม สามารถพัฒนาหรือปรับสูตรให้เหมาะกับวัสดุและการใช้งาน", icon: Layers, color: "from-cyan-400 via-blue-500 to-violet-500" },
    { title: "สีพ่นเหล็ก", desc: "สีสำหรับชิ้นงานโลหะและเหล็กในกระบวนการผลิตอุตสาหกรรม", icon: SprayCan, color: "from-orange-300 via-red-400 to-fuchsia-500" },
    { title: "ทินเนอร์และสารเคมี", desc: "ผลิตภัณฑ์สำหรับการผสมสี การปรับความหนืด และการใช้งานในกระบวนการพ่นสี", icon: Droplets, color: "from-emerald-300 via-teal-400 to-cyan-500" },
    { title: "งานชุบ UV", desc: "ผลิตภัณฑ์และโซลูชันสำหรับงานเคลือบผิวที่เกี่ยวข้องกับกระบวนการ UV", icon: Sparkles, color: "from-yellow-300 via-orange-400 to-pink-500" },
  ];

  return (
    <section id="products" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="inline-flex rounded-full bg-white px-4 py-2 text-xs font-bold tracking-wide text-slate-600 shadow-sm">ผลิตภัณฑ์</p>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-slate-950 sm:text-4xl">ผลิตภัณฑ์สำหรับงานพ่นสีในภาคอุตสาหกรรม</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">จัดกลุ่มผลิตภัณฑ์ให้ลูกค้าโรงงานเลือกพูดคุยกับทีมเทคนิคได้ง่ายขึ้น โดยรายละเอียดสูตรและการใช้งานขึ้นอยู่กับวัสดุและเงื่อนไขหน้างานจริง</p>
          </div>
          <button onClick={() => onOpenContact("สอบถามผลิตภัณฑ์")} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-bold text-slate-900 shadow-sm ring-1 ring-slate-200 transition hover:text-cyan-700">
            สอบถามผลิตภัณฑ์ <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => {
            const Icon = p.icon;
            return (
              <article key={p.title} className="overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <ProductVisual color={p.color} />
                <div className="p-6">
                  <div className={`mb-4 inline-flex rounded-2xl bg-gradient-to-br ${p.color} p-3 text-white shadow-lg`}><Icon className="h-5 w-5" /></div>
                  <h3 className="text-xl font-extrabold text-slate-950">{p.title}</h3>
                  <p className="mt-3 min-h-[112px] leading-7 text-slate-600">{p.desc}</p>
                  <button onClick={() => onOpenContact(p.title)} className="mt-5 text-sm font-bold text-cyan-700 hover:text-cyan-900">ดูรายละเอียด →</button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
