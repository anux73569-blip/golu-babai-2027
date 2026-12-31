import { useEffect, useState } from 'react';
import { Download, Check } from 'lucide-react';
import {
  CertificateOptions,
  downloadCertificatePng,
  generateCertificateDataUrl,
} from '../utils/certificateGenerator';
import { formatExactDateTime } from '../data/gifts';

interface CertificateCardProps extends CertificateOptions {
  title: string;
  subtitle: string;
  buttonLabel?: string;
}

export function CertificateCard({
  title,
  subtitle,
  buttonLabel = 'Download Certificate (PNG)',
  ...certOpts
}: CertificateCardProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const { dateLabel, timeLabel } = formatExactDateTime(certOpts.openedAtIso);

  useEffect(() => {
    let active = true;
    generateCertificateDataUrl(certOpts)
      .then((url) => {
        if (active) setPreviewUrl(url);
      })
      .catch(() => {
        if (active) setPreviewUrl(null);
      });
    return () => {
      active = false;
    };
  }, [
    certOpts.order,
    certOpts.openedAtIso,
    certOpts.kissCount,
    certOpts.grantedPromiseCount,
    certOpts.totalPromiseCount,
    certOpts.goluNote,
    certOpts.wishGranted,
  ]);

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadCertificatePng(certOpts);
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 3200);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section
      id={`certificate-section-${certOpts.order}`}
      className="animate-fade-in mt-8 scroll-mt-28 rounded-[14px] border-[5px] border-[#fff9f0] bg-[#fbf4e9] p-4 text-[#4a0e16] shadow-[0_24px_55px_rgba(35,0,5,0.46)] sm:mt-12 sm:border-[8px] sm:p-9"
    >
      <div className="flex flex-col items-center text-center">
        <span className="text-xs font-bold text-[#b91c1c] sm:text-sm">
          Your Official Certificate Is Ready
        </span>
        <h2 className="mt-1 font-display text-[1.5rem] font-bold text-[#6d0c13] sm:mt-1.5 sm:text-[2.25rem]">
          {title}
        </h2>
        <p className="mt-1.5 max-w-xl text-sm font-medium leading-relaxed text-[#7c353a] sm:mt-2 sm:text-lg">
          {subtitle}
        </p>

        {/* Automatic FULL Live Certificate Preview */}
        <div className="mt-4 w-full max-w-[400px] overflow-hidden rounded-[12px] border border-[#e5cfc5] bg-white shadow-[0_20px_50px_rgba(90,10,16,0.28)] sm:mt-7 sm:max-w-[430px]">
          {previewUrl ? (
            <img
              src={previewUrl}
              alt={`${title} preview`}
              className="block h-auto w-full"
            />
          ) : (
            <div className="flex aspect-[4/5] w-full flex-col items-center justify-center p-6 text-[#9f1218]">
              <p className="font-display text-xl font-bold">
                Preparing certificate…
              </p>
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-base font-bold text-[#8f1116]">
          <span className="font-mono">Golu X Babai</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{dateLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{timeLabel}</span>
        </div>
        <p className="mt-1 text-sm font-semibold italic text-[#9f1239]" style={{ fontFamily: 'var(--font-serif)' }}>
          For Life - Until we live · LOBU
        </p>

        <button
          type="button"
          onClick={handleDownload}
          disabled={downloading || !previewUrl}
          className="mt-6 inline-flex h-15 w-full max-w-md items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#b91c1c] to-[#88131a] px-7 font-display text-xl font-bold text-white shadow-[0_14px_28px_rgba(136,19,26,0.34)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-65 cursor-pointer"
        >
          {downloaded ? (
            <>
              <Check className="h-6 w-6" strokeWidth={3} aria-hidden="true" />
              <span>Certificate Saved!</span>
            </>
          ) : (
            <>
              <Download className="h-6 w-6" aria-hidden="true" />
              <span>{downloading ? 'Downloading…' : buttonLabel}</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
