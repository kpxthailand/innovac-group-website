import React from "react";
import { Factory, FlaskConical, Wrench } from "lucide-react";

interface SolutionsProps {
  onOpenContact: (initialProblemType?: string) => void;
}

export default function Solutions({ onOpenContact }: SolutionsProps) {
  const items = [
    { n: "01", title: "ผลิตและจัดส่งสำหรับโรงงาน", desc: "รองรับการสั่งผลิตสำหรับโรงงานที่มีการใช้งานต่อเนื่อง โดยให้ความสำคัญกับความสม่ำเสมอของคุณภาพและเฉดสี", icon: Factory, color: "from-cyan-400 to-blue-500" },
    { n: "02", title: "พัฒนาสูตรเฉพาะงาน", desc: "ปรับสูตรสี ทินเนอร์ และเคมีให้เหมาะกับวัสดุ เครื่องจักร กระบวนการพ่น และเงื่อนไขการใช้งานจริง", icon: FlaskConical, color: "from-emerald-400 to-teal-500" },
    { n: "03", title: "ทีมเทคนิคช่วยวิเคราะห์หน้างาน", desc: "ช่วยตรวจสอบสาเหตุของปัญหาและหาแนวทางแก้ไข เพื่อลดของเสียและปัญหาที่กระทบต่อการผลิต", icon: Wrench, color: "from-orange-400 to-fuchsia-500" },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <p className="inline-flex rounded-full bg-slate-50 px-4 py-2 text-xs font-bold tracking-wide text-slate-600">โซลูชันสำหรับโรงงานอุตสาหกรรม</p>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-slate-950 sm:text-4xl">มากกว่าการจำหน่ายสี คือการช่วยให้กระบวนการผลิตมีความเสถียรมากขึ้น</h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.n} className="rounded-[2rem] border border-slate-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className={`mb-6 h-2 rounded-full bg-gradient-to-r ${item.color}`} />
                <div className="flex items-start justify-between gap-4">
                  <div className="text-5xl font-black tracking-tight text-slate-100">{item.n}</div>
                  <div className={`rounded-2xl bg-gradient-to-br ${item.color} p-3 text-white shadow-lg`}><Icon className="h-6 w-6" /></div>
                </div>
                <h3 className="mt-8 text-2xl font-extrabold text-slate-950">{item.title}</h3>
                <p className="mt-4 leading-8 text-slate-600">{item.desc}</p>
                <button onClick={() => onOpenContact(item.title)} className="mt-7 rounded-full border border-slate-200 px-5 py-3 text-sm font-bold text-slate-800 transition hover:border-cyan-200 hover:text-cyan-700">
                  ติดต่อทีมเทคนิค
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
