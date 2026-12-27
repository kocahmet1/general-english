import { useState } from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';

interface RestartTestBannerProps {
  answeredCount: number;
  label?: string;
  description?: string;
  confirmMessage?: string;
  disabled?: boolean;
  onRestart: () => void | Promise<void>;
}

export function RestartTestBanner({
  answeredCount,
  label = 'Testi Sıfırdan Yeniden Başlat',
  description,
  confirmMessage,
  disabled = false,
  onRestart,
}: RestartTestBannerProps) {
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);

  const handleConfirm = async () => {
    setBusy(true);
    try {
      await onRestart();
      setConfirming(false);
    } finally {
      setBusy(false);
    }
  };

  const subtitle =
    description ??
    (answeredCount > 0
      ? `Kayıtlı ${answeredCount} cevabı temizle ve 1. sorudan baştan başla`
      : 'Tüm ilerlemeyi temizleyip baştan başla');

  const prompt =
    confirmMessage ??
    (answeredCount > 0
      ? `Şimdiye kadar verdiğin ${answeredCount} cevap silinecek ve test 1. sorudan sıfırdan başlayacak. Emin misin?`
      : 'Mevcut ilerleme temizlenecek ve test 1. sorudan sıfırdan başlayacak. Emin misin?');

  return (
    <div className="em-restart-card">
      {confirming ? (
        <div
          className="em-restart-confirm"
          role="alertdialog"
          aria-label={label}
        >
          <div className="em-restart-confirm-copy">
            <AlertCircle size={20} />
            <div>
              <strong>Testi sıfırdan başlatmak istediğine emin misin?</strong>
              <p>{prompt}</p>
            </div>
          </div>
          <div className="em-restart-confirm-actions">
            <button
              type="button"
              className="em-restart-confirm-danger"
              disabled={busy || disabled}
              onClick={() => void handleConfirm()}
            >
              <RotateCcw size={16} />
              <span>{busy ? 'Sıfırlanıyor…' : 'Evet, Sıfırdan Başlat'}</span>
            </button>
            <button
              type="button"
              className="em-restart-confirm-cancel"
              disabled={busy}
              onClick={() => setConfirming(false)}
            >
              Vazgeç
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className="em-restart-big-btn"
          disabled={disabled}
          onClick={() => setConfirming(true)}
        >
          <RotateCcw size={19} />
          <span className="em-restart-big-text">
            <strong>{label}</strong>
            <small>{subtitle}</small>
          </span>
        </button>
      )}
    </div>
  );
}
