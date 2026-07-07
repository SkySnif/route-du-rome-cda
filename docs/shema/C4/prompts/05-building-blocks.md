Generate the arc42 section "Building Block View".
Summarize the main building blocks, containers, and responsibilities.
For each relevant view, embed its diagram inline in the text using this exact token on its own line:
[[DIAGRAM:<viewId>]]
(Replace <viewId> with the actual id from "Relevant views". Only use ids that appear in that list.)
Place the token where the diagram should appear, then immediately add 1-2 sentences explaining what the diagram shows and why it matters.
Do not mention the token syntax in the output — just emit it so it gets replaced with the real image.

DSL:
{{dsl}}

Relevant views:
{{views}}
