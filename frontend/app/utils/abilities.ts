import { defineAbility, AbilityBuilder, createMongoAbility } from '@casl/ability'
import type { MongoAbility } from '@casl/ability'

export type Actions = 'manage' | 'create' | 'read' | 'update' | 'delete'
export type Subjects = 'all' | 'User' | 'Report' | 'Setting'

export type AppAbility = MongoAbility<[Actions, Subjects]>

export const defineAbilitiesFor = (user: any) => {
  const { can, build } = new AbilityBuilder<AppAbility>(createMongoAbility)

  if (user?.roles?.includes('admin')) {
    can('manage', 'all')
  } else {
    // Default permissions for regular users
    can('read', 'all')
    
    // Add specific permissions based on the 'permissions' array from Laravel
    if (user?.permissions) {
      user.permissions.forEach((permission: string) => {
        const [action, subject] = permission.split(':')
        if (action && subject) {
          can(action as Actions, subject as Subjects)
        }
      })
    }
  }

  return build()
}
