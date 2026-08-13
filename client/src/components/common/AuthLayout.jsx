import { Cross, HeartPulse } from 'lucide-react';

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen flex bg-surface">
      <div className="hidden lg:flex lg:w-[42%] bg-primary relative overflow-hidden flex-col justify-between p-10 text-white">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center">
            <Cross size={18} />
          </div>
          <span className="font-display font-semibold tracking-tight text-lg">MedShare</span>
        </div>

        <div>
          <HeartPulse size={28} className="mb-5 text-white/70" />
          <h2 className="font-display text-3xl font-semibold leading-tight max-w-sm">
            Surplus medicine, redirected to the hospital that needs it most.
          </h2>
          <p className="text-white/70 mt-4 max-w-sm text-sm leading-relaxed">
            Donors hand off unused, unexpired medicine. Hospitals request what they're short on. The
            matching engine handles the rest — routing every batch to the closest request first.
          </p>
        </div>

        <p className="text-xs text-white/50 font-mono">Cairo · Alexandria · Tanta · Mansoura · Zagazig</p>

        <div
          aria-hidden="true"
          className="absolute -right-24 -bottom-24 w-72 h-72 rounded-full bg-white/[0.06]"
        />
        <div
          aria-hidden="true"
          className="absolute -right-8 top-1/3 w-40 h-40 rounded-full bg-white/[0.06]"
        />
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Cross size={16} className="text-white" />
            </div>
            <span className="font-display font-semibold text-ink tracking-tight">MedShare</span>
          </div>

          <h1 className="font-display text-2xl font-semibold text-ink">{title}</h1>
          {subtitle && <p className="text-sm text-muted mt-1.5">{subtitle}</p>}

          <div className="mt-6">{children}</div>

          {footer && <div className="mt-6 text-center text-sm">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
