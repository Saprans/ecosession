import { useState, useRef, type ChangeEvent } from 'react';
import {
  X,
  UserCheck,
  Plus,
  Copy,
  Check,
  Download,
  Upload,
  Link2,
  Trash2,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import type { ProfilesStore, StudyLang } from '../types/ecology';
import {
  buildSyncShareUrl,
  decodeSyncCodeOrJson,
  encodeProfileSyncCode,
  getActiveProfile,
} from '../utils/storage';

interface ProfileSyncModalProps {
  open: boolean;
  onClose: () => void;
  lang: StudyLang;
  store: ProfilesStore;
  totalLectures: number;
  totalQuestions: number;
  onSwitchProfile: (profileId: string) => void;
  onCreateProfile: (name: string) => void;
  onRenameProfile: (profileId: string, name: string) => void;
  onDeleteProfile: (profileId: string) => void;
  onImportDecoded: (decoded: NonNullable<ReturnType<typeof decodeSyncCodeOrJson>>) => void;
  onResetActiveProfile: () => void;
}

export function ProfileSyncModal({
  open,
  onClose,
  lang,
  store,
  totalLectures,
  totalQuestions,
  onSwitchProfile,
  onCreateProfile,
  onRenameProfile,
  onDeleteProfile,
  onImportDecoded,
  onResetActiveProfile,
}: ProfileSyncModalProps) {
  const activeProfile = getActiveProfile(store);
  const [newName, setNewName] = useState('');
  const [editingName, setEditingName] = useState(activeProfile.name);
  const [syncInput, setSyncInput] = useState('');
  const [copiedType, setCopiedType] = useState<'link' | 'code' | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  if (!open) return null;

  const showToast = (ok: boolean, msg: string) => {
    setFeedback({ ok, msg });
    window.setTimeout(() => setFeedback(null), 3200);
  };

  const handleCopy = async (kind: 'link' | 'code') => {
    const text =
      kind === 'link'
        ? buildSyncShareUrl(activeProfile)
        : encodeProfileSyncCode(activeProfile);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(kind);
      window.setTimeout(() => setCopiedType(null), 2000);
      showToast(
        true,
        kind === 'link'
          ? lang === 'ru'
            ? 'Ссылка переноса скопирована!'
            : 'Ауыстыру сілтемесі көшірілді!'
          : lang === 'ru'
          ? 'Код прогресса скопирован!'
          : 'Прогресс коды көшірілді!'
      );
    } catch {
      showToast(
        false,
        lang === 'ru' ? 'Не удалось скопировать в буфер' : 'Буферге көшіру мүмкін болмады'
      );
    }
  };

  const handleApplySyncInput = () => {
    const decoded = decodeSyncCodeOrJson(syncInput);
    if (!decoded) {
      showToast(
        false,
        lang === 'ru' ? 'Неверный код или ссылка переноса' : 'Қате код немесе сілтеме'
      );
      return;
    }
    onImportDecoded(decoded);
    setSyncInput('');
    showToast(
      true,
      lang === 'ru' ? 'Прогресс успешно загружен и сохранён!' : 'Прогресс сәтті жүктеліп, сақталды!'
    );
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(activeProfile.progress, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ecosession-${activeProfile.name.replace(/\s+/g, '-').toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const decoded = decodeSyncCodeOrJson(String(reader.result));
      if (decoded) {
        onImportDecoded(decoded);
        showToast(
          true,
          lang === 'ru' ? 'Файл прогресса загружен!' : 'Прогресс файлы жүктелді!'
        );
      } else {
        showToast(false, lang === 'ru' ? 'Неверный формат JSON' : 'JSON форматы қате');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'ru' ? 'Профиль и сохранность прогресса' : 'Профиль және прогресті сақтау'}
      className="fixed inset-0 z-50 bg-[#0F241D]/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl bg-white border border-[#DCE5E0] shadow-xl max-h-[90dvh] overflow-y-auto p-5 sm:p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#DCE5E0] pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0B7A53]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {lang === 'ru'
                ? 'Двойное автосохранение (LocalStorage + IndexedDB)'
                : 'Қос автосақтау (LocalStorage + IndexedDB)'}
            </div>
            <h2 className="text-lg font-bold text-[#0F241D]">
              {lang === 'ru' ? 'Профили и перенос прогресса' : 'Профильдер және прогресті сақтау'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ru' ? 'Закрыть' : 'Жабу'}
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] text-[#0F241D] hover:bg-[#EDF2F0] cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {feedback && (
          <div
            className={`rounded-lg border px-3.5 py-2.5 text-xs font-semibold ${
              feedback.ok
                ? 'border-[#0B7A53]/30 bg-[#ECFDF5] text-[#065F46]'
                : 'border-[#DC2626]/30 bg-[#FEF2F2] text-[#991B1B]'
            }`}
          >
            {feedback.msg}
          </div>
        )}

        {/* Active Profile Rename */}
        <div className="space-y-2">
          <label htmlFor="profile-rename-input" className="text-xs font-bold text-[#4A5F57]">
            {lang === 'ru' ? 'Текущий студент' : 'Қазіргі студент'}
          </label>
          <div className="flex gap-2">
            <input
              id="profile-rename-input"
              type="text"
              value={editingName}
              maxLength={32}
              onChange={(e) => setEditingName(e.target.value)}
              className="flex-1 min-w-0 rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] px-3 py-2 text-sm font-medium text-[#0F241D] focus:border-[#0B7A53] focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {
                if (editingName.trim()) {
                  onRenameProfile(activeProfile.id, editingName);
                  showToast(true, lang === 'ru' ? 'Имя обновлено' : 'Аты жаңартылды');
                }
              }}
              className="rounded-lg border border-[#DCE5E0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F241D] hover:bg-[#EDF2F0] cursor-pointer shrink-0"
            >
              {lang === 'ru' ? 'Сохранить' : 'Сақтау'}
            </button>
          </div>
        </div>

        {/* Profile Switcher + New Profile */}
        <div className="space-y-2.5">
          <div className="text-xs font-bold text-[#4A5F57]">
            {lang === 'ru'
              ? `Профили на этом устройстве (${store.profiles.length})`
              : `Осы құрылғыдағы профильдер (${store.profiles.length})`}
          </div>
          <div className="space-y-1.5 max-h-40 overflow-y-auto pr-0.5">
            {store.profiles.map((prof) => {
              const isCurrent = prof.id === activeProfile.id;
              return (
                <div
                  key={prof.id}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 ${
                    isCurrent
                      ? 'border-[#0B7A53] bg-[#ECFDF5]/60'
                      : 'border-[#DCE5E0] bg-[#F7F9F8]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSwitchProfile(prof.id);
                      setEditingName(prof.name);
                      setConfirmReset(false);
                    }}
                    className="flex-1 min-w-0 text-left flex items-center gap-2.5 cursor-pointer"
                  >
                    <UserCheck
                      className={`h-4 w-4 shrink-0 ${
                        isCurrent ? 'text-[#0B7A53]' : 'text-[#94A3B8]'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#0F241D] truncate">{prof.name}</div>
                      <div className="text-[11px] font-mono text-[#4A5F57] tabular-nums">
                        {lang === 'ru' ? 'Лекц:' : 'Дәріс:'}{' '}
                        {prof.progress.completedLectures.length}/{totalLectures} ·{' '}
                        {lang === 'ru' ? 'Тест:' : 'Тест:'}{' '}
                        {prof.progress.answeredCorrectIds.length}/{totalQuestions}
                      </div>
                    </div>
                  </button>
                  {store.profiles.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDeleteProfile(prof.id)}
                      aria-label={lang === 'ru' ? `Удалить ${prof.name}` : `${prof.name} өшіру`}
                      className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-[#64748B] hover:text-[#C81E1E] hover:bg-white cursor-pointer shrink-0"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newName.trim()) return;
              onCreateProfile(newName);
              setEditingName(newName.trim().slice(0, 32));
              setNewName('');
              showToast(true, lang === 'ru' ? 'Новый профиль создан!' : 'Жаңа профиль ашылды!');
            }}
            className="flex gap-2 pt-1"
          >
            <input
              type="text"
              value={newName}
              maxLength={32}
              onChange={(e) => setNewName(e.target.value)}
              placeholder={lang === 'ru' ? 'Имя нового студента...' : 'Жаңа студенттің аты...'}
              className="flex-1 min-w-0 rounded-lg border border-[#DCE5E0] bg-white px-3 py-2 text-xs text-[#0F241D] focus:border-[#0B7A53] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-lg bg-[#0B7A53] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#096444] cursor-pointer shrink-0"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              {lang === 'ru' ? 'Добавить' : 'Қосу'}
            </button>
          </form>
        </div>

        {/* Cross-Device Portable Sync Link / Code */}
        <div className="rounded-xl border border-[#DCE5E0] bg-[#F7F9F8] p-4 space-y-3">
          <div>
            <h3 className="text-xs font-bold text-[#0F241D]">
              {lang === 'ru'
                ? 'Перенос между телефоном и компьютером (без регистрации)'
                : 'Телефон мен компьютер арасында ауыстыру'}
            </h3>
            <p className="text-[11px] text-[#4A5F57] mt-0.5 leading-relaxed">
              {lang === 'ru'
                ? 'Скопируй ссылку в Избранное в Telegram или открой её на другом устройстве — весь твой прогресс восстановится.'
                : 'Сілтемені Telegram-ға сақтап, басқа құрылғыдан ашсаң — барлық прогресің сол күйі қалпына келеді.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => void handleCopy('link')}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0B7A53] px-3 py-2.5 text-xs font-semibold text-white hover:bg-[#096444] cursor-pointer"
            >
              {copiedType === 'link' ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {lang === 'ru' ? 'Скопировать ссылку' : 'Сілтемені көшіру'}
            </button>
            <button
              type="button"
              onClick={() => void handleCopy('code')}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#DCE5E0] bg-white px-3 py-2.5 text-xs font-semibold text-[#0F241D] hover:bg-[#EDF2F0] cursor-pointer"
            >
              {copiedType === 'code' ? (
                <Check className="h-3.5 w-3.5 text-[#0B7A53]" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-[#0B7A53]" aria-hidden="true" />
              )}
              {lang === 'ru' ? 'Скопировать код' : 'Кодты көшіру'}
            </button>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={syncInput}
              onChange={(e) => setSyncInput(e.target.value)}
              placeholder={
                lang === 'ru' ? 'Вставь код ECO1:... или ссылку' : 'ECO1:... кодын не сілтемені қой'
              }
              className="flex-1 min-w-0 rounded-lg border border-[#DCE5E0] bg-white px-3 py-2 text-xs font-mono text-[#0F241D] focus:border-[#0B7A53] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleApplySyncInput}
              className="rounded-lg border border-[#0B7A53] bg-white px-3 py-2 text-xs font-semibold text-[#0B7A53] hover:bg-[#ECFDF5] cursor-pointer shrink-0"
            >
              {lang === 'ru' ? 'Загрузить' : 'Жүктеу'}
            </button>
          </div>
        </div>

        {/* File Backup + Reset */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE5E0] pt-4 text-xs">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] px-3 py-2 font-medium text-[#0F241D] hover:bg-[#EDF2F0] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-[#0B7A53]" aria-hidden="true" />
              JSON
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE5E0] bg-[#F7F9F8] px-3 py-2 font-medium text-[#0F241D] hover:bg-[#EDF2F0] cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5 text-[#0369A1]" aria-hidden="true" />
              {lang === 'ru' ? 'Импорт JSON' : 'JSON жүктеу'}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1 text-[#64748B] hover:text-[#C81E1E] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {lang === 'ru' ? 'Сбросить прогресс' : 'Тазалау'}
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetActiveProfile();
                  setConfirmReset(false);
                  showToast(true, lang === 'ru' ? 'Прогресс сброшен' : 'Прогресс тазаланды');
                }}
                className="rounded-md bg-[#C81E1E] px-2.5 py-1.5 font-semibold text-white cursor-pointer"
              >
                {lang === 'ru' ? 'Точно сбросить' : 'Иә, өшіру'}
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-md border border-[#DCE5E0] px-2.5 py-1.5 font-medium text-[#0F241D] cursor-pointer"
              >
                {lang === 'ru' ? 'Отмена' : 'Жоқ'}
              </button>
            </div>
          )}
        </div>

        <p className="text-center text-[11px] text-[#64748B] pt-1">
          made by Tursyn Zhantas
        </p>
      </div>
    </div>
  );
}
