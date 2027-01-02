import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  buildOrganizationJsonLd,
  buildSoftwareApplicationJsonLd,
  buildWebSiteJsonLd,
} from "@/components/seo/JsonLd";

const SRC_ROOT = path.resolve(__dirname, "../../src");

function listSourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...listSourceFiles(full));
    } else if (/\.(ts|tsx|css)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

/** Strips line and block comments so internal notes explaining rules don't trigger false positives. */
function stripComments(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\/\/[^\n]*/g, "");
}

describe("Ziyavo Launch-Ready: Automated honesty, brand hygiene & dead-control audit", () => {
  const files = listSourceFiles(SRC_ROOT);

  it("contains zero TABLEOS or Truptra references in source code", () => {
    const hits: string[] = [];
    for (const file of files) {
      const clean = stripComments(fs.readFileSync(file, "utf8"));
      if (/\bTABLEOS\b/i.test(clean) || /\bTruptra\b/i.test(clean)) {
        hits.push(path.relative(SRC_ROOT, file));
      }
    }
    expect(hits, `Unexpected legacy brand strings in: ${hits.join(", ")}`).toEqual([]);
  });

  it("contains zero ® trademark symbols next to Ziyavo or in UI copy", () => {
    const hits: string[] = [];
    for (const file of files) {
      const clean = stripComments(fs.readFileSync(file, "utf8"));
      if (clean.includes("®")) {
        hits.push(path.relative(SRC_ROOT, file));
      }
    }
    expect(hits, `Unexpected ® symbol in: ${hits.join(", ")}`).toEqual([]);
  });

  it("contains zero raw [BRACKET_PLACEHOLDER] tokens in source code", () => {
    const allowedTags = new Set(["[PILOT]", "[DEMO]", "[INQUIRY]"]);
    const hits: string[] = [];
    for (const file of files) {
      const clean = stripComments(fs.readFileSync(file, "utf8"));
      const matches = clean.match(/\[[A-Z][A-Z0-9_]{3,}\]/g) ?? [];
      const bad = matches.filter((m) => !allowedTags.has(m));
      if (bad.length > 0) {
        hits.push(`${path.relative(SRC_ROOT, file)} -> ${bad.join(", ")}`);
      }
    }
    expect(hits, `Raw placeholder tokens found: ${hits.join(" | ")}`).toEqual([]);
  });

  it("contains zero lorem ipsum, fake certifications, stale Phase 3 copy, or dead handlers", () => {
    const forbidden: Array<{ label: string; regex: RegExp }> = [
      { label: "lorem ipsum", regex: /lorem ipsum/i },
      { label: "fake ISO 27001 Certified", regex: /ISO\s*27001\s+Certified/i },
      { label: "fake SOC 2 Certified", regex: /SOC\s*2\s+Certified/i },
      { label: "fake PCI-DSS Level 1 Certified", regex: /PCI[-\s]?DSS\s+Level\s*1\s+Certified/i },
      { label: "dead empty arrow handler () => {}", regex: /\(\)\s*=>\s*\{\s*\}/ },
      { label: 'dead href="#"', regex: /href=["']#["']/ },
      { label: "broken wa.me/undefined", regex: /wa\.me\/undefined/i },
      { label: "stale mounts in Phase 3 copy", regex: /mounts in Phase 3/i },
    ];

    const violations: string[] = [];
    for (const file of files) {
      const clean = stripComments(fs.readFileSync(file, "utf8"));
      for (const rule of forbidden) {
        if (rule.regex.test(clean)) {
          violations.push(`${path.relative(SRC_ROOT, file)} -> ${rule.label}`);
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it("emits zero AggregateRating or Review JSON-LD schemas and uses Ziyavo consistently", () => {
    const payloads = [
      JSON.stringify(buildOrganizationJsonLd()),
      JSON.stringify(buildWebSiteJsonLd()),
      JSON.stringify(buildSoftwareApplicationJsonLd()),
    ];
    for (const payload of payloads) {
      expect(payload).toContain("Ziyavo");
      expect(payload).not.toContain("Truptra");
      expect(payload).not.toContain("AggregateRating");
      expect(payload).not.toContain('"@type":"Review"');
    }
  });

  it("mounts persistent simulation banner, Guided 60-Second Tour, and Reset Demo in SandboxShell", () => {
    const shell = fs.readFileSync(
      path.join(SRC_ROOT, "components/demo/SandboxShell.tsx"),
      "utf8",
    );
    const frame = fs.readFileSync(
      path.join(SRC_ROOT, "components/ui/DeviceFrame.tsx"),
      "utf8",
    );
    expect(shell).toContain("SimulationBanner");
    expect(shell).toContain("60-Sec Table 05 Tour");
    expect(shell).toContain("Reset Demo");
    expect(shell).toContain("DEMO_MODULES_META");
    expect(frame.toUpperCase()).toContain("INTERACTIVE SIMULATION");
    expect(frame.toUpperCase()).toContain("SAMPLE DATA");
  });
});
