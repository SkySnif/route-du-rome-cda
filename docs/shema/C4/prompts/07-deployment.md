Generate the arc42 section "Deployment View".
Summarize environments, nodes, and deployment relationships from deployment views.
For each relevant view, embed its diagram inline in the text using this exact token on its own line:
[[DIAGRAM:<viewId>]]
(Replace <viewId> with the actual id from "Relevant views". Only use ids that appear in that list.)
Place the token where the diagram should appear, then immediately add 1-2 sentences describing what the deployment shows.
Do not mention the token syntax in the output — just emit it so it gets replaced with the real image.

DSL:
{{dsl}}

Relevant views:
{{views}}
