'use client';

import { useState } from 'react';

export default function Home() {
  const [filterResult, setFilterResult] = useState<string>('');
  const [mapResult, setMapResult] = useState<string>('');
  const [reduceResult, setReduceResult] = useState<string>('');
  const [customInput, setCustomInput] = useState<string>('');
  const [customResult, setCustomResult] = useState<string>('');

  const runFilterDemo = () => {
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const evenNumbers = numbers.filter(n => n % 2 === 0);
    setFilterResult(`Input: [${numbers.join(', ')}]\nOutput: [${evenNumbers.join(', ')}]`);
  };

  const runMapDemo = () => {
    const numbers = [1, 2, 3, 4, 5];
    const squared = numbers.map(n => n * n);
    setMapResult(`Input: [${numbers.join(', ')}]\nOutput: [${squared.join(', ')}]`);
  };

  const runReduceDemo = () => {
    const numbers = [1, 2, 3, 4, 5];
    const sum = numbers.reduce((acc, curr) => acc + curr, 0);
    setReduceResult(`Input: [${numbers.join(', ')}]\nSum: ${sum}`);
  };

  const runCustomDemo = () => {
    try {
      const numbers = customInput.split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n));
      if (numbers.length === 0) {
        setCustomResult('Please enter valid numbers separated by commas');
        return;
      }

      const filtered = numbers.filter(n => n > 5);
      const doubled = filtered.map(n => n * 2);
      const sum = doubled.reduce((acc, curr) => acc + curr, 0);

      setCustomResult(
        `Original: [${numbers.join(', ')}]\n` +
        `Filtered (> 5): [${filtered.join(', ')}]\n` +
        `Doubled: [${doubled.join(', ')}]\n` +
        `Sum: ${sum}`
      );
    } catch (err) {
      setCustomResult('Error processing input');
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>☕ Java Stream API</h1>
        <p>Interactive Guide to Stream Operations</p>
      </div>

      <div className="info-section">
        <h3>What is Java Stream API?</h3>
        <p style={{ marginBottom: '15px' }}>
          Java Stream API (introduced in Java 8) provides a functional approach to process collections of objects.
          It enables declarative programming with operations like filter, map, and reduce.
        </p>
        <ul>
          <li><strong>Filter:</strong> Select elements based on a condition</li>
          <li><strong>Map:</strong> Transform each element</li>
          <li><strong>Reduce:</strong> Combine elements into a single result</li>
          <li><strong>Collect:</strong> Accumulate elements into a collection</li>
          <li><strong>Sorted:</strong> Sort elements</li>
          <li><strong>Distinct:</strong> Remove duplicates</li>
        </ul>
      </div>

      <div className="demo-grid">
        <div className="demo-card">
          <h2>1. Filter Operation</h2>
          <p>Select elements that match a condition (e.g., even numbers)</p>
          <div className="code-block">
            <span className="comment">// Java Code</span><br />
            List&lt;Integer&gt; numbers = Arrays.asList(1,2,3,4,5,6,7,8,9,10);<br />
            List&lt;Integer&gt; evenNumbers = numbers<span className="method">.stream</span>()<br />
            &nbsp;&nbsp;.<span className="method">filter</span>(n -&gt; n % 2 == 0)<br />
            &nbsp;&nbsp;.<span className="method">collect</span>(Collectors.toList());
          </div>
          <button className="button" onClick={runFilterDemo}>
            Run Filter Demo
          </button>
          {filterResult && (
            <div className="result">
              <div className="result-title">Result:</div>
              <div className="result-content">{filterResult}</div>
            </div>
          )}
        </div>

        <div className="demo-card">
          <h2>2. Map Operation</h2>
          <p>Transform each element (e.g., square numbers)</p>
          <div className="code-block">
            <span className="comment">// Java Code</span><br />
            List&lt;Integer&gt; numbers = Arrays.asList(1,2,3,4,5);<br />
            List&lt;Integer&gt; squared = numbers<span className="method">.stream</span>()<br />
            &nbsp;&nbsp;.<span className="method">map</span>(n -&gt; n * n)<br />
            &nbsp;&nbsp;.<span className="method">collect</span>(Collectors.toList());
          </div>
          <button className="button" onClick={runMapDemo}>
            Run Map Demo
          </button>
          {mapResult && (
            <div className="result">
              <div className="result-title">Result:</div>
              <div className="result-content">{mapResult}</div>
            </div>
          )}
        </div>

        <div className="demo-card">
          <h2>3. Reduce Operation</h2>
          <p>Combine elements into a single result (e.g., sum)</p>
          <div className="code-block">
            <span className="comment">// Java Code</span><br />
            List&lt;Integer&gt; numbers = Arrays.asList(1,2,3,4,5);<br />
            <span className="keyword">int</span> sum = numbers<span className="method">.stream</span>()<br />
            &nbsp;&nbsp;.<span className="method">reduce</span>(0, (a, b) -&gt; a + b);
          </div>
          <button className="button" onClick={runReduceDemo}>
            Run Reduce Demo
          </button>
          {reduceResult && (
            <div className="result">
              <div className="result-title">Result:</div>
              <div className="result-content">{reduceResult}</div>
            </div>
          )}
        </div>

        <div className="demo-card">
          <h2>4. Chained Operations</h2>
          <p>Combine multiple stream operations</p>
          <div className="code-block">
            <span className="comment">// Java Code</span><br />
            <span className="keyword">int</span> result = numbers<span className="method">.stream</span>()<br />
            &nbsp;&nbsp;.<span className="method">filter</span>(n -&gt; n &gt; 5)<br />
            &nbsp;&nbsp;.<span className="method">map</span>(n -&gt; n * 2)<br />
            &nbsp;&nbsp;.<span className="method">reduce</span>(0, (a,b) -&gt; a + b);
          </div>
          <div className="input-group">
            <input
              type="text"
              placeholder="Enter numbers (e.g., 1, 3, 6, 8, 10)"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
            />
          </div>
          <button className="button" onClick={runCustomDemo}>
            Run Custom Demo
          </button>
          {customResult && (
            <div className="result">
              <div className="result-title">Result:</div>
              <div className="result-content" style={{ whiteSpace: 'pre-line' }}>
                {customResult}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="info-section">
        <h3>Common Stream Operations</h3>
        <div className="code-block">
          <span className="comment">// Creating Streams</span><br />
          Stream&lt;String&gt; stream = list<span className="method">.stream</span>();<br />
          Stream&lt;String&gt; parallelStream = list<span className="method">.parallelStream</span>();<br />
          <br />
          <span className="comment">// Intermediate Operations (return Stream)</span><br />
          .<span className="method">filter</span>(predicate)&nbsp;&nbsp;<span className="comment">// Filter elements</span><br />
          .<span className="method">map</span>(function)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="comment">// Transform elements</span><br />
          .<span className="method">flatMap</span>(function)&nbsp;&nbsp;<span className="comment">// Flatten nested streams</span><br />
          .<span className="method">distinct</span>()&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="comment">// Remove duplicates</span><br />
          .<span className="method">sorted</span>()&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="comment">// Sort elements</span><br />
          .<span className="method">limit</span>(n)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="comment">// Take first n elements</span><br />
          .<span className="method">skip</span>(n)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="comment">// Skip first n elements</span><br />
          <br />
          <span className="comment">// Terminal Operations (trigger processing)</span><br />
          .<span className="method">collect</span>(Collectors.toList())&nbsp;&nbsp;<span className="comment">// Collect to list</span><br />
          .<span className="method">forEach</span>(action)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="comment">// Perform action</span><br />
          .<span className="method">reduce</span>(identity, accumulator)&nbsp;&nbsp;<span className="comment">// Reduce to single value</span><br />
          .<span className="method">count</span>()&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="comment">// Count elements</span><br />
          .<span className="method">anyMatch</span>(predicate)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="comment">// Check if any match</span><br />
          .<span className="method">allMatch</span>(predicate)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="comment">// Check if all match</span><br />
          .<span className="method">findFirst</span>()&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="comment">// Get first element</span>
        </div>
      </div>

      <div className="info-section">
        <h3>Real-World Example</h3>
        <div className="code-block">
          <span className="comment">// Find top 3 highest salaries of employees in IT department</span><br />
          List&lt;Employee&gt; topEarners = employees<span className="method">.stream</span>()<br />
          &nbsp;&nbsp;.<span className="method">filter</span>(emp -&gt; <span className="string">"IT"</span>.equals(emp.getDepartment()))<br />
          &nbsp;&nbsp;.<span className="method">sorted</span>(Comparator.comparing(Employee::getSalary).reversed())<br />
          &nbsp;&nbsp;.<span className="method">limit</span>(3)<br />
          &nbsp;&nbsp;.<span className="method">collect</span>(Collectors.toList());
        </div>
      </div>
    </div>
  );
}
