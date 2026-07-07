import React from "react";
import { AlertTriangle } from "lucide-react";

interface ProblemsProps {
  onOpenContact: (initialProblemType?: string) => void;
}

export default function Problems({ onOpenContact }: ProblemsProps) {
  const problems = [
    ["สีลอกล่อน", "สีไม่ยึดเกาะกับพื้นผิว ทำให้งานหลุดลอกหลังพ่นหรือหลังใช้งาน", "from-cyan-400 to-blue-500"],
    ["สีพ่นไม่ติด", "อาจเกิดจากการเตรียมพื้นผิว สารเคมี หรือสูตรสีที่ไม่เหมาะกับกระบวนการผลิต", "from-emerald-400 to-teal-500"],
    ["เฉดสีคลาดเคลื่อน", "สีในแต่ละลอตไม่ตรงกัน ทำให้ควบคุมคุณภาพของชิ้นงานได้ยาก", "from-yellow-300 to-orange-400"],
    ["สีขึ้นฝ้าขาว", "อาจเกี่ยวข้องกับความชื้น ตัวทำละลาย หรือสภาพแวดล้อมในขณะพ่น", "from-orange-400 to-red-500"],
    ["งานพ่นเสียซ้ำ", "ของเสียที่เกิดขึ้นต่อเนื่องส่งผลต่อต้นทุนและประสิทธิภาพของไลน์ผลิต", "from-fuchsia-500 to-pink-500"],
    ["ชิ้นงานโดนตีกลับ", "งานที่ไม่ผ่านข้อกำหนดทำให้เสียเวลา กระทบต้นทุน และการส่งมอบสินค้า", "from-violet-500 to-blue-500"],
  ];

  return (
    <section id="problems" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex rounded-full bg-white px-4 py-2 text-xs font-bold tracking-wide text-slate-600 shadow-sm">ปัญหาที่พบบ่อยในงานพ่นสี</p>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-slate-950 sm:text-4xl">ปัญหาในไลน์ผลิตที่เราเข้าไปช่วยวิเคราะห์</h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">ปัญหางานพ่นสีอาจเกิดจากหลายปัจจัย ทั้งพื้นผิว สูตรสี สารเคมี กระบวนการพ่น และสภาพแวดล้อมในการผลิต</p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {problems.map(([title, desc, color], idx) => (
            <div key={title} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className={`mb-5 h-1.5 rounded-full bg-gradient-to-r ${color}`} />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-extrabold tracking-wider text-slate-400">ปัญหา {String(idx + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-xl font-extrabold text-slate-950">{title}</h3>
                </div>
                <AlertTriangle className="h-5 w-5 text-slate-300" />
              </div>
              <p className="mt-4 min-h-[84px] leading-7 text-slate-600">{desc}</p>
              <button onClick={() => onOpenContact(title)} className="mt-5 text-sm font-bold text-cyan-700 hover:text-cyan-900">ปรึกษาปัญหานี้ →</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
