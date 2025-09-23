---
layout: page
title: publications
permalink: /publications/
description: A collection of my research publications and academic work.
nav: true
nav_order: 2
---

<!-- publications.md -->
<div class="publications">
  {% bibliography -f {{ site.scholar.bibliography }} --group_by year --group_order descending %}
</div>
