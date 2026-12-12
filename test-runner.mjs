#!/usr/bin/env node

/**
 * ZT Lounge Comprehensive Test Runner
 * 
 * Executes all test suites and generates a comprehensive baseline report
 * for the permanent testing environment.
 */

import { spawn } from 'child_process';
import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'fs';
import { join } from 'path';

// Test configuration
const RESULTS_DIR = join(process.cwd(), 'test-results');
const BASELINE_FILE = join(RESULTS_DIR, 'baseline-report.json');
const SUMMARY_FILE = join(RESULTS_DIR, 'test-summary.md');

// Ensure results directory exists
if (!existsSync(RESULTS_DIR)) {
  mkdirSync(RESULTS_DIR, { recursive: true });
}

// Test suites configuration
const PNPM_PATH = 'C:\\Users\\ADMIN\\AppData\\Roaming\\npm\\pnpm.cmd';
const testSuites = [
  {
    name: 'TypeScript Type Check',
    command: PNPM_PATH,
    args: ['type-check'],
    description: 'Verify TypeScript types and strict mode compliance'
  },
  {
    name: 'ESLint Linting',
    command: PNPM_PATH,
    args: ['lint'],
    description: 'Check code quality and style consistency'
  },
  {
    name: 'Vitest Unit Tests',
    command: PNPM_PATH,
    args: ['test'],
    description: 'Run unit and integration tests'
  },
  {
    name: 'Dependency Cruiser',
    command: PNPM_PATH,
    args: ['test:architecture'],
    description: 'Check architectural dependency rules'
  },
  {
    name: 'Knip Unused Dependencies',
    command: PNPM_PATH,
    args: ['test:unused'],
    description: 'Find unused code and dependencies'
  },
  {
    name: 'Playwright E2E Tests',
    command: PNPM_PATH,
    args: ['test:e2e'],
    description: 'End-to-end browser testing'
  }
];

// Test results storage
const testResults = {
  timestamp: new Date().toISOString(),
  environment: {
    nodeVersion: process.version,
    pnpmVersion: '12.23.0',
    os: process.platform,
    architecture: process.arch
  },
  suites: [],
  summary: {
    total: 0,
    passed: 0,
    failed: 0,
    skipped: 0,
    errors: []
  }
};

/**
 * Execute a single test suite
 */
async function runTestSuite(suite) {
  return new Promise((resolve) => {
    console.log(`🧪 Running ${suite.name}...`);
    
    const startTime = Date.now();
    const child = spawn(suite.command, suite.args, { shell: true });
    
    let stdout = '';
    let stderr = '';
    
    child.stdout.on('data', (data) => stdout += data.toString());
    child.stderr.on('data', (data) => stderr += data.toString());
    
    child.on('close', (code) => {
      const duration = Date.now() - startTime;
      const result = {
        name: suite.name,
        description: suite.description,
        command: `${suite.command} ${suite.args.join(' ')}`,
        status: code === 0 ? 'passed' : 'failed',
        exitCode: code,
        duration,
        stdout,
        stderr,
        hasErrors: code !== 0
      };
      
      testResults.suites.push(result);
      testResults.summary.total++;
      
      if (code === 0) {
        testResults.summary.passed++;
        console.log(`✅ ${suite.name}: PASSED (${duration}ms)`);
      } else {
        testResults.summary.failed++;
        console.log(`❌ ${suite.name}: FAILED (${duration}ms)`);
        testResults.summary.errors.push({
          suite: suite.name,
          error: stderr || stdout
        });
      }
      
      resolve(result);
    });
    
    child.on('error', (error) => {
      const duration = Date.now() - startTime;
      const result = {
        name: suite.name,
        description: suite.description,
        command: `${suite.command} ${suite.args.join(' ')}`,
        status: 'error',
        exitCode: null,
        duration,
        stdout: '',
        stderr: error.message,
        hasErrors: true,
        error: error.message
      };
      
      testResults.suites.push(result);
      testResults.summary.total++;
      testResults.summary.failed++;
      testResults.summary.errors.push({
        suite: suite.name,
        error: error.message
      });
      
      console.log(`💥 ${suite.name}: ERROR - ${error.message}`);
      resolve(result);
    });
  });
}

/**
 * Get pnpm version dynamically
 */
async function getPnpmVersion() {
  try {
    const child = spawn(PNPM_PATH, ['--version'], { shell: true });
    let stdout = '';
    
    return new Promise((resolve) => {
      child.stdout.on('data', (data) => stdout += data.toString());
      child.on('close', () => resolve(stdout.trim()));
      child.on('error', () => resolve('unknown'));
    });
  } catch (error) {
    return 'unknown';
  }
}

/**
 * Main execution function
 */
