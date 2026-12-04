import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './dialog';

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'default' | 'destructive';
  onConfirm: () => void;
  isLoading?: boolean;
}

export const ConfirmDialog = ({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = 'Konfirmasi',
  cancelLabel = 'Batal',
  variant = 'default',
  onConfirm,
  isLoading = false,
}: ConfirmDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl border-[1.5px] border-[#1A202C] dark:border-[#94A3B8] bg-[#FFFBF4] dark:bg-[#13161E] text-[#1A202C] dark:text-[#F1F5F9] p-6">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold tracking-tight text-[#1A202C] dark:text-[#F1F5F9]">
            {title}
          </DialogTitle>
          <DialogDescription className="text-[15px] text-[#4A5568] dark:text-[#CBD5E1] leading-relaxed">
            {description}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-4 flex flex-col-reverse sm:flex-row sm:justify-end gap-3 bg-transparent border-0 p-0 mx-0 mb-0">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl border-[1.5px] border-[#64748B] dark:border-[#94A3B8] bg-white dark:bg-[#232836] text-base font-semibold text-[#1A202C] dark:text-[#F1F5F9] hover:border-[#1A202C] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className={`inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl border-[1.5px] text-base font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap ${
              variant === 'destructive'
                ? 'border-[#B91C1C] bg-[#FEF2F2] text-[#B91C1C] hover:bg-[#FEE2E2] dark:border-[#FCA5A5] dark:bg-[#450A0A] dark:text-[#FCA5A5] dark:hover:bg-[#7F1D1D]'
                : 'border-[#1A202C] bg-[var(--paper-accent,#B8C7FF)] text-[#1A202C] shadow-[0_2px_0_#1A202C] hover:bg-[var(--paper-accent-hover,#A2B5FC)]'
            }`}
          >
            {isLoading ? 'Memproses...' : confirmLabel}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
