import React from "react";
import { Search, SlidersHorizontal, Wrench } from "lucide-react";

export default function About() {
  const steps = [
    { n: "01", title: "วิเคราะห์ปัญหา", desc: "ตรวจสอบพื้นผิว กระบวนการพ่น และปัจจัยที่เกี่ยวข้องกับปัญหาหน้างาน", icon: Search, color: "from-cyan-400 to-blue-500" },
    { n: "02", title: "พัฒนาหรือปรับสูตร", desc: "ปรับคุณสมบัติของสี ทินเนอร์ หรือเคมีให้เหมาะกับวัสดุและการใช้งานจริง", icon: SlidersHorizontal, color: "from-emerald-400 to-teal-500" },
    { n: "03", title: "สนับสนุนการแก้ปัญหา", desc: "ช่วยวิเคราะห์ผลการใช้งานและหาแนวทางลดปัญหาที่กระทบต่อการผลิต", icon: Wrench, color: "from-orange-400 to-fuchsia-500" },
  ];

  return (
    <section id="about" className="relative overflow-hidden bg-white py-24">
      <div className="absolute right-0 top-12 h-72 w-72 rounded-full bg-yellow-100/70 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="inline-flex rounded-full bg-cyan-50 px-4 py-2 text-xs font-bold tracking-wide text-cyan-700">เกี่ยวกับอินโนแวค</p>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-slate-950 sm:text-4xl">
              ผู้ผลิตสีอุตสาหกรรมที่เข้าใจปัญหาหน้างานจริง
            </h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-slate-600 sm:text-lg lg:col-span-7">
            <p>
              อินโนแวค กรุ๊ป ผลิตและพัฒนาสีอุตสาหกรรม ทินเนอร์ และเคมีสำหรับงานพ่นสีในโรงงาน โดยให้ความสำคัญกับความสม่ำเสมอของคุณภาพในแต่ละลอต การยึดเกาะกับพื้นผิว และการนำไปใช้งานจริงในกระบวนการผลิต
            </p>
            <p>
              เราไม่ได้มุ่งเพียงการจำหน่ายสินค้า แต่ช่วยลูกค้าวิเคราะห์สาเหตุของปัญหางานพ่นสี เพื่อหาแนวทางปรับสูตรหรือการใช้งานให้เหมาะกับวัสดุ เครื่องจักร และสภาพแวดล้อมของแต่ละโรงงาน
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.n} className="group rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70">
                <div className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${s.color} text-white shadow-lg`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mb-3 text-sm font-extrabold tracking-wider text-slate-300">{s.n}</div>
                <h3 className="text-xl font-extrabold text-slate-950">{s.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
