module.exports = {
  // Don't bundle cruise-result files in your project
  forbid: [
    'node_modules/dependency-cruiser/*.result.json',
    'node_modules/dependency-cruiser/*.dot'
  ],
  // Focus on the source code of your project
  focus: [
    'src',
    'app',
    'components',
    'lib',
    'types',
    'supabase'
  ],
  // Exclude common non-application files
  exclude: [
    'node_modules',
    '.next',
    '.git',
    'dist',
    'build',
    'coverage',
    'test-results',
    '**/*.test.*',
    '**/*.spec.*',
    '**/*.config.*',
    '**/*.json'
  ],
  // Rules for dependency validation
  rules: {
    // Don't allow circular dependencies
    'no-circular': 'error',
    // Don't allow dependencies outside designated focus areas
    'no-external-focus': 'warn',
    // Don't allow dependencies on disallowed modules
    'no-disallowed': 'error',
    // Don't allow unknown modules
    'no-unknown': 'error',
    // Check for proper layering (app -> components -> lib, not the other way around)
    'proper-layering': {
      severity: 'error',
      from: {
        path: 'app'
      },
      to: {
        pathNot: 'lib'
      }
    },
    // Database modules should only be accessed by specific layers
    'database-access': {
      severity: 'error',
      from: {
        path: 'supabase'
      },
      to: {
        pathNot: ['app', 'lib', 'components']
      }
    }
  },
  // Options for reporting
  reportOptions: {
    // Output formats
    outputFormat: 'html',
    // Directory for output
    outputTo: 'cruise-result',
    // Show only dependencies that violate rules
    focus: 'violations'
  }
};