#!/usr/bin/env node

/**
 * Route Verification Script for ZT Lounge
 * Tests all 10 active public pages for hydration mismatches, database failures, and runtime errors
 */

import { spawn } from 'child_process';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

// Test configuration
const BASE_URL = 'http://localhost:3000';
const ROUTES = [
  { name: 'Home', path: '/', expectedSections: ['hero', 'featured-services', 'testimonials'] },
  { name: 'Gallery', path: '/gallery', expectedSections: ['gallery'] },
  { name: 'Contact', path: '/contact', expectedSections: ['contact-form', 'location', 'contact-cta'] },
  { name: 'Conference', path: '/business/conference', expectedSections: ['introduction', 'info-cards'] },
  { name: 'Events', path: '/business/events', expectedSections: ['introduction', 'featured-services'] },
  { name: 'Grooming Care', path: '/business/grooming-care', expectedSections: ['introduction', 'services'] },
  { name: 'Lounge', path: '/experiences/lounge', expectedSections: ['hero', 'featured-services'] },
  { name: 'Restaurant', path: '/experiences/restaurant', expectedSections: ['hero', 'menu-list'] },
  { name: 'Restaurant Menu', path: '/experiences/restaurant-menu', expectedSections: ['menu-list'] },
  { name: 'VIP', path: '/experiences/vip', expectedSections: ['hero', 'pricing'] }
];

const RESULTS_DIR = join(process.cwd(), 'test-results');
const REPORT_FILE = join(RESULTS_DIR, 'route-verification-report.json');

// Ensure results directory exists
if (!existsSync(RESULTS_DIR)) {
  mkdirSync(RESULTS_DIR, { recursive: true });
}

/**
 * Test a single route using curl
 */
async function testRoute(route) {
  const routeResult = {
    name: route.name,
    path: route.path,
    status: 'pending',
    responseTime: 0,
    statusCode: null,
    contentLength: 0,
    errors: [],
    warnings: [],
    sectionsFound: [],
    hasHydrationErrors: false,
    hasDbErrors: false,
    hasRuntimeErrors: false,
    fallbackUI: false
  };

  console.log(`\n🔍 Testing ${route.name} (${route.path})...`);

  try {
    // Test 1: Basic HTTP response
    const startTime = Date.now();
    const curlResponse = await new Promise((resolve, reject) => {
      const curl = spawn('curl', [
        '-s',
        '-w',
        '%{http_code};%{time_total};%{size_download}',
        '-o',
        '/dev/null',
        `${BASE_URL}${route.path}`
      ]);

      let stdout = '';
      let stderr = '';

      curl.stdout.on('data', (data) => stdout += data);
      curl.stderr.on('data', (data) => stderr += data);
      curl.on('close', (code) => {
        if (code === 0) {
          resolve(stdout);
        } else {
          reject(new Error(`curl exited with code ${code}: ${stderr}`));
        }
      });
    });

    const [statusCode, responseTime, contentLength] = curlResponse.split(';');
    routeResult.statusCode = parseInt(statusCode);
    routeResult.responseTime = parseFloat(responseTime);
    routeResult.contentLength = parseInt(contentLength);

    // Test 2: Check for successful response
    if (routeResult.statusCode !== 200) {
      routeResult.status = 'failed';
      routeResult.errors.push(`HTTP ${routeResult.statusCode} - Expected 200`);
      testResults.summary.failed++;
    } else {
      // Test 3: Get page content for analysis
      const contentResponse = await new Promise((resolve, reject) => {
        const curl = spawn('curl', ['-s', `${BASE_URL}${route.path}`]);
        
        let stdout = '';
        curl.stdout.on('data', (data) => stdout += data);
        curl.stderr.on('data', (data) => reject(new Error(data)));
        curl.on('close', (code) => {
          if (code === 0) resolve(stdout);
          else reject(new Error(`curl exited with code ${code}`));
        });
      });

      // Test 4: Check for hydration errors
      if (contentResponse.includes('hydration mismatch') || 
          contentResponse.includes('hydration error') ||
          contentResponse.includes('document is not defined') ||
          contentResponse.includes('window is not defined')) {
        routeResult.hasHydrationErrors = true;
        routeResult.errors.push('Hydration mismatch detected');
      }

      // Test 5: Check for database errors
      if (contentResponse.includes('database error') ||
          contentResponse.includes('connection failed') ||
          contentResponse.includes('query failed') ||
          contentResponse.includes('failed to fetch')) {
        routeResult.hasDbErrors = true;
        routeResult.errors.push('Database error detected');
      }

      // Test 6: Check for runtime errors
      if (contentResponse.includes('runtime error') ||
          contentResponse.includes('uncaught exception') ||
          contentResponse.includes('script error')) {
        routeResult.hasRuntimeErrors = true;
        routeResult.errors.push('Runtime error detected');
      }

      // Test 7: Check for fallback UI
      if (contentResponse.includes('ZT Lounge Meru') && 
          contentResponse.includes('Contact Us') &&
          !contentResponse.includes('page not found')) {
        routeResult.fallbackUI = true;
        routeResult.warnings.push('Using fallback UI - no page data found');
      }

      // Test 8: Check for expected sections
      const foundSections = [];
      route.expectedSections.forEach(expectedSection => {
        if (contentResponse.toLowerCase().includes(expectedSection.toLowerCase())) {
          foundSections.push(expectedSection);
        }
      });
      routeResult.sectionsFound = foundSections;

      // Test 9: Validate content length (minimum viable page)
      if (contentLength < 1000) {
        routeResult.warnings.push('Small page content - may indicate missing content');
      }

      // Final status determination
      if (routeResult.errors.length > 0) {
        routeResult.status = 'failed';
        testResults.summary.failed++;
      } else {
        routeResult.status = 'passed';
        testResults.summary.passed++;
      }
    }

  } catch (error) {
    routeResult.status = 'failed';
    routeResult.errors.push(`Test execution error: ${error.message}`);
    testResults.summary.failed++;
  }

  routeResult.duration = Date.now() - startTime;
  testResults.routes.push(routeResult);
  console.log(`✅ ${route.name}: ${routeResult.status.toUpperCase()} (${routeResult.errors.length} errors, ${routeResult.warnings.length} warnings)`);
}

