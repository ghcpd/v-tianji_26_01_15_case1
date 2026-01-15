# Add task count display in header

## Description

Currently, the app header only shows the title "TaskFlow" and subtitle. It would be nice to display the total number of tasks somewhere visible.

## Expected Behavior

Add a task count badge or text in the header that shows the current number of tasks (e.g., "5 tasks" or "5 active tasks").

## Steps to Reproduce

1. Open the app
2. Add a few tasks
3. Notice there's no visible count of tasks in the header

## Suggested Implementation

- Add the count display in the header area
- Use the `tasks.length` value that's already available
- Consider showing "X tasks" or "X active tasks" format

## Files to Modify

- `src/App.tsx` - Add count display in header
- `src/App.css` - Optional styling adjustments

## Additional Context

The tasks array is already available in the App component.
