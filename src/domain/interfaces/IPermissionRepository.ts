import { Permission } from "../entities/Permission";



export interface IPermissionRepository {
  create(name: string, description?: string): Promise<Permission>,
  findById(id: string): Promise<Permission | null>
  findByName(name: string): Promise<Permission | null>
}