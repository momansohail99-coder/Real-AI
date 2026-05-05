import { useState } from 'react'
import type { FormEvent } from 'react'
import { useDashboard } from '../context/DashboardContext'
import { postBillingCheckout } from '../lib/dashboardApi'
import { getAuthToken } from '../lib/authStorage'
import type { PlanId } from '../types/dashboard'

const PLAN_DETAILS: Record<PlanId, { name: string; price: string }> = {
  starter: { name: 'Starter', price: '$0/mo' },
  pro: { name: 'Pro', price: '$19/mo' },
  business: { name: 'Business', price: '$49/mo' },
}

export function BillingSection() {
  const { setNavSection, selectedPlan } = useDashboard()
  const [cardholderName, setCardholderName] = useState('')
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvc, setCvc] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const currentPlan = PLAN_DETAILS[selectedPlan]

  const formReady =
    cardholderName.trim().length > 2 &&
    cardNumber.replace(/\s/g, '').length >= 12 &&
    expiry.trim().length >= 4 &&
    cvc.trim().length >= 3

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!formReady) return

    const token = getAuthToken()
    if (!token) {
      setError('missing_auth_token')
      return
    }

    setIsSubmitting(true)
    setError(null)
    try {
      await postBillingCheckout(token, selectedPlan)
      setIsSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'checkout_failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="dashboard-main bg-nova-bg px-4 py-8 sm:px-6">
      <div className="mx-auto w-full max-w-4xl">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold text-white sm:text-3xl">
            Billing
          </h1>
          <p className="mt-2 text-sm text-nova-subtle">
            Confirm your plan and payment details to continue.
          </p>
        </header>

        <section className="rounded-2xl border border-nova-border bg-nova-surface p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm text-nova-subtle">Selected plan</p>
              <p className="text-lg font-semibold text-white">{currentPlan.name}</p>
            </div>
            <p className="text-xl font-bold text-white">{currentPlan.price}</p>
          </div>

          {isSuccess ? (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
              <p className="text-sm font-semibold text-emerald-300">
                Payment processed successfully.
              </p>
              <p className="mt-1 text-sm text-emerald-100">
                Your {currentPlan.name} plan is now active.
              </p>
            </div>
          ) : null}
          {error ? (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4">
              <p className="text-sm font-semibold text-rose-300">Payment failed.</p>
              <p className="mt-1 text-sm text-rose-100">{error}</p>
            </div>
          ) : null}

          <form className="mt-5 grid gap-3" onSubmit={handleSubmit}>
            <label className="grid gap-1">
              <span className="text-sm text-nova-subtle">Cardholder name</span>
              <input
                type="text"
                value={cardholderName}
                onChange={(event) => setCardholderName(event.target.value)}
                className="rounded-lg border border-nova-border bg-nova-panel px-3 py-2 text-sm text-white outline-none focus:border-nova-accent/50"
                placeholder="John Doe"
                required
              />
            </label>

            <label className="grid gap-1">
              <span className="text-sm text-nova-subtle">Card number</span>
              <input
                type="text"
                value={cardNumber}
                onChange={(event) => setCardNumber(event.target.value)}
                className="rounded-lg border border-nova-border bg-nova-panel px-3 py-2 text-sm text-white outline-none focus:border-nova-accent/50"
                placeholder="4242 4242 4242 4242"
                required
              />
            </label>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="grid gap-1">
                <span className="text-sm text-nova-subtle">Expiry</span>
                <input
                  type="text"
                  value={expiry}
                  onChange={(event) => setExpiry(event.target.value)}
                  className="rounded-lg border border-nova-border bg-nova-panel px-3 py-2 text-sm text-white outline-none focus:border-nova-accent/50"
                  placeholder="MM/YY"
                  required
                />
              </label>
              <label className="grid gap-1">
                <span className="text-sm text-nova-subtle">CVC</span>
                <input
                  type="text"
                  value={cvc}
                  onChange={(event) => setCvc(event.target.value)}
                  className="rounded-lg border border-nova-border bg-nova-panel px-3 py-2 text-sm text-white outline-none focus:border-nova-accent/50"
                  placeholder="123"
                  required
                />
              </label>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setNavSection('plans')}
                className="rounded-lg border border-nova-border px-4 py-2.5 text-sm font-medium text-nova-subtle transition-colors hover:bg-nova-panel hover:text-white"
              >
                Back to plans
              </button>
              <button
                type="submit"
                disabled={!formReady || isSubmitting}
                className="rounded-lg bg-nova-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-nova-accent-hover disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? 'Processing...' : 'Proceed to payment'}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  )
}
