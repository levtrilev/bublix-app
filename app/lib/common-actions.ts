"use server";

import { z } from "zod";
import pool from "@/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth, getUser, signIn } from "@/auth";
import { AuthError } from "next-auth";
import type { Section, User, Tenant, RoleForm, Person } from "@/app/lib/definitions";
import { fetchDocUserPermissions } from "@/app/admin/permissions/lib/permissios-actions";
import bcrypt from "bcrypt";
import { getThirtyMinutesAgo } from "@/app/lib/date-utils";

//#region authenticate
export async function authenticate(
  prevState: string | undefined,
  formData: FormData
) {
  try {
    await signIn("credentials", formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return "Invalid credentials.";
        default:
          return "Something went wrong.";
      }
    }
    throw error;
  }
}
//#endregion

export async function getCurrentSections(email: string): Promise<string> {
  if (email === "") {
    return "" //[]; //""
  }

  try {
    const result = (await pool.query<Section>(
      `SELECT sections.id
       FROM sections
       WHERE sections.id = ANY (
         SELECT unnest(section_ids)
         FROM roles
         WHERE roles.id = ANY (
           SELECT unnest(role_ids)
           FROM users
           WHERE users.email = $1
         )
       )`,
      [email]
    )) as { rows: Section[] };

    const sections_id_array = result.rows.map((section) => section.id);
    const sections_id_string = sections_id_array.join(",");
    return "{" + sections_id_string + "}";
    // const sections_id_array = result.rows.map((section) => section.id);
    // return sections_id_array;
  } catch (error) {
    console.error("Failed to fetch current_sections:", error);
    throw new Error("Failed to fetch current_sections: " + String(error));
  }
}
export async function getCurrentSectionsArray(email: string): Promise<Section[]> {
  if (email === "") {
    return []; //""
  }

  try {
    const result = (await pool.query<Section>(
      `SELECT sections.id, sections.name
       FROM sections
       WHERE sections.id = ANY (
         SELECT unnest(section_ids)
         FROM roles
         WHERE roles.id = ANY (
           SELECT unnest(role_ids)
           FROM users
           WHERE users.email = $1
         )
       )`,
      [email]
    )) as { rows: Section[] };

    const sections_id_array = result.rows.map((section) => section.id);
    // const sections_id_string = sections_id_array.join(",");
    // return "{" + sections_id_string + "}";
    // const sections_id_array = result.rows.map((section) => section.id);
    // return sections_id_array;
    return result.rows;
  } catch (error) {
    console.error("Failed to fetch current_sections:", error);
    throw new Error("Failed to fetch current_sections: " + String(error));
  }
}

export async function fetchPersonByUser(
  userId: string,
  current_sections: string[]
) {
  try {
    const data = await pool.query<Person>(
      `
      WITH your_persons AS ( SELECT * FROM persons where section_id = 
        ANY ($1::uuid[]))

        SELECT
        id,
        name,
        person_user_id,
        person_user_name
        from your_persons
        WHERE person_user_id = $2
      `,
      [current_sections, userId]
    );

    return data.rows[0];
  } catch (err) {
    console.error("Ошибка получения Person по ID:", err);
    throw new Error("Не удалось получить Person:" + String(err));
  }
}

export async function getUserRoles(user_id: string): Promise<RoleForm[]> {
  if (user_id === "") {
    return [];
  }

  try {
    const result = await pool.query(
      `SELECT r.id, r.name, r.description, r.tenant_id, t.name as tenant_name
       FROM roles r
       LEFT JOIN tenants t ON r.tenant_id = t.id
       WHERE r.id = ANY (
         SELECT unnest(role_ids)
         FROM users
         WHERE users.id = $1
       )`,
      [user_id]
    );

    return result.rows;
  } catch (err) {
    console.error("Database Error:", err);
    throw new Error("Failed to fetch user_roles");
  }
}

export async function getRoleSections(role_id: string): Promise<
  {
    id: string;
    name: string;
    tenant_id: string;
    tenant_name: string;
  }[]
> {
  if (role_id === "") {
    return [];
  }

  try {
    const result = await pool.query(
      `SELECT s.id, s.name, s.tenant_id, t.name as tenant_name
       FROM sections s
       LEFT JOIN tenants t ON s.tenant_id = t.id
       WHERE s.id = ANY (
         SELECT unnest(section_ids)
         FROM roles
         WHERE roles.id = $1
       )`,
      [role_id]
    );

    return result.rows;
  } catch (err) {
    console.error("Database Error:", err);
    throw new Error("Failed to fetch role_sections");
  }
}

// Простая проверка имени таблицы для предотвращения SQL-инъекций
function isValidTableName(tableName: string): boolean {
  // Разрешаем только буквы, цифры и подчеркивания
  return /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(tableName);
}

export async function getFeshRecord(
  // pool: Pool,
  tableName: string,
  recordId: string
): Promise<{ editing_by_user_id: string; editing_by_user_email: string }> {
  if (!isValidTableName(tableName)) {
    throw new Error(`Invalid table name: ${tableName}`);
  }

  const queryText = `
    SELECT ${tableName}.editing_by_user_id, users.email AS editing_by_user_email
    FROM ${tableName}
    LEFT JOIN users ON ${tableName}.editing_by_user_id = users.id
    WHERE ${tableName}.id = $1
  `;

  const res = await pool.query(queryText, [recordId]);
  return res.rows[0] || { editing_by_user_id: "", editing_by_user_email: "" };
}

export async function tryLockRecord(
  tableName: string,
  recordId: string,
  userId: string | undefined
) {
  if (!isValidTableName(tableName)) {
    throw new Error(`Invalid table name: ${tableName}`);
  }

  const result = await pool.query(
    `
      UPDATE ${tableName}
      SET editing_by_user_id = $1, editing_since = NOW()
      WHERE id = $2
        AND (editing_by_user_id IS NULL OR editing_since < NOW() - INTERVAL '30 minutes')
      RETURNING editing_by_user_id;
    `,
    [userId, recordId]
  );

  const isLockedByMe = result.rows.length > 0;
  return { success: true, isEditable: isLockedByMe };
}

export async function unlockRecord(
  tableName: string,
  recordId: string,
  userId: string
) {
  if (!isValidTableName(tableName)) {
    throw new Error(`Invalid table name: ${tableName}`);
  }

  await pool.query(
    `
      UPDATE ${tableName}
      SET editing_by_user_id = NULL, editing_since = NULL
      WHERE id = $1 AND editing_by_user_id = $2;
    `,
    [recordId, userId]
  );
}

//#region getCurrentUser
export async function getCurrentUser(docType: string) {
  const session = await auth();
  const email = session?.user?.email ?? "";
  const current_sections = await getCurrentSections(email);

  const user = await getUser(email);
  if (!user) {
    return { user: null, userPermissions: null, current_sections: "" };
  }

  const userPermissions = await fetchDocUserPermissions(user.id, docType);
  return { user, userPermissions, current_sections };
}
//#endregion
