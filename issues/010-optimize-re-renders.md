# Optimize component re-renders

## Description

We should audit the application for unnecessary re-renders and optimize where possible using React.memo, useMemo, or useCallback.

## Current Concerns

- Does TaskList re-render when a single task is toggled?
- Are we creating new function references on every render?
- Could we memoize expensive computations?

## Expected Outcome

- Identify components that re-render unnecessarily
- Apply appropriate optimizations (React.memo, useMemo, useCallback)
- Verify improvements with React DevTools Profiler
- Ensure optimizations don't introduce bugs

## Additional Context

Performance optimization is important, but we should measure first before optimizing. We want to:
1. Use React DevTools to identify actual performance issues
2. Apply optimizations only where needed (premature optimization is bad)
3. Make sure we understand why we're optimizing

Some questions to consider: Are there actual performance issues? Is optimization needed at this scale?
