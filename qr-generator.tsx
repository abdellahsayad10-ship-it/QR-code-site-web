'use client';

import { Copy, Download, Link2, LoaderCircle, QrCode, RefreshCcw, Sparkles } from 'lucide-react';
import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { normalizeUrl } from '@/lib/utils';

const futureModules = [
  'إضافة شعار داخل الرمز',
  'حفظ السجل',
  'مشاركة مباشرة',
  'QR ديناميكي',
  'تحليلات المسح',
];

type CorrectionLevel = 'L' | 'M' | 'Q' | 'H';

interface QrGeneratorProps {
  initialUrl?: string;
}

export function QrGenerator({ initialUrl = '' }: QrGeneratorProps) {
  const [urlInput, setUrlInput] = useState(initialUrl);
  const [normalizedUrl, setNormalizedUrl] = useState('');
  const [generated, setGenerated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [foregroundColor, setForegroundColor] = useState('#111827');
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [size, setSize] = useState(240);
  const [level, setLevel] = useState<CorrectionLevel>('M');

  const svgWrapperRef = useRef<HTMLDivElement>(null);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setUrlInput(initialUrl);
  }, [initialUrl]);

  const previewUrl = useMemo(() => (generated ? normalizedUrl : ''), [generated, normalizedUrl]);

  const handleGenerate = async () => {
    const parsed = normalizeUrl(urlInput);

    if (!parsed.ok) {
      setError(parsed.error);
      setGenerated(false);
      toast.error(parsed.error || 'الرابط المدخل غير صالح');
      return;
    }

    setError('');
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 550));

    setNormalizedUrl(parsed.value);
    setGenerated(true);
    setIsLoading(false);
    toast.success('تم إنشاء الرمز بنجاح');
  };

  const handleCopy = async () => {
    if (!previewUrl) return;
    await navigator.clipboard.writeText(previewUrl);
    toast.success('تم نسخ الرابط بنجاح');
  };

  const downloadFile = (url: string, fileName: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
  };

  const handleDownloadPng = () => {
    const canvas = canvasWrapperRef.current?.querySelector('canvas');
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    downloadFile(dataUrl, 'qr-code.png');
    toast.success('تم تنزيل ملف PNG بنجاح');
  };

  const handleDownloadSvg = () => {
    const svg = svgWrapperRef.current?.querySelector('svg');
    if (!svg) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    downloadFile(url, 'qr-code.svg');
    URL.revokeObjectURL(url);
    toast.success('تم تنزيل ملف SVG بنجاح');
  };

  const handleReset = () => {
    setUrlInput('');
    setNormalizedUrl('');
    setGenerated(false);
    setError('');
    setForegroundColor('#111827');
    setBackgroundColor('#ffffff');
    setSize(240);
    setLevel('M');
    toast.success('تمت إعادة تعيين الأداة');
  };

  return (
    <section id="generator" className="section-shell">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex rounded-full border border-primary-100 bg-primary-50 px-4 py-1 text-sm font-semibold text-primary-700">
          الأداة الأساسية
        </span>
        <h2 className="section-title mt-4">أنشئ QR Code جاهز للاستخدام خلال لحظات</h2>
        <p className="section-copy mx-auto">
          أدخل رابطًا صالحًا، خصّص شكل الرمز كما تريد، ثم نزّله بصيغة مناسبة للمشاركة أو الطباعة.
        </p>
      </div>

      <div className="mt-12 grid gap-6 xl:grid-cols-[1.05fr_.95fr]">
        <div className="glass-card premium-ring p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-700">
              <Link2 className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-slate-950">إعدادات الرابط والرمز</h3>
              <p className="text-sm text-slate-500">تحقق من الرابط ثم خصّص الألوان والحجم قبل التنزيل.</p>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <label htmlFor="generator-url" className="mb-2 block text-sm font-semibold text-slate-700">
                رابط الصفحة أو الموقع
              </label>
              <input
                id="generator-url"
                type="url"
                inputMode="url"
                value={urlInput}
                onChange={(event) => {
                  setUrlInput(event.target.value);
                  if (error) setError('');
                }}
                placeholder="أدخل رابط الموقع هنا"
                className={`h-14 w-full rounded-2xl border bg-white px-4 text-base outline-none transition placeholder:text-slate-400 focus:ring-4 ${
                  error
                    ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-100'
                    : 'border-slate-200 focus:border-primary-500 focus:ring-primary-100'
                }`}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'url-error' : undefined}
              />
              {error ? (
                <p id="url-error" className="mt-2 text-sm font-medium text-rose-600">
                  {error}
                </p>
              ) : (
                <p className="mt-2 text-sm text-slate-500">يمكنك إدخال رابط يبدأ بـ http:// أو https:// أو اسم نطاق فقط.</p>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="foregroundColor" className="mb-2 block text-sm font-semibold text-slate-700">
                  لون الرمز
                </label>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3">
                  <input
                    id="foregroundColor"
                    type="color"
                    value={foregroundColor}
                    onChange={(event) => setForegroundColor(event.target.value)}
                    className="h-11 w-16 cursor-pointer rounded-xl border-0 bg-transparent"
                  />
                  <span className="text-sm font-medium text-slate-600">{foregroundColor.toUpperCase()}</span>
                </div>
              </div>
              <div>
                <label htmlFor="backgroundColor" className="mb-2 block text-sm font-semibold text-slate-700">
                  لون الخلفية
                </label>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3">
                  <input
                    id="backgroundColor"
                    type="color"
                    value={backgroundColor}
                    onChange={(event) => setBackgroundColor(event.target.value)}
                    className="h-11 w-16 cursor-pointer rounded-xl border-0 bg-transparent"
                  />
                  <span className="text-sm font-medium text-slate-600">{backgroundColor.toUpperCase()}</span>
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="qr-size" className="mb-2 block text-sm font-semibold text-slate-700">
                  حجم الرمز
                </label>
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <input
                    id="qr-size"
                    type="range"
                    min={160}
                    max={320}
                    step={20}
                    value={size}
                    onChange={(event) => setSize(Number(event.target.value))}
                    className="h-2 w-full cursor-pointer accent-primary-600"
                  />
                  <div className="mt-2 text-sm text-slate-600">{size} × {size} بكسل</div>
                </div>
              </div>
              <div>
                <label htmlFor="correction-level" className="mb-2 block text-sm font-semibold text-slate-700">
                  مستوى تصحيح الخطأ
                </label>
                <select
                  id="correction-level"
                  value={level}
                  onChange={(event) => setLevel(event.target.value as CorrectionLevel)}
                  className="h-14 w-full rounded-2xl border border-slate-200 bg-white px-4 text-base outline-none transition focus:border-primary-500 focus:ring-4 focus:ring-primary-100"
                >
                  <option value="L">منخفض (L)</option>
                  <option value="M">متوسط (M)</option>
                  <option value="Q">مرتفع (Q)</option>
                  <option value="H">عالي جدًا (H)</option>
                </select>
              </div>
            </div>

            <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Sparkles className="h-4 w-4 text-primary-600" />
                وحدات قادمة قريبًا
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {futureModules.map((module) => (
                  <span
                    key={module}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-500"
                  >
                    {module}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              disabled={isLoading}
              className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary-600 to-accent-500 px-6 text-base font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-card disabled:cursor-not-allowed disabled:opacity-80"
            >
              {isLoading ? (
                <>
                  <LoaderCircle className="h-5 w-5 animate-spin" />
                  جارِ إنشاء الرمز...
                </>
              ) : (
                <>
                  <QrCode className="h-5 w-5" />
                  إنشاء الآن
                </>
              )}
            </button>
          </div>
        </div>

        <div className="glass-card premium-ring p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-950">المعاينة والتنزيل</h3>
              <p className="mt-1 text-sm text-slate-500">شاهد النتيجة مباشرة ثم نزّلها أو انسخ الرابط.</p>
            </div>
            {generated ? (
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600">جاهز</span>
            ) : null}
          </div>

          <div className="mt-6">
            <div className="flex min-h-[420px] flex-col items-center justify-center rounded-[2rem] border border-dashed border-slate-200 bg-gradient-to-b from-white to-slate-50 p-6 text-center">
              {isLoading ? (
                <div className="animate-fade-up">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-primary-50 text-primary-700">
                    <LoaderCircle className="h-9 w-9 animate-spin" />
                  </div>
                  <h4 className="mt-5 text-xl font-bold text-slate-950">جارِ تجهيز QR Code الخاص بك</h4>
                  <p className="mt-2 max-w-sm text-sm leading-7 text-slate-500">
                    نعمل على إنشاء الرمز بالإعدادات التي اخترتها مع معاينة جاهزة للتنزيل خلال لحظات.
                  </p>
                </div>
              ) : generated ? (
                <div className="w-full animate-fade-up">
                  <div className="mx-auto flex w-full max-w-sm flex-col items-center rounded-[2rem] border border-white/80 bg-white p-6 shadow-soft">
                    <div ref={svgWrapperRef} className="rounded-[1.75rem] p-4 shadow-sm" style={{ backgroundColor }}>
                      <QRCodeSVG
                        value={previewUrl}
                        size={size}
                        fgColor={foregroundColor}
                        bgColor={backgroundColor}
                        level={level}
                        includeMargin
                      />
                    </div>
                    <div ref={canvasWrapperRef} className="sr-only" aria-hidden="true">
                      <QRCodeCanvas
                        value={previewUrl}
                        size={size}
                        fgColor={foregroundColor}
                        bgColor={backgroundColor}
                        level={level}
                        includeMargin
                      />
                    </div>
                    <div className="mt-5 w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-right">
                      <div className="text-xs font-semibold text-slate-500">الرابط النهائي</div>
                      <div className="mt-2 break-all text-sm font-medium text-slate-700">{previewUrl}</div>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={handleDownloadPng}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 text-sm font-bold text-white transition hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                    >
                      <Download className="h-4 w-4" />
                      تحميل QR
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadSvg}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-900 transition hover:border-primary-200 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                    >
                      <Download className="h-4 w-4" />
                      تحميل SVG
                    </button>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-900 transition hover:border-primary-200 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                    >
                      <Copy className="h-4 w-4" />
                      نسخ الرابط
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-700 transition hover:border-slate-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                    >
                      <RefreshCcw className="h-4 w-4" />
                      إنشاء جديد
                    </button>
                  </div>
                </div>
              ) : (
                <div className="animate-fade-up">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-primary-50 text-primary-700 shadow-sm">
                    <QrCode className="h-9 w-9" />
                  </div>
                  <h4 className="mt-5 text-xl font-bold text-slate-950">ابدأ بإدخال رابط لإنشاء QR Code</h4>
                  <p className="mt-2 max-w-sm text-sm leading-7 text-slate-500">
                    أدخل رابط موقعك أو صفحتك وسيتم إنشاء رمز QR جاهز للمشاركة أو الطباعة.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