async function main() {
  console.log('🚀 Starting ZT Lounge Comprehensive Test Runner...\n');
  
  // Get pnpm version
  testResults.environment.pnpmVersion = await getPnpmVersion();
  
  console.log(`📋 Environment Info:`);
  console.log(`   Node.js: ${testResults.environment.nodeVersion}`);
  console.log(`   pnpm: ${testResults.environment.pnpmVersion}`);
  console.log(`   OS: ${testResults.environment.os} ${testResults.environment.architecture}`);
  console.log(`   Test Suites: ${testSuites.length}\n`);
  
  console.log('🧪 Running test suites...\n');
  
  // Run all test suites sequentially
  for (const suite of testSuites) {
    await runTestSuite(suite);
  }
  
  console.log('\n✅ All test suites completed!');
  console.log('📊 Generating comprehensive report...\n');
  
  // Generate final report
  generateReport();
}

/**
 * Generate comprehensive report
 */
function generateReport() {
  // Calculate final summary
  testResults.summary.skipped = testResults.summary.total - testResults.summary.passed - testResults.summary.failed;
  
  // Write detailed JSON report
  writeFileSync(BASELINE_FILE, JSON.stringify(testResults, null, 2));
  
  // Generate human-readable summary
  const summary = `# ZT Lounge Testing Environment Baseline Report

Generated: ${new Date().toLocaleString()}
Environment: ${testResults.environment.os} ${testResults.environment.architecture}
Node.js: ${testResults.environment.nodeVersion}
Package Manager: pnpm ${testResults.environment.pnpmVersion}

## Test Results Summary

- **Total Suites**: ${testResults.summary.total}
- **Passed**: ${testResults.summary.passed} ✅
- **Failed**: ${testResults.summary.failed} ❌
- **Skipped**: ${testResults.summary.skipped} ⏭️
- **Success Rate**: ${((testResults.summary.passed / testResults.summary.total) * 100).toFixed(1)}%

## Detailed Results

${testResults.suites.map(suite => `
### ${suite.name}
- **Status**: ${suite.status.toUpperCase()}
- **Duration**: ${suite.duration}ms
- **Exit Code**: ${suite.exitCode || 'N/A'}
- **Description**: ${suite.description}

${suite.stderr ? `**Errors**:
\`\`\`
${suite.stderr}
\`\`\`` : ''}
${suite.stdout ? `**Output**:
\`\`\`
${suite.stdout}
\`\`\`` : ''}
`).join('\n')}

## Recommendations

${generateRecommendations()}

## Next Steps

1. **Address Failed Tests**: Fix all failed test suites before proceeding to production deployment
2. **Establish Baseline**: This report serves as the baseline for future test comparisons
3. **Automate Testing**: Integrate these tests into CI/CD pipeline
4. **Regular Maintenance**: Update tests as application evolves
5. **Expand Coverage**: Add more comprehensive test coverage for critical features

---
*Report generated by ZT Lounge Test Runner*
`;

  writeFileSync(SUMMARY_FILE, summary);
  
  // Print summary to console
  console.log('\n📊 Test Results Summary:');
  console.log(`   ✅ Passed: ${testResults.summary.passed}`);
  console.log(`   ❌ Failed: ${testResults.summary.failed}`);
  console.log(`   ⏭️ Skipped: ${testResults.summary.skipped}`);
  console.log(`   📁 Reports saved to: ${RESULTS_DIR}`);
  console.log(`   📄 Detailed report: ${BASELINE_FILE}`);
  console.log(`   📋 Summary: ${SUMMARY_FILE}`);
  
  // Return exit code based on test results
  if (testResults.summary.failed > 0) {
    console.log('\n❌ Some tests failed. Please review the reports above.');
    process.exit(1);
  } else {
    console.log('\n✅ All tests passed!');
    process.exit(0);
  }
}

/**
 * Generate recommendations based on test results
 */
function generateRecommendations() {
  const recommendations = [];
  
  if (testResults.summary.failed > 0) {
    recommendations.push('**Critical**: Fix all failed test suites before proceeding');
    
    const failedSuites = testResults.suites.filter(s => s.status === 'failed');
    if (failedSuites.length > 0) {
      recommendations.push(`**Priority Issues**: ${failedSuites.map(s => s.name).join(', ')}`);
    }
  }
  
  if (testResults.summary.passed === 0) {
    recommendations.push('**Urgent**: No tests are passing. Check environment setup');
  }
  
  const architectureIssues = testResults.suites.find(s => s.name === 'Dependency Cruiser' && s.hasErrors);
  if (architectureIssues) {
    recommendations.push('**Architecture**: Review dependency violations in your codebase');
  }
  
  const unusedDeps = testResults.suites.find(s => s.name === 'Knip Unused Dependencies' && s.hasErrors);
  if (unusedDeps) {
    recommendations.push('**Dependencies**: Remove unused dependencies to reduce bundle size');
  }
  
  if (recommendations.length === 0) {
    return '🎉 All tests are passing! No immediate action required.';
  }
  
  return recommendations.map(r => ` ${r}`).join('\n');
}

// Execute the main function
main().catch(error => {
  console.error('💥 Test runner failed:', error);
  process.exit(1);
});