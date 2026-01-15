# Add keyboard shortcut to focus task input

## Description

It would improve usability if users could quickly focus the task title input field using a keyboard shortcut (e.g., pressing '/' or 'n' key).

## Expected Behavior

- When the user presses a specific key (like '/' or 'n'), the task title input should receive focus
- This should work from anywhere in the app (when not already typing in an input)

## Steps to Reproduce

1. Open the app
2. Click somewhere outside the form
3. Try to quickly add a task - you need to click the input field first

## Suggested Implementation

- Add keyboard event listener to detect the shortcut key
- Check that the user is not already typing in another field
- Focus the task title input when the shortcut is pressed
- Clean up event listeners appropriately

## Files to Modify

- `src/components/TaskForm.tsx` - Add keyboard event listener and ref

## Additional Context

You'll need to use `useRef` to get a reference to the input element. Make sure to handle the case where user is already typing in another field.
