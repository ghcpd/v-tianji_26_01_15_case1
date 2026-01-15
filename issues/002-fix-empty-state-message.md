# Improve empty state message styling

## Description

When there are no tasks, the empty state message appears but could be more visually appealing. The current message is plain text that could benefit from better styling.

## Expected Behavior

The empty state should have:
- Better visual hierarchy
- Maybe an icon or illustration
- More engaging copy

## Steps to Reproduce

1. Open the app (or delete all tasks)
2. Observe the empty state message
3. Notice it's quite plain

## Suggested Implementation

- Update the empty state rendering in `TaskList.tsx`
- Add styling in `TaskList.css`
- Consider adding visual elements like icons or emojis
- Improve text sizing and spacing

## Files to Modify

- `src/components/TaskList.tsx` - Update empty state JSX
- `src/components/TaskList.css` - Add styling for empty state

## Additional Context

You can use CSS-only solutions (no need for icon libraries).
