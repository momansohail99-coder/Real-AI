import { useDashboard } from '../context/DashboardContext'
import type { PlanId } from '../types/dashboard'

type Plan = {
  id: PlanId
  name: string
  price: string
  subtitle: string
  features: string[]
  highlighted?: boolean
}

const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$0',
    subtitle: 'For personal exploration',
    features: ['Basic chat', 'Limited AI tools', 'Community support'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$19/mo',
    subtitle: 'For creators and freelancers',
    highlighted: true,
    features: [
      'Advanced models',
      'Faster responses',
      'Priority support',
      'Higher daily limits',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    price: '$49/mo',
    subtitle: 'For teams and growing projects',
    features: [
      'Everything in Pro',
      'Team seats',
      'Shared workspaces',
      'Usage analytics',
    ],
  },
]

export function PricingPlans() {
  const { setNavSection, selectedPlan, setSelectedPlan } = useDashboard()

  return (
    <main className="dashboard-main plans-page bg-nova-bg px-4 py-8 sm:px-6">
      <div className="mx-auto w-full max-w-6xl">
        <header className="plans-header mb-8 text-center">
          <h1 className="text-2xl font-semibold text-white sm:text-3xl">
            Choose your plan
          </h1>
          <p className="mt-2 text-sm text-nova-subtle sm:text-base">
            Pick the right plan for your workflow.
          </p>
        </header>

        <div className="plans-grid">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`plan-card ${plan.highlighted ? 'plan-card-featured' : ''}`}
            >
              <h2 className="text-lg font-semibold text-white">{plan.name}</h2>
              <p className="mt-1 text-2xl font-bold text-white">{plan.price}</p>
              <p className="mt-1 text-sm text-nova-subtle">{plan.subtitle}</p>

              <ul className="mt-5 space-y-2 text-sm text-nova-text">
                {plan.features.map((feature) => (
                  <li key={feature} className="plan-feature">
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="plan-button mt-6"
                onClick={() => {
                  setSelectedPlan(plan.id)
                  setNavSection('billing')
                }}
              >
                {selectedPlan === plan.id
                  ? 'Selected - continue to billing'
                  : plan.highlighted
                    ? 'Upgrade to Pro'
                    : 'Get started'}
              </button>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
