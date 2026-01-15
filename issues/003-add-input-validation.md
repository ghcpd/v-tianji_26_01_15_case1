# Add input validation for task title

## Description

Currently, users can submit tasks with only whitespace characters. The form should prevent submission of tasks with empty or whitespace-only titles.

## Expected Behavior

- The form should not allow submission if the title is empty or contains only spaces
- Show a visual indicator (like a red border or error message) when validation fails
- The submit button could be disabled when the input is invalid

## Steps to Reproduce

1. Open the app
2. Try to submit the form with only spaces in the title field
3. Notice it still creates a task (or the behavior is inconsistent)

## Suggested Implementation

- Add validation logic in `TaskForm.tsx` before calling `onAdd`
- Check for empty or whitespace-only titles
- Add visual feedback for validation errors
- Consider disabling the submit button when input is invalid

## Files to Modify

- `src/components/TaskForm.tsx` - Add validation logic
- `src/components/TaskForm.css` - Add error state styling

## Additional Context

The form already has `required` attribute, but we should add client-side validation for better UX.
