import { sql } from 'drizzle-orm'
import {
  boolean,
  check,
  date,
  foreignKey,
  pgPolicy,
  pgTable,
  text,
  timestamp,
  unique,
  uuid,
} from 'drizzle-orm/pg-core'
import { authUsers } from 'drizzle-orm/supabase'
export { authUsers as usersInAuth }

export const cameraLogs = pgTable.withRLS(
  'camera_logs',
  {
    id: uuid().defaultRandom().primaryKey(),
    cameraId: uuid('camera_id').notNull(),
    logDate: date('log_date').notNull(),
    status: text().notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
    updatedBy: uuid('updated_by').default(sql`auth.uid()`),
  },
  (table) => [
    foreignKey({
      columns: [table.cameraId],
      foreignColumns: [cameras.id],
      name: 'camera_logs_camera_id_fkey',
    })
      .onUpdate('cascade')
      .onDelete('restrict'),
    foreignKey({
      columns: [table.updatedBy],
      foreignColumns: [profiles.id],
      name: 'camera_logs_updated_by_fkey',
    }).onDelete('set null'),
    unique('camera_logs_camera_id_log_date_key').on(
      table.cameraId,
      table.logDate,
    ),
    pgPolicy('Authenticated users can access camera_logs', {
      to: ['authenticated'],
      using: sql`true`,
      withCheck: sql`true`,
    }),
    check(
      'camera_logs_status_check',
      sql`(status = ANY (ARRAY['up'::text, 'down'::text]))`,
    ),
  ],
)

export const cameras = pgTable.withRLS(
  'cameras',
  {
    id: uuid().defaultRandom().primaryKey(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
    name: text().notNull(),
    location: text().notNull(),
    districtId: text('district_id').notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
    cameraTypeId: uuid('camera_type_id').notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.districtId],
      foreignColumns: [districts.id],
      name: 'cameras_district_id_fkey',
    })
      .onUpdate('cascade')
      .onDelete('restrict'),
    foreignKey({
      columns: [table.cameraTypeId],
      foreignColumns: [cameraTypes.id],
      name: 'cameras_camera_type_id_fkey',
    })
      .onUpdate('cascade')
      .onDelete('restrict'),
    unique('cameras_name_key').on(table.name),
    pgPolicy('Authenticated users can access cameras', {
      to: ['authenticated'],
      using: sql`true`,
      withCheck: sql`true`,
    }),
  ],
)

export const districts = pgTable.withRLS(
  'districts',
  {
    id: text().primaryKey(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
    borough: text().notNull(),
    name: text(),
    region: text(),
  },
  (table) => [
    pgPolicy('Authenticated users can access districts', {
      to: ['authenticated'],
      using: sql`true`,
      withCheck: sql`true`,
    }),
    check(
      'districts_id_check',
      sql`(((char_length(id) >= 4) AND (char_length(id) <= 5)) AND (id = upper(id)))`,
    ),
  ],
)

export const profiles = pgTable.withRLS(
  'profiles',
  {
    id: uuid().primaryKey(),
    fullName: text('full_name').notNull(),
    role: text().default('staff').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.id],
      foreignColumns: [authUsers.id],
      name: 'profiles_id_fkey',
    }).onDelete('cascade'),

    pgPolicy('Authenticated users can access profiles', {
      to: ['authenticated'],
      using: sql`true`,
      withCheck: sql`true`,
    }),
  ],
)

export const cameraTypes = pgTable.withRLS(
  'camera_types',
  {
    id: uuid().defaultRandom().primaryKey(),
    name: text().notNull().unique(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .default(sql`now()`)
      .notNull(),
    isActive: boolean('is_active').default(true).notNull(),
  },
  (table) => [
    pgPolicy('Authenticated users can access camera_types', {
      to: ['authenticated'],
      using: sql`true`,
      withCheck: sql`true`,
    }),
  ],
)
