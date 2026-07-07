Generate the arc42 section "Runtime View".
Describe key runtime scenarios and interactions shown in dynamic views.
For each relevant view, embed its diagram inline in the text using this exact token on its own line:
[[DIAGRAM:<viewId>]]
(Replace <viewId> with the actual id from "Relevant views". Only use ids that appear in that list.)
Place the token where the diagram should appear, then immediately add 1-2 sentences describing the scenario shown.
Do not mention the token syntax in the output — just emit it so it gets replaced with the real image.

DSL:
{{dsl}}

Relevant views:
{{views}}
