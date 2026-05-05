import { useDashboard } from '../context/DashboardContext'
import { ChatArea } from './ChatArea'
import { PlaceholderSection } from './PlaceholderSection'
import { PricingPlans } from './PricingPlans'
import { BillingSection } from './BillingSection'
import { DashboardHome } from './DashboardHome'
import { SettingsSection } from './SettingsSection'
import { DocumentsSection } from './DocumentsSection'
import { ToolsSection } from './ToolsSection'
import { TemplatesSection } from './TemplatesSection'
import { AnalyticsSection } from './AnalyticsSection'

export function MainContent() {
  const { navSection } = useDashboard()

  if (navSection === 'chat') {
    return <ChatArea />
  }
  if (navSection === 'dashboard') {
    return <DashboardHome />
  }
  if (navSection === 'plans') {
    return <PricingPlans />
  }
  if (navSection === 'billing') {
    return <BillingSection />
  }
  if (navSection === 'settings') {
    return <SettingsSection />
  }
  if (navSection === 'documents') {
    return <DocumentsSection />
  }
  if (navSection === 'tools') {
    return <ToolsSection />
  }
  if (navSection === 'templates') {
    return <TemplatesSection />
  }
  if (navSection === 'analytics') {
    return <AnalyticsSection />
  }

  return <PlaceholderSection section={navSection} />
}
