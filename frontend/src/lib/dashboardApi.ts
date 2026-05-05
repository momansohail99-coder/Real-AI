import type { PlanId } from '../types/dashboard'
import { requestJson } from './httpClient'

type DashboardOverviewResponse = {
  user: {
    id: number
    name: string
    email: string
  }
  activePlan: PlanId
  activePlanPrice: string
  totalUsers: number
  availablePlans: Array<{
    id: PlanId
    name: string
    price: string
  }>
}

export async function fetchDashboardOverview(
  token: string,
): Promise<DashboardOverviewResponse> {
  return requestJson<DashboardOverviewResponse>('/api/auth/dashboard/overview/', {
    method: 'GET',
    auth: true,
    authToken: token,
  })
}

export async function postBillingCheckout(
  token: string,
  plan: PlanId,
): Promise<{ ok: boolean; plan: PlanId; price: string }> {
  const data = await requestJson<{
    ok?: boolean
    plan?: PlanId
    price?: string
  }>('/api/auth/billing/checkout/', {
    method: 'POST',
    auth: true,
    authToken: token,
    body: { plan },
  })
  if (!data.ok || !data.plan || !data.price) throw new Error('checkout_invalid_response')
  return { ok: data.ok, plan: data.plan, price: data.price }
}