/**
 * Run all tests
 */
async function runAllTests() {
  console.log('🚀 Starting ZT Lounge Route Verification');
  console.log(`📍 Base URL: ${BASE_URL}`);
  console.log(`📋 Routes to test: ${ROUTES.length}\n`);

  testResults.summary.total = ROUTES.length;

  // Test each route
  for (const route of ROUTES) {
    await testRoute(route);
  }

  // Generate final report
  generateReport();
// Initialize test results storage
const testResults = {
  timestamp: new Date().toISOString(),
  baseUrl: BASE_URL,
  routes: [],
  summary: {
    total: 0,
    passed: 0,
    failed: 0,
    skipped: 0
  }
};

/**
 * Generate comprehensive report
 */
function generateReport() {
  // Calculate final summary
  testResults.summary.skipped = testResults.summary.total - testResults.summary.passed - testResults.summary.failed;

  // Write JSON report
  writeFileSync(REPORT_FILE, JSON.stringify(testResults, null, 2));

  // Generate summary report
  const summaryReport = `
# ZT Lounge Route Verification Report
Generated: ${new Date().toLocaleString()}
Base URL: ${BASE_URL}

## Summary
- **Total Routes Tested**: ${testResults.summary.total}
- **Passed**: ${testResults.summary.passed} ✅
- **Failed**: ${testResults.summary.failed} ❌
- **Skipped**: ${testResults.summary.skipped} ⏭️

## Detailed Results

${testResults.routes.map(route => `
### ${route.name} (${route.path})
- **Status**: ${route.status.toUpperCase()}
- **Response Time**: ${route.responseTime.toFixed(3)}s
- **Content Length**: ${route.contentLength} bytes
- **Sections Found**: ${route.sectionsFound.length > 0 ? route.sectionsFound.join(', ') : 'None'}
- **Fallback UI**: ${route.fallbackUI ? 'Yes' : 'No'}
- **Hydration Errors**: ${route.hasHydrationErrors ? 'Yes' : 'No'}
- **Database Errors**: ${route.hasDbErrors ? 'Yes' : 'No'}
- **Runtime Errors**: ${route.hasRuntimeErrors ? 'Yes' : 'No'}

${route.errors.length > 0 ? `**Errors**: ${route.errors.join(', ')}` : ''}
${route.warnings.length > 0 ? `**Warnings**: ${route.warnings.join(', ')}` : ''}
`).join('\n')}

## Recommendations
${generateRecommendations()}
`;

  const summaryFile = join(RESULTS_DIR, 'route-verification-summary.md');
  writeFileSync(summaryFile, summaryReport);

  console.log('\n📊 Test Results Summary:');
  console.log(`   ✅ Passed: ${testResults.summary.passed}`);
  console.log(`   ❌ Failed: ${testResults.summary.failed}`);
  console.log(`   ⏭️ Skipped: ${testResults.summary.skipped}`);
  console.log(`   📁 Reports saved to: ${RESULTS_DIR}`);
  console.log(`   📄 Full report: ${REPORT_FILE}`);
  console.log(`   📋 Summary: ${summaryFile}`);
}

/**
 * Generate recommendations based on test results
 */
function generateRecommendations() {
  const recommendations = [];

  const failedRoutes = testResults.routes.filter(r => r.status === 'failed');
  if (failedRoutes.length > 0) {
    recommendations.push(`**Critical**: Fix failed routes: ${failedRoutes.map(r => r.name).join(', ')}`);
  }

  const hydrationErrors = testResults.routes.filter(r => r.hasHydrationErrors);
  if (hydrationErrors.length > 0) {
    recommendations.push(`**Hydration Issues**: Address hydration mismatches in: ${hydrationErrors.map(r => r.name).join(', ')}`);
  }

  const dbErrors = testResults.routes.filter(r => r.hasDbErrors);
  if (dbErrors.length > 0) {
    recommendations.push(`**Database Issues**: Fix database connectivity in: ${dbErrors.map(r => r.name).join(', ')}`);
  }

  const fallbackUI = testResults.routes.filter(r => r.fallbackUI);
  if (fallbackUI.length > 0) {
    recommendations.push(`**Content Issues**: Add page content to avoid fallback UI in: ${fallbackUI.map(r => r.name).join(', ')}`);
  }

  if (recommendations.length === 0) {
    return 'All routes are working correctly. No immediate action required.';
  }

  return recommendations.join('\n');
}

// Run the tests
runAllTests().catch(error => {
  console.error('❌ Test execution failed:', error);
  process.exit(1);
});
}