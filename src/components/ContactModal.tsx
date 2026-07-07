import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Check, Send, AlertTriangle, Building, User, Phone, Mail, FileText, Settings } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: string;
}

export default function ContactModal({ isOpen, onClose, initialType = "" }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    role: "ผู้จัดการฝ่ายผลิต",
    problemType: initialType || "สีลอกล่อน",
    substrate: "พลาสติก",
    details: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Generate a professional B2B technical ticket ID based on date/time
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const dateCode = new Date().toISOString().slice(2, 10).replace(/-/g, "");
    setTicketId(`INV-${dateCode}-${randomNum}`);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      company: "",
      phone: "",
      email: "",
      role: "ผู้จัดการฝ่ายผลิต",
      problemType: "สีลอกล่อน",
      substrate: "พลาสติก",
      details: "",
    });
    setIsSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 text-slate-100 shadow-2xl"
          >
            {/* Spectrum Accent Line */}
            <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 via-cyan-400 via-emerald-400 via-amber-400 via-orange-400 to-fuchsia-500" />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 p-6">
              <div>
                <h3 className="text-xl font-bold tracking-tight text-white">
                  {isSubmitted ? "ระบบบันทึกคำขอรับการปรึกษาสำเร็จ" : "ติดต่อปรึกษาทีมเทคนิค / ขอใบเสนอราคา"}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  {isSubmitted ? "เราได้จำลองระบบออกบัตรประสานงานด้านเทคนิคแล้ว" : "กรุณากรอกข้อมูลปัญหาหน้างานจริง เพื่อทีมวิศวกรวิเคราะห์แนวทางแก้ไข"}
                </p>
              </div>
              <button
                onClick={onClose}
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                id="close-modal-btn"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content */}
            <div className="max-h-[75vh] overflow-y-auto p-6">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Grid fields */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-1.5">
                        ชื่อ-นามสกุล ผู้ติดต่อ <span className="text-orange-500">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="เช่น คุณวิชัย รักดี"
                          className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-1.5">
                        ชื่อโรงงาน / บริษัท <span className="text-orange-500">*</span>
                      </label>
                      <div className="relative">
                        <Building className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                        <input
                          type="text"
                          required
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="เช่น บริษัท ยานยนต์ไทย จำกัด"
                          className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-1.5">
                        เบอร์โทรศัพท์ <span className="text-orange-500">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="เช่น 081-234-5678"
                          className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-1.5">
                        อีเมลสำหรับติดต่อ
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="เช่น contact@company.com"
                          className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-1.5">
                        แผนก / บทบาทหน้าที่
                      </label>
                      <div className="relative">
                        <Settings className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                        <select
                          value={formData.role}
                          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                          className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2 pl-10 pr-4 text-sm text-white focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 appearance-none"
                        >
                          <option value="ผู้จัดการฝ่ายผลิต">ผู้จัดการฝ่ายผลิต (Production Manager)</option>
                          <option value="เจ้าของโรงงาน">เจ้าของโรงงาน (Factory Owner)</option>
                          <option value="ฝ่ายจัดซื้อ">ฝ่ายจัดซื้อ (Purchasing Department)</option>
                          <option value="วิศวกร">วิศวกร (Engineer)</option>
                          <option value="ฝ่ายควบคุมคุณภาพ">ฝ่ายควบคุมคุณภาพ (Quality Control)</option>
                          <option value="อื่นๆ">อื่นๆ</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-1.5">
                        วัสดุพื้นผิวชิ้นงานที่พ่นสี
                      </label>
                      <div className="relative">
                        <FileText className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                        <select
                          value={formData.substrate}
                          onChange={(e) => setFormData({ ...formData, substrate: e.target.value })}
                          className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2 pl-10 pr-4 text-sm text-white focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 appearance-none"
                        >
                          <option value="พลาสติก">พลาสติก (PP, ABS, PC, Acrylic, ฯลฯ)</option>
                          <option value="เหล็ก / โลหะ">เหล็ก / โลหะ (Steel, Aluminum, Cast Iron)</option>
                          <option value="ไม้">ไม้ (Wood, MDF, Veneer)</option>
                          <option value="อื่นๆ">อื่นๆ / พื้นผิวแบบผสม</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-1.5">
                      ปัญหาในไลน์ผลิตหลักที่ต้องการวิเคราะห์แก้ไข <span className="text-orange-500">*</span>
                    </label>
                    <select
                      value={formData.problemType}
                      onChange={(e) => setFormData({ ...formData, problemType: e.target.value })}
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2.5 px-3 text-sm text-white focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                    >
                      <option value="สีลอกล่อน">สีลอกล่อน — หลุดลอกล่อนหลังพ่นเสร็จหรือทดสอบแรงยึดเกาะ</option>
                      <option value="สีพ่นไม่ติด">สีพ่นไม่ติด — ผิวชิ้นงานไล่น้ำยา/สีไม่สม่ำเสมอ ผิวส้ม ปัญหาผิวเหนอะ</option>
                      <option value="เฉดสีคลาดเคลื่อน">เฉดสีคลาดเคลื่อน — สีลอตใหม่ต่างจากลอตเดิม ควบคุมมาตรฐานยาก</option>
                      <option value="สีขึ้นฝ้าขาว">สีขึ้นฝ้าขาว — สีฝ้าขาวหลังพ่น สีแห้งช้า หรือแห้งไม่สม่ำเสมอ</option>
                      <option value="งานพ่นเสียซ้ำ">งานพ่นเสียซ้ำ — พบจุดตำหนิ เม็ดฝุ่น สีเยิ้ม ปรับสูตรผสมไม่ได้สัดส่วน</option>
                      <option value="ชิ้นงานโดนตีกลับ">ชิ้นงานโดนตีกลับ — ปัญหาจากการทดสอบความคงทน เคมี หรือแรงกระแทก</option>
                      <option value="ปรับสูตรสี/ทินเนอร์เฉพาะทาง">ปรับสูตรสี/ทินเนอร์เฉพาะทาง — ต้องการให้ช่วยพัฒนาสูตรตามสเปก</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-slate-400 mb-1.5">
                      อธิบายรายละเอียดปัญหาหน้างานเพิ่มเติม
                    </label>
                    <textarea
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      rows={3}
                      placeholder="เช่น ปัญหาลอกล่อนหลังทดสอบ Cross-cut Test บนชิ้นงาน PP, มีปัญหาฝ้าขาวเมื่อพ่นสีในวันที่ความชื้นสูง หรือลักษณะเครื่องจักรที่ใช้พ่น"
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 py-2 px-3 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 resize-none"
                    />
                  </div>

                  <div className="flex items-center gap-2 rounded-lg bg-blue-950/40 border border-blue-900/50 p-4 text-xs text-blue-300">
                    <AlertTriangle className="h-5 w-5 shrink-0 text-cyan-400" />
                    <p>
                      ข้อมูลที่ท่านกรอกจะได้รับความเป็นส่วนตัวสูงสุดและนำส่งตรงไปยังทีมวิศวกรฝ่ายผลิตและเทคนิคของอินโนแวค เพื่อเตรียมเอกสารประเมินแนวทางแก้ไขเบื้องต้น
                    </p>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-lg px-4 py-2 text-sm font-medium text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                      id="cancel-modal-btn"
                    >
                      ยกเลิก
                    </button>
                    <button
                      type="submit"
                      className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2 text-sm font-medium text-white transition-all hover:from-blue-500 hover:to-indigo-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      id="submit-modal-btn"
                    >
                      <Send className="h-4 w-4" />
                      ส่งข้อมูลให้ทีมเทคนิค
                    </button>
                  </div>
                </form>
              ) : (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mb-4">
                    <Check className="h-7 w-7" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">บันทึกข้อมูลและส่งเรื่องเรียบร้อยแล้ว</h4>
                  <p className="text-slate-300 text-sm max-w-md mx-auto mb-6">
                    ทีมงานฝ่ายสนับสนุนด้านเทคนิคของ <strong>บริษัท อินโนแวค กรุ๊ป จำกัด</strong> ได้รับข้อมูลของท่านแล้ว เราจะวิเคราะห์ปัญหาหน้างานเบื้องต้นเพื่อประสานงานติดต่อกลับโดยเร็วที่สุด
                  </p>

                  <div className="mx-auto max-w-md rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-left space-y-3">
                    <div className="flex justify-between border-b border-slate-900 pb-2">
                      <span className="text-xs text-slate-500">หมายเลขตั๋วเทคนิค:</span>
                      <span className="text-xs font-mono font-bold text-cyan-400">{ticketId}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                      <div>
                        <span className="text-slate-500 block">ผู้ติดต่อ:</span>
                        <span className="font-semibold text-white">{formData.name}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">โรงงาน / บริษัท:</span>
                        <span className="font-semibold text-white">{formData.company}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">เบอร์โทรศัพท์:</span>
                        <span className="font-semibold text-white">{formData.phone}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">ประเภทปัญหา:</span>
                        <span className="font-semibold text-cyan-300">{formData.problemType}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-slate-500 block">วัสดุชิ้นงาน:</span>
                        <span className="font-semibold text-emerald-300">{formData.substrate}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleReset}
                    className="mt-8 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 px-6 py-2 text-sm font-medium text-white transition-colors"
                    id="finish-modal-btn"
                  >
                    ปิดหน้าต่างนี้
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
