import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Calendar, Clock, Info, MessageCircle, X } from 'lucide-react';
import { Language, PRACTICE, SERVICES } from '../data/practice';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  initialServiceId?: string;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function generateSlots(open: string, close: string): string[] {
  const [oh, om] = open.split(':').map(Number);
  const [ch, cm] = close.split(':').map(Number);
  const startMin = oh * 60 + om;
  const endMin = ch * 60 + cm;
  const slots: string[] = [];

  for (let mins = startMin; mins + 30 <= endMin; mins += 30) {
    const h = String(Math.floor(mins / 60)).padStart(2, '0');
    const m = String(mins % 60).padStart(2, '0');
    slots.push(`${h}:${m}`);
  }
  return slots;
}

export function AppointmentModal({
  isOpen,
  onClose,
  lang,
  initialServiceId,
}: AppointmentModalProps) {
  const isArabic = lang === 'ar';
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceId, setServiceId] = useState(initialServiceId || SERVICES[0].id);
  const [selectedDate, setSelectedDate] = useState(getTodayIso);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (initialServiceId) {
      setServiceId(initialServiceId);
    }
  }, [initialServiceId]);

  const dayOfWeek = useMemo(() => {
    const [y, m, d] = selectedDate.split('-').map(Number);
    if (!y || !m || !d) return 1;
    return new Date(y, m - 1, d).getDay();
  }, [selectedDate]);

  const schedule = PRACTICE.workingHours[dayOfWeek] ?? { open: null, close: null };
  const isClosed = !schedule.open || !schedule.close;

  const availableSlots = useMemo(() => {
    if (!schedule.open || !schedule.close) return [];
    return generateSlots(schedule.open, schedule.close);
  }, [schedule.open, schedule.close]);

  useEffect(() => {
    if (availableSlots.length > 0 && !availableSlots.includes(selectedSlot)) {
      setSelectedSlot(availableSlots[0]);
    } else if (availableSlots.length === 0) {
      setSelectedSlot('');
    }
  }, [availableSlots, selectedSlot]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isClosed || !selectedSlot) return;

    const chosenService = SERVICES.find((s) => s.id === serviceId);
    const serviceLabel = chosenService ? chosenService.title[lang] : serviceId;

    const message = isArabic
      ? `مرحباً، أود طلب موعد في عيادة الدكتورة حنان درغال:\n• الاسم الكامل: ${fullName}\n• الهاتف: ${phone}\n• نوع الاستشارة: ${serviceLabel}\n• التاريخ المطلوب: ${selectedDate}\n• التوقيت: ${selectedSlot}${notes ? `\n• ملاحظات: ${notes}` : ''}`
      : `Bonjour, je souhaite demander un rendez-vous au Cabinet Dr. Hanane Darghal :\n• Nom complet : ${fullName}\n• Téléphone : ${phone}\n• Motif : ${serviceLabel}\n• Date souhaitée : ${selectedDate}\n• Créneau : ${selectedSlot}${notes ? `\n• Précisions : ${notes}` : ''}`;

    const waUrl = `https://wa.me/${PRACTICE.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/60 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-[28px] bg-white border border-border shadow-elevated p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label={isArabic ? 'إغلاق' : 'Fermer'}
          className="absolute top-5 end-5 w-10 h-10 rounded-full bg-secondary hover:bg-primary-soft text-foreground flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-2 mb-6 pe-10">
          <span className="inline-block px-3 py-1 rounded-full bg-primary-soft text-primary text-xs font-bold">
            {PRACTICE.doctorName[lang]}
          </span>
          <h2
            id="appointment-modal-title"
            className="font-display font-bold text-2xl text-foreground"
          >
            {isArabic ? 'طلب موعد عبر واتساب' : 'Demande de Rendez-vous'}
          </h2>
          <p className="text-sm text-muted-foreground">
            {isArabic
              ? 'اختر التاريخ والتوقيت المناسبين ثم أرسل طلبك مباشرة إلى السكرتارية.'
              : 'Sélectionnez le soin, la date et un créneau de 30 minutes selon les horaires du cabinet.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-foreground mb-1.5">
                {isArabic ? 'الاسم الكامل' : 'Nom complet'}
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={isArabic ? 'الاسم الكامل' : 'Votre nom complet'}
                className="w-full rounded-xl border border-input bg-secondary/40 px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-foreground mb-1.5">
                {isArabic ? 'رقم الهاتف' : 'Téléphone'}
              </label>
              <input
                type="tel"
                required
                dir="ltr"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="06 XX XX XX XX"
                className="w-full rounded-xl border border-input bg-secondary/40 px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-foreground mb-1.5">
              {isArabic ? 'نوع الاستشارة أو العلاج' : 'Motif de consultation'}
            </label>
            <select
              value={serviceId}
              onChange={(e) => setServiceId(e.target.value)}
              className="w-full rounded-xl border border-input bg-secondary/40 px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {SERVICES.map((svc) => (
                <option key={svc.id} value={svc.id}>
                  {svc.title[lang]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold text-foreground mb-1.5">
              <Calendar className="w-3.5 h-3.5 text-primary" />
              <span>{isArabic ? 'تاريخ الموعد' : 'Date souhaitée'}</span>
            </label>
            <input
              type="date"
              required
              min={getTodayIso()}
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full rounded-xl border border-input bg-secondary/40 px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Dynamic 30-minute Slot Picker */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold text-foreground mb-2">
              <Clock className="w-3.5 h-3.5 text-primary" />
              <span>
                {isArabic
                  ? 'المواعيد المتاحة (30 دقيقة)'
                  : 'Créneaux disponibles (30 min)'}
              </span>
            </label>

            {isClosed ? (
              <div className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs sm:text-sm font-medium text-destructive">
                {isArabic
                  ? 'العيادة مغلقة يوم الأحد. يرجى اختيار يوم آخر من الإثنين إلى السبت.'
                  : 'Le cabinet est fermé le dimanche. Veuillez choisir une date du lundi au samedi.'}
              </div>
            ) : (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 max-h-40 overflow-y-auto p-1">
                {availableSlots.map((slot) => {
                  const active = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      dir="ltr"
                      className={`py-2 rounded-xl text-xs font-semibold border transition-colors ${
                        active
                          ? 'bg-gradient-primary text-white border-transparent shadow-soft'
                          : 'bg-white border-border text-foreground hover:bg-primary-soft hover:text-primary'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-foreground mb-1.5">
              {isArabic ? 'ملاحظات إضافية (اختياري)' : 'Précisions complémentaires (optionnel)'}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                isArabic
                  ? 'اذكر باختصار سبب الزيارة إن رغبت...'
                  : 'Précisez brièvement votre besoin si vous le souhaitez...'
              }
              className="w-full rounded-xl border border-input bg-secondary/40 px-3.5 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Secretariat Confirmation Notice */}
          <div className="rounded-2xl bg-warm-soft border border-warm/30 p-3.5 flex items-start gap-2.5 text-xs leading-relaxed text-foreground">
            <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <p>
              {isArabic
                ? 'معلومة هامة: إرسال رسالة واتساب ينقل طلبكم إلى العيادة. يبقى موعدكم قيد الانتظار إلى حين التأكيد النهائي من طرف السكرتارية.'
                : 'Information importante : L’envoi du message WhatsApp transmet votre demande au cabinet. Votre rendez-vous reste en attente de confirmation définitive par notre secrétariat.'}
            </p>
          </div>

          <button
            type="submit"
            disabled={isClosed || !selectedSlot}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-primary text-white text-sm sm:text-base font-semibold shadow-glow hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
          >
            <MessageCircle className="w-5 h-5" />
            <span>
              {isArabic
                ? 'إرسال طلب الموعد عبر واتساب'
                : 'Envoyer la demande via WhatsApp'}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
