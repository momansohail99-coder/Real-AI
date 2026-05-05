import { requestJson } from './httpClient'
import type { AnalyticsOverview } from '../types/analytics'

export async function fetchAnalyticsOverview(): Promise<AnalyticsOverview> {
  return requestJson<AnalyticsOverview>('/api/analytics/overview/', {
    method: 'GET',
    auth: true,
  })
}
