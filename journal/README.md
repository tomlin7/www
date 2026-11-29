# Journal Format Guide

Drop your `.md` or `.markdown` files directly into this `journal/` directory.

### Recommended File Naming
`YYYY-MM-DD-your-topic-slug.md` (e.g., `2026-11-28-kernel-notes.md`)

### Format (YAML Frontmatter)
```markdown
---
title: Your Title Here
date: 2026-11-28
description: Short summary of what you worked on or learned.
tags: [systems, notes, dev]
---

Write your thoughts, code snippets, and logs here in standard Markdown.
```

### Fallbacks
- If `title` is omitted, it will be extracted from your first `# Heading`, or generated from the filename.
- If `date` is omitted, it will be parsed from the `YYYY-MM-DD` prefix of the filename, or the file creation timestamp.
- If `description` is omitted, the first paragraph will be used as a preview.
- All tags are optional.
