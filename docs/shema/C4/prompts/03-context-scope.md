Generate the arc42 section "Context and Scope".
Describe the external actors, systems, and boundaries shown in context views.
For each relevant view, embed its diagram inline in the text using this exact token on its own line:
[[DIAGRAM:<viewId>]]
(Replace <viewId> with the actual id from "Relevant views". Only use ids that appear in that list.)
Place the token where the diagram should appear, then immediately add 1-2 sentences explaining what it shows.
Do not mention the token syntax in the output — just emit it so it gets replaced with the real image.

DSL:
{{dsl}}

Relevant views:
{{views}}
