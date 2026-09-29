---
title: About
permalink: /about/
dock_portrait: true
---

<div class="about-intro">
<div class="prose" markdown="1">

I am a Computer Science graduate student at the [University of Arizona](https://www.cs.arizona.edu/), working with [Mihai Surdeanu](https://mihaisurdeanu.github.io/) and [Ellen Riloff](https://www2.cs.arizona.edu/~riloff/). My research focuses on measuring the capabilities, reliability, and faithfulness of AI systems, while finding ways to make them better collaborators and assistants.

My research journey began as an undergraduate, driven by both the potential and the failures of LLMs, particularly hallucinations. With [Steven Bethard](https://bethard.github.io/), I worked on authorship-attribution approaches to machine-generated text detection; with [Mihai Surdeanu](https://mihaisurdeanu.github.io/) and [Eduardo Blanco](https://eduardoblanco.github.io/), I explored the limits of LLM reasoning in [non-linear debate settings](https://aclanthology.org/2025.findings-emnlp.1159/).

More recently, I’ve been thinking about personal assistant agents: how we should measure their productivity, how they can improve over time, and how human-agent interaction can move beyond the traditional chat interface.

</div>
<div class="portrait-slot about-photo"><div class="portrait">{% include photo_stack.html %}</div></div>
</div>

<div class="about-cols">
<section class="sub">
  <h2>Education</h2>
  <ul class="entry-list">
    {% for e in site.data.about.education %}
    {% include xp_entry.html x=e %}
    {% endfor %}
  </ul>
</section>

<section class="sub">
  <h2>Interests</h2>
  <ul class="entry-list interests">
    {% for g in site.data.about.interests %}
    <li class="entry">
      <div>
        <h3>{{ g.group }}</h3>
        <p class="blurb">{% for it in g.items %}{% if it.url %}<a href="{{ it.url }}" target="_blank" rel="noopener">{{ it.label }}</a>{% else %}{{ it.label | default: it }}{% endif %}{% unless forloop.last %} · {% endunless %}{% endfor %}</p>
      </div>
    </li>
    {% endfor %}
  </ul>
</section>
</div>
