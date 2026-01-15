# Add task filtering functionality

## Description

Users should be able to filter tasks by status (all, active, completed) and optionally by priority.

## Expected Behavior

- Add filter buttons or dropdown: "All", "Active", "Completed"
- Optionally add priority filter: "All", "Low", "Medium", "High"
- Filtered tasks should be displayed in the task list
- Active filter should be visually indicated

## Implementation Questions

- Should filters be combined (e.g., "Active + High priority")?
- Where should the filter UI be placed? (Above task list, in header, sidebar?)
- Should filter state persist across page reloads?
- Should we use URL query parameters for shareable filtered views?

## Additional Context

This feature requires:
1. UI design decisions (where to place filters, how they look)
2. State management (where to store filter state)
3. Filtering logic implementation

Multiple valid approaches exist.
