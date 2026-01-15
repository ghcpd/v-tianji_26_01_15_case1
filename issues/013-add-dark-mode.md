# Add dark mode support

## Description

Many users prefer dark mode. We should add a theme toggle that allows users to switch between light and dark themes.

## Expected Behavior

- Add a theme toggle button (could be in header or settings)
- Toggle between light and dark color schemes
- Theme preference should persist (localStorage)
- All UI elements should adapt to the selected theme

## Implementation Approach

This will require:
- Defining a dark color palette
- Using CSS variables or a theme context
- Updating all component styles
- Adding the toggle UI

## Additional Context

The implementation requires updating styles across multiple components. We should ensure good contrast ratios in both themes for accessibility.
