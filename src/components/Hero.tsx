import React from "react";
import { motion } from "motion/react";
import { ArrowRight, MessageSquare } from "lucide-react";

interface HeroProps {
  onOpenContact: (initialProblemType?: string) => void;
}

function PaintSplashVisual() {
  const drops = [
    "left-[12%] top-[18%] h-8 w-8 bg-cyan-400",
    "left-[6%] bottom-[24%] h-5 w-5 bg-yellow-300",
    "right-[10%] top-[16%] h-7 w-7 bg-fuchsia-500",
    "right-[20%] bottom-[15%] h-10 w-10 bg-orange-400",
    "left-[40%] bottom-[5%] h-4 w-4 bg-emerald-400",
  ];

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-100 via-yellow-50 to-fuchsia-100 blur-3xl" />
      <div className="absolute inset-6 rounded-[38%_62%_55%_45%/45%_40%_60%_55%] bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-600 opacity-95 shadow-2xl shadow-cyan-300/30" />
      <div className="absolute left-[8%] top-[22%] h-[54%] w-[78%] rotate-[-10deg] rounded-[60%_40%_70%_30%/40%_55%_45%_60%] bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 opacity-90 mix-blend-multiply blur-[1px]" />
      <div className="absolute right-[4%] top-[28%] h-[45%] w-[55%] rotate-[16deg] rounded-[42%_58%_40%_60%/55%_45%_55%_45%] bg-gradient-to-br from-fuchsia-500 via-pink-500 to-purple-600 opacity-90 mix-blend-multiply" />
      <div className="absolute bottom-[12%] left-[18%] h-[34%] w-[60%] rotate-[8deg] rounded-[50%_50%_65%_35%/55%_35%_65%_45%] bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 opacity-80 mix-blend-multiply" />
      <div className="absolute inset-[20%] rounded-[42%_58%_55%_45%/55%_45%_55%_45%] bg-white/30 backdrop-blur-[1px]" />

      <div className="absolute bottom-8 left-8 right-8 grid grid-cols-3 gap-3">
        {["Plastic", "Metal", "UV"].map((item, idx) => (
          <div key={item} className="rounded-2xl border border-white/60 bg-white/75 p-3 shadow-lg backdrop-blur-md">
            <div className={`mb-2 h-2 rounded-full ${idx === 0 ? "bg-cyan-500" : idx === 1 ? "bg-orange-400" : "bg-fuchsia-500"}`} />
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{item}</div>
            <div className="mt-1 h-8 rounded-lg bg-slate-100" />
          </div>
        ))}
      </div>

      {drops.map((cls) => <span key={cls} className={`absolute rounded-full shadow-lg ${cls}`} />)}
    </div>
  );
}

export default function Hero({ onOpenContact }: HeroProps) {
  const handleScrollToProducts = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="hero" className="relative overflow-hidden bg-[radial-gradient(circle_at_85%_20%,#fff7ed_0%,transparent_26%),radial-gradient(circle_at_15%_20%,#ecfeff_0%,transparent_30%),linear-gradient(180deg,#ffffff_0%,#f8fafc_100%)] pt-32 pb-20 lg:min-h-screen lg:pt-36">
      <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-cyan-400 via-emerald-400 via-yellow-300 via-orange-400 via-red-500 to-fuchsia-500" />
      <div className="absolute -right-24 top-28 h-72 w-72 rounded-full bg-fuchsia-200/40 blur-3xl" />
      <div className="absolute -left-24 bottom-8 h-80 w-80 rounded-full bg-cyan-200/50 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-cyan-100 bg-white/80 px-4 py-2 shadow-sm backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500" />
            <span className="text-xs font-bold tracking-wide text-slate-600">โรงงานผลิตสีและเคมีอุตสาหกรรม</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            ผลิตสีอุตสาหกรรมตามสั่ง
            <br />
            พร้อมทีมเทคนิค
            <br />
            <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-fuchsia-600 bg-clip-text text-transparent">ช่วยแก้ปัญหาหน้างาน</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            พัฒนาสูตรสี ทินเนอร์ และเคมีสำหรับงานพ่นในโรงงานอุตสาหกรรม พร้อมช่วยวิเคราะห์ปัญหาที่เกิดขึ้นจริงในไลน์ผลิต เพื่อลดของเสีย งานตีกลับ และปัญหาที่กระทบต่อการผลิต
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button onClick={() => onOpenContact("ปรึกษาปัญหาไลน์พ่นสี")} className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-slate-900/15 transition hover:-translate-y-0.5 hover:bg-slate-800">
              <MessageSquare className="h-4 w-4" /> ปรึกษาปัญหาไลน์พ่นสี
            </button>
            <button onClick={handleScrollToProducts} className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-4 text-sm font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-200 hover:text-cyan-700">
              ดูผลิตภัณฑ์ <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.36 }} className="mt-10 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
            {["ปรับสูตรตามวัสดุ", "คุมเฉดสีในงานผลิต", "ช่วยดูปัญหาหน้างาน"].map((item, i) => (
              <div key={item} className="rounded-2xl border border-slate-100 bg-white/80 p-4 text-sm font-semibold text-slate-700 shadow-sm">
                <div className={`mb-3 h-1.5 rounded-full ${i === 0 ? "bg-cyan-400" : i === 1 ? "bg-orange-400" : "bg-fuchsia-500"}`} />
                {item}
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.16, duration: 0.7 }} className="lg:col-span-6">
          <PaintSplashVisual />
        </motion.div>
      </div>
    </section>
  );
}
