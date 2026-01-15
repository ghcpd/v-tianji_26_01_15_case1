# Implement localStorage persistence for tasks

## Description

Currently, all tasks are lost when the page is refreshed. We should persist tasks to localStorage so they survive page reloads.

## Expected Behavior

- Tasks should be saved to localStorage whenever they are added, modified, or deleted
- Tasks should be loaded from localStorage when the app initializes
- The implementation should handle edge cases (localStorage unavailable, corrupted data, etc.)

## Implementation Considerations

- Where should the persistence logic live? (App component, custom hook, utility function?)
- Should we debounce writes to localStorage for performance?
- How should we handle data migration if the Task schema changes in the future?
- Should we add error handling for quota exceeded errors?

## Additional Context

This is a common feature but there are several ways to implement it. We want to make sure we choose an approach that:
1. Doesn't impact performance
2. Handles edge cases gracefully
3. Is maintainable
4. Doesn't break if localStorage is unavailable
