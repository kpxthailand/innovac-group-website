import React from "react";
import { ArrowRight, MessageSquare } from "lucide-react";

interface FooterProps {
  onOpenContact: (initialProblemType?: string) => void;
}

export default function Footer({ onOpenContact }: FooterProps) {
  return (
    <footer className="bg-slate-950 text-white">
      <section className="relative overflow-hidden py-20">
        <div className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute -left-16 bottom-0 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-2xl md:p-12">
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-cyan-400 via-yellow-300 via-orange-400 to-fuchsia-500" />
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="text-sm font-bold tracking-wide text-cyan-300">ต้องการให้ทีมเทคนิคช่วยประเมิน?</p>
                <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">มีปัญหาในไลน์พ่นสี?</h2>
                <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
                  ส่งรายละเอียดปัญหาให้ทีมเทคนิคช่วยประเมินเบื้องต้น เพื่อหาแนวทางปรับสูตรหรือแก้ไขการใช้งานให้เหมาะกับหน้างานจริง
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
                <button onClick={() => onOpenContact("ปรึกษาทีมเทคนิค")} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5">
                  <MessageSquare className="h-4 w-4" /> ปรึกษาทีมเทคนิค
                </button>
                <button onClick={() => onOpenContact("ขอใบเสนอราคา")} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10">
                  ขอใบเสนอราคา <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-white/10 py-10">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <div className="inline-flex rounded-xl border border-white/10 px-3 py-2 text-xs font-extrabold tracking-[0.18em]">INNOVAC</div>
            <p className="mt-4 font-bold">บริษัท อินโนแวค กรุ๊ป จำกัด</p>
            <p className="mt-2 text-sm leading-7 text-slate-400">ผู้ผลิตสีอุตสาหกรรม ทินเนอร์ และเคมีสำหรับงานพ่นสีในโรงงาน</p>
          </div>
          <div>
            <h3 className="font-bold">ผลิตภัณฑ์</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>สีพ่นพลาสติก</li><li>สีพ่นเหล็ก</li><li>ทินเนอร์และสารเคมี</li><li>งานชุบ UV</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold">ข้อมูลติดต่อ</h3>
            <p className="mt-3 text-sm leading-7 text-slate-400">เตรียมพื้นที่สำหรับใส่ที่อยู่ เบอร์โทรศัพท์ อีเมล และ LINE Official เมื่อมีข้อมูลจริง</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
