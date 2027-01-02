import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { afterEach, describe, expect, it } from 'vitest';
import { validateAuditReport } from '../scripts/check-npm-audit.mjs';

let tempDirectory: string | undefined;

function makeReport(
  findings: Array<{ id: string; severity: 'moderate' | 'high' | 'critical' }>
) {
  const counts = {
    info: 0,
    low: 0,
    moderate: 0,
    high: 0,
    critical: 0,
    total: findings.length,
  };
  const vulnerabilities: Record<
    string,
    { severity: string; via: Array<{ url: string }> }
  > = {};

  for (const [index, finding] of findings.entries()) {
    counts[finding.severity] += 1;
    vulnerabilities[`package-${index}`] = {
      severity: finding.severity,
      via: [{ url: `https://github.com/advisories/${finding.id}` }],
    };
  }

  return { metadata: { vulnerabilities: counts }, vulnerabilities };
}

function runCheckerCli(content: string) {
  tempDirectory = mkdtempSync(join(tmpdir(), 'ostra-audit-test-'));
  const reportPath = join(tempDirectory, 'audit.json');
  writeFileSync(reportPath, content);
  return spawnSync(
    process.execPath,
    ['scripts/check-npm-audit.mjs', reportPath, '0'],
    { cwd: process.cwd(), encoding: 'utf8' }
  );
}

afterEach(() => {
  if (tempDirectory) rmSync(tempDirectory, { recursive: true, force: true });
  tempDirectory = undefined;
});

describe('npm audit policy', () => {
  it('passes a clean report', () => {
    const report = makeReport([]);
    expect(validateAuditReport(report, 0)).toContain('no moderate-or-higher');
  });

  it('rejects any moderate advisory', () => {
    const report = makeReport([
      { id: 'GHSA-abcd-efgh-ijkl', severity: 'moderate' },
    ]);

    expect(() => validateAuditReport(report, 1)).toThrow(
      /Unapproved moderate-or-higher/
    );
  });

  it.each(['high', 'critical'] as const)(
    'rejects a %s advisory',
    (severity) => {
      const report = makeReport([{ id: 'GHSA-abcd-efgh-ijkl', severity }]);

      expect(() => validateAuditReport(report, 1)).toThrow(
        /Unapproved moderate-or-higher/
      );
    }
  );

  it('rejects an unusable exit code', () => {
    expect(() => validateAuditReport(makeReport([]), 2)).toThrow(
      /usable report/
    );
  });

  it('rejects an unparsable audit report', () => {
    const result = runCheckerCli('{ this is not JSON');

    expect(result.status).not.toBe(0);
  });

  it('rejects an empty audit report', () => {
    const result = runCheckerCli('{}');

    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('missing vulnerability metadata');
  });
});
