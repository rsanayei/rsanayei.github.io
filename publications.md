---
title: Publications
permalink: /publications/
lede: 'Also on <a href="https://scholar.google.com/citations?user=sqjeHK4AAAAJ" target="_blank" rel="noopener">Google Scholar</a>.'
---

{% assign by_year = site.data.publications | group_by: "year" | sort: "name" | reverse %}
{% for y in by_year %}
<section class="pub-year">
  <h2 class="mono">{{ y.name }}</h2>
  <ol class="pub-list">
    {% for pub in y.items %}
    <li>
      {% assign href = pub.url | default: pub.links.first.url %}
      <h3>{% if href %}<a href="{{ href }}" target="_blank" rel="noopener">{{ pub.title }}</a>{% else %}{{ pub.title }}{% endif %}</h3>
      <p class="authors">{{ pub.authors }}</p>
      <p class="venue">{{ pub.venue }}</p>
      {% include links.html links=pub.links %}
    </li>
    {% endfor %}
  </ol>
</section>
{% endfor %}
