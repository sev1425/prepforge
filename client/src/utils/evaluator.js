/**
 * Utility to evaluate user JavaScript code securely (as securely as client-side gets)
 * and compare the results against test cases.
 */

export const runJavascriptTests = (code, examples) => {
  if (!examples || examples.length === 0) {
    return { success: false, error: "No test cases provided for this question." };
  }

  // Very basic regex to ensure the user actually wrote a solve function
  if (!code.includes('function solve')) {
    return { success: false, error: "Your code must contain a 'function solve(...)' definition." };
  }

  let passed = 0;
  let failedTestCase = null;

  try {
    for (let i = 0; i < examples.length; i++) {
      const ex = examples[i];
      
      // We wrap the user's code and an execution block in a Function
      // We parse the string inputs directly into actual JS arguments
      const testCode = `
        ${code}
        
        // Parse inputs safely
        const inputs = [${ex.input}];
        const result = solve(...inputs);
        return result;
      `;

      // Execute in sandboxed Function context
      // Note: In a real production app, use Web Workers or a backend sandbox to prevent infinite loops
      const runTest = new Function(testCode);
      const result = runTest();

      // Normalize output and result for comparison
      // Eval the expected output to convert strings like "[0, 1]" to an actual array, then stringify
      const expectedEval = new Function(`return ${ex.output};`)();
      
      const normalizedResult = JSON.stringify(result);
      const normalizedExpected = JSON.stringify(expectedEval);

      if (normalizedResult === normalizedExpected) {
        passed++;
      } else {
        failedTestCase = {
          input: ex.input,
          expected: ex.output,
          actual: normalizedResult !== undefined ? normalizedResult : "undefined",
        };
        break; // Stop on first failure
      }
    }

    if (passed === examples.length) {
      return { success: true, passed, total: examples.length };
    } else {
      return { 
        success: false, 
        passed, 
        total: examples.length, 
        failedTestCase 
      };
    }
  } catch (err) {
    return { success: false, error: err.toString() };
  }
};
