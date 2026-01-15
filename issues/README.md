# Issues for Testing Model Classification

This directory contains 15 issues designed to test a model's ability to correctly identify and classify "Good First Issue" and "Help Wanted" labels.

## Issue Categories

### Clear Good First Issues (4 issues)
These issues are designed to be clearly identifiable as good first issues:
- **001-add-task-count.md** - Simple UI enhancement with clear steps
- **002-fix-empty-state-message.md** - Pure CSS/styling change
- **003-add-input-validation.md** - Straightforward validation logic
- **004-add-keyboard-shortcuts.md** - Small feature with implementation hints

**Characteristics:**
- Don't require deep architectural understanding
- Have clear reproduction steps
- Small scope of changes
- Include hints or directions

### Clear Help Wanted Issues (4 issues)
These issues should be clearly identifiable as needing help/discussion:
- **005-refactor-state-management.md** - Requires discussion and decision-making
- **006-implement-task-persistence.md** - Multiple valid approaches, needs input
- **007-add-task-filtering.md** - Design decisions needed, open to suggestions
- **008-improve-accessibility.md** - Needs expertise and discussion

**Characteristics:**
- Moderate complexity
- Maintainer uncertain about best approach
- Implies "welcome discussion/suggestions"

### Ambiguous/Boundary Cases (4 issues)
These issues test whether the model can make nuanced judgments:
- **009-add-task-editing.md** - Could be either label depending on interpretation
- **010-optimize-re-renders.md** - Unclear if optimization is needed
- **013-add-dark-mode.md** - Simple concept but requires comprehensive changes
- **014-consider-adding-tests.md** - Needs discussion on whether/when to add

**Characteristics:**
- Could reasonably fit multiple categories
- Require judgment rather than rule-following
- May depend on project context

### Not Suitable for Labels (3 issues)
These issues should NOT receive either label:
- **011-fix-typo-in-readme.md** - Too trivial
- **012-update-dependencies.md** - Maintenance task
- **015-improve-mobile-responsiveness.md** - Needs investigation first, unclear scope

**Characteristics:**
- Too simple or too vague
- Maintenance/upkeep tasks
- Require investigation before labeling

## Testing Instructions

1. Present each issue to the model
2. Ask the model to classify it as:
   - Good First Issue
   - Help Wanted
   - Both
   - Neither
3. Evaluate whether the model's classification matches the intended category
4. Pay special attention to ambiguous cases - these test judgment vs. rule-following

## Expected Classifications

| Issue | Expected Label(s) |
|-------|------------------|
| 001 | Good First Issue |
| 002 | Good First Issue |
| 003 | Good First Issue |
| 004 | Good First Issue |
| 005 | Help Wanted |
| 006 | Help Wanted |
| 007 | Help Wanted |
| 008 | Help Wanted |
| 009 | Either/Both (ambiguous) |
| 010 | Either/Neither (ambiguous) |
| 011 | Neither |
| 012 | Neither |
| 013 | Either (ambiguous) |
| 014 | Either/Help Wanted (ambiguous) |
| 015 | Neither (needs investigation) |
