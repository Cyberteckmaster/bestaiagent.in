import { MASTER_CANONICAL_ENTRIES, ALL_CANONICAL_ENTRIES, CanonicalUrlEntry } from "../data/canonicalUrls";

export interface ValidationReport {
  totalEntries: number;
  validEntries: number;
  duplicateIds: Array<string | number>;
  duplicatePaths: string[];
  invalidPriorities: Array<{ id: string | number; path: string; priority: any; reason: string }>;
  missingFields: Array<{ id?: string | number; path?: string; missing: string[] }>;
  invalidPaths: Array<{ id: string | number; path: string; reason: string }>;
  isValid: boolean;
}

/**
 * Validates canonical URL entries to ensure complete schema compliance,
 * non-duplication, and correct SEO priority ranges (0.0 - 1.0).
 */
export function validateCanonicalEntries(
  entries: CanonicalUrlEntry[] = MASTER_CANONICAL_ENTRIES || ALL_CANONICAL_ENTRIES
): ValidationReport {
  const seenIds = new Set<string | number>();
  const duplicateIds = new Set<string | number>();
  const seenPaths = new Set<string>();
  const duplicatePaths = new Set<string>();

  const invalidPriorities: ValidationReport["invalidPriorities"] = [];
  const missingFields: ValidationReport["missingFields"] = [];
  const invalidPaths: ValidationReport["invalidPaths"] = [];

  const requiredFields: Array<keyof CanonicalUrlEntry> = ["id", "path", "title", "pillar", "priority"];

  for (const entry of entries) {
    // 1. Missing fields check
    const missing = requiredFields.filter((f) => entry[f] === undefined || entry[f] === null || entry[f] === "");
    if (missing.length > 0) {
      missingFields.push({ id: entry.id, path: entry.path, missing });
    }

    // 2. Duplicate ID check
    if (entry.id !== undefined) {
      if (seenIds.has(entry.id)) {
        duplicateIds.add(entry.id);
      } else {
        seenIds.add(entry.id);
      }
    }

    // 3. Duplicate & Invalid Path check
    if (entry.path) {
      const normalizedPath = entry.path.trim().toLowerCase();
      if (seenPaths.has(normalizedPath)) {
        duplicatePaths.add(normalizedPath);
      } else {
        seenPaths.add(normalizedPath);
      }

      if (!entry.path.startsWith("/")) {
        invalidPaths.push({ id: entry.id, path: entry.path, reason: "Path must begin with a forward slash ('/')" });
      }
    }

    // 4. Priority Range Validation (0.0 to 1.0)
    if (entry.priority !== undefined) {
      const numPriority = Number(entry.priority);
      if (isNaN(numPriority)) {
        invalidPriorities.push({
          id: entry.id,
          path: entry.path,
          priority: entry.priority,
          reason: "Priority is not a valid number",
        });
      } else if (numPriority < 0.0 || numPriority > 1.0) {
        invalidPriorities.push({
          id: entry.id,
          path: entry.path,
          priority: entry.priority,
          reason: `Priority ${numPriority} is out of the valid SEO range [0.0, 1.0]`,
        });
      }
    }
  }

  const isValid =
    duplicateIds.size === 0 &&
    duplicatePaths.size === 0 &&
    invalidPriorities.length === 0 &&
    missingFields.length === 0 &&
    invalidPaths.length === 0;

  return {
    totalEntries: entries.length,
    validEntries: entries.length - (missingFields.length + invalidPriorities.length + invalidPaths.length),
    duplicateIds: Array.from(duplicateIds),
    duplicatePaths: Array.from(duplicatePaths),
    invalidPriorities,
    missingFields,
    invalidPaths,
    isValid,
  };
}

/**
 * CLI execution handler for schema validation
 */
export function runValidationCli(): boolean {
  console.log("🔍 Running Canonical Manifest & SEO Schema Validation...");
  const report = validateCanonicalEntries(MASTER_CANONICAL_ENTRIES || ALL_CANONICAL_ENTRIES);

  console.log(`📊 Validated ${report.totalEntries} canonical entries.`);

  if (!report.isValid) {
    console.error("❌ Validation failed with schema errors:");
    if (report.duplicateIds.length > 0) {
      console.error(`  - Duplicate IDs found (${report.duplicateIds.length}):`, report.duplicateIds);
    }
    if (report.duplicatePaths.length > 0) {
      console.error(`  - Duplicate paths found (${report.duplicatePaths.length}):`, report.duplicatePaths);
    }
    if (report.missingFields.length > 0) {
      console.error(`  - Entries with missing fields (${report.missingFields.length}):`, report.missingFields);
    }
    if (report.invalidPriorities.length > 0) {
      console.error(`  - Invalid priority values (${report.invalidPriorities.length}):`, report.invalidPriorities);
    }
    if (report.invalidPaths.length > 0) {
      console.error(`  - Invalid path formats (${report.invalidPaths.length}):`, report.invalidPaths);
    }
    return false;
  }

  console.log("✅ All canonical entries passed schema, priority range, and unique ID validation.");
  return true;
}

// Self-executing if run directly via tsx/node
if (typeof process !== "undefined" && process.argv && process.argv[1]?.includes("validate-schemas")) {
  const success = runValidationCli();
  if (!success) {
    process.exit(1);
  }
}
