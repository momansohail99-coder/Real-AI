export type UserSettings = {
  name: string
  email: string
  workspaceName: string
  defaultTool: 'writer' | 'image' | 'code' | 'data'
  emailNotifications: boolean
  productUpdates: boolean
  timezone: string
}
