import {
  pgTable,
  serial,
  text,
  varchar,
  boolean,
  timestamp,
  pgEnum,
  integer,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { uuidv7 } from "uuidv7";

// --- 1. ENUMS (Định nghĩa các tập giá trị cố định) ---
export const stationStatusEnum = pgEnum("station_status", ["RED", "GREEN"]);
export const userRoleEnum = pgEnum("user_role", ["ADMIN", "VOLUNTEER"]);
export const supplyStatusEnum = pgEnum("supply_status", [
  "CRITICAL",
  "SUFFICIENT",
  "OVERLOADED",
]);

// --- 2. TABLES ---

// Table: PROVINCES (Data - Int)
export const provinces = pgTable("provinces", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).unique(),

  isDeleted: boolean("is_deleted").default(false),
  deletedAt: timestamp("deleted_at"),
});

// Table: USERS (Core - UUID)
export const users = pgTable("users", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv7()),
  username: varchar("username", { length: 50 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  fullName: varchar("full_name", { length: 100 }),
  role: userRoleEnum("role").default("VOLUNTEER"),
  email: varchar("email", { length: 255 }).notNull().unique(),
  avatarUrl: text("avatar_url"),

  isDeleted: boolean("is_deleted").default(false),
  deletedAt: timestamp("deleted_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Table: STATIONS (Transaction - UUID)
export const stations = pgTable("stations", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv7()),

  // FK trỏ về bảng Int
  provinceId: integer("province_id")
    .notNull()
    .references(() => provinces.id),

  // FK trỏ về bảng UUID
  createdBy: uuid("created_by")
    .notNull()
    .references(() => users.id),

  name: varchar("name", { length: 255 }).notNull(),
  status: stationStatusEnum("status").default("RED"),
  addressDetail: text("address_detail").notNull(),
  googleMapLink: text("google_map_link"),
  suppliesNeeds: text("supplies_needs"),
  imageUrl: text("image_url").array(),
  verified: boolean("verified").default(false),
  isActive: boolean("is_active").default(true),

  isDeleted: boolean("is_deleted").default(false),
  deletedAt: timestamp("deleted_at"),
  updatedAt: timestamp("updated_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Table: SUPPLY TYPES (Master Data - Giữ Int)
export const supplyTypes = pgTable("supply_types", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  code: varchar("code", { length: 50 }).unique(),
  icon: varchar("icon", { length: 50 }),
  unit: varchar("unit", { length: 50 }),
  priority: integer("priority").default(0),
  isActive: boolean("is_active").default(true),

  isDeleted: boolean("is_deleted").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at"),
  deletedAt: timestamp("deleted_at"),
});

// Table: STATION SUPPLIES (Chi tiết - PK Int, FK UUID)
export const stationSupplies = pgTable(
  "station_supplies",
  {
    id: serial("id").primaryKey(),
    stationId: uuid("station_id")
      .notNull()
      .references(() => stations.id, { onDelete: "cascade" }),

    supplyTypeId: integer("supply_type_id")
      .notNull()
      .references(() => supplyTypes.id),

    status: supplyStatusEnum("status").default("CRITICAL"),
    quantityEst: varchar("quantity_est", { length: 255 }),
    note: text("note"),
    updatedAt: timestamp("updated_at").defaultNow(),
  },
  (t) => ({
    // Composite Unique Index để đảm bảo 1 trạm không có 2 dòng cho cùng 1 loại hàng
    unq: uniqueIndex("station_supply_unique_idx").on(
      t.stationId,
      t.supplyTypeId
    ),
  })
);

// Table: STATION CONTACTS (Transaction - UUID)
export const stationContacts = pgTable("station_contacts", {
  id: uuid("id")
    .primaryKey()
    .$defaultFn(() => uuidv7()),

  stationId: uuid("station_id")
    .notNull()
    .references(() => stations.id, { onDelete: "cascade" }),

  userId: uuid("user_id").references(() => users.id), // Nullable

  name: varchar("name", { length: 100 }).notNull(),
  phoneNumber: varchar("phone_number", { length: 20 }).notNull(),
  jobTitle: varchar("job_title", { length: 100 }),

  isPrimary: boolean("is_primary").default(true),
  isDeleted: boolean("is_deleted").default(false),
  deletedAt: timestamp("deleted_at"),
});

// --- 3. RELATIONS (Cho Drizzle Query API) ---

export const provincesRelations = relations(provinces, ({ many }) => ({
  stations: many(stations),
}));

export const usersRelations = relations(users, ({ many }) => ({
  createdStations: many(stations),
  contactPoints: many(stationContacts),
}));

export const stationsRelations = relations(stations, ({ one, many }) => ({
  province: one(provinces, {
    fields: [stations.provinceId],
    references: [provinces.id],
  }),
  creator: one(users, {
    fields: [stations.createdBy],
    references: [users.id],
  }),
  contacts: many(stationContacts),
  supplies: many(stationSupplies),
}));

export const supplyTypesRelations = relations(supplyTypes, ({ many }) => ({
  stationSupplies: many(stationSupplies),
}));

export const stationSuppliesRelations = relations(
  stationSupplies,
  ({ one }) => ({
    station: one(stations, {
      fields: [stationSupplies.stationId],
      references: [stations.id],
    }),
    type: one(supplyTypes, {
      fields: [stationSupplies.supplyTypeId],
      references: [supplyTypes.id],
    }),
  })
);

export const stationContactsRelations = relations(
  stationContacts,
  ({ one }) => ({
    station: one(stations, {
      fields: [stationContacts.stationId],
      references: [stations.id],
    }),
    user: one(users, {
      fields: [stationContacts.userId],
      references: [users.id],
    }),
  })
);
