import { Role } from "../entities/Role";



export interface IRoleRepository {
  create(name: string, description?: string): Promise<Role>,
  findById(id: string): Promise<Role | null>,
  findByName(name: string): Promise<Role | null>,
  assignPermission(roleId: string, permissionId: string): Promise<void>,
  getRolePermission(roleId: string): Promise<string[]>,
}