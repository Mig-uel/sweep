import { defineRelations } from 'drizzle-orm'
import * as schema from './schema'

export const relations = defineRelations(schema, (r) => ({
  cameras: {
    profiles: r.many.profiles({
      from: r.cameras.id.through(r.cameraLogs.cameraId),
      to: r.profiles.id.through(r.cameraLogs.updatedBy),
    }),
    cameraLogs: r.many.cameraLogs(),
    district: r.one.districts({
      from: r.cameras.districtId,
      to: r.districts.id,
    }),
  },
  profiles: {
    cameras: r.many.cameras(),
    cameraLogs: r.many.cameraLogs(),
    usersInAuth: r.one.usersInAuth({
      from: r.profiles.id,
      to: r.usersInAuth.id,
    }),
  },
  cameraLogs: {
    camera: r.one.cameras({
      from: r.cameraLogs.cameraId,
      to: r.cameras.id,
    }),
    profile: r.one.profiles({
      from: r.cameraLogs.updatedBy,
      to: r.profiles.id,
    }),
  },
  districts: {
    cameras: r.many.cameras(),
  },
  usersInAuth: {
    profiles: r.many.profiles(),
  },
}))
