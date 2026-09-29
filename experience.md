---
title: Experience
permalink: /experience/
---

{% for g in site.data.experience %}
<section class="xp-group">
  <h2>{{ g.group }}</h2>
  <ul class="entry-list">
    {% for x in g.items %}
    {% include xp_entry.html x=x %}
    {% endfor %}
  </ul>
</section>
{% endfor %}
