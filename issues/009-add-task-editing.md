# Add ability to edit existing tasks

## Description

Currently, users can only add and delete tasks, but cannot edit them. We should add the ability to edit task title, description, and priority.

## Expected Behavior

- Users should be able to click on a task (or an edit button) to enter edit mode
- In edit mode, the task should show input fields instead of static text
- Users can save changes or cancel editing
- The UI should clearly indicate when a task is being edited

## Implementation Considerations

- Should editing be inline or in a modal/dialog?
- How do we handle the edit state? (local state in TaskItem, or lift it up?)
- Should we prevent editing of completed tasks?
- Do we need optimistic updates or should changes be immediate?

## Additional Context

This feature touches multiple components and requires some design decisions. There are different UX patterns we could follow (inline editing, modal, expandable form, etc.).
