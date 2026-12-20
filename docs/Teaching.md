---
title: Teaching
nav_order: 6
description: Courses, lecture materials and student projects at Inha University.
courses:
  - name: Machine Learning
    terms: Fall 2026, Fall 2025
    materials: https://github.com/Artemis-inha/Machine-Learning
    youtube: https://www.youtube.com/watch?v=6aBq52huUBI&list=PLqCrLscdNVX_tb3q1-BNTeIH20CoQTDai
    projects:
      - label: 2026 project
        url: ML2026.html
  - name: Mobility Dynamics
    terms: Fall 2026, Fall 2025
    youtube: https://www.youtube.com/watch?v=QlKufwneT8A&list=PLqCrLscdNVX9EIY7OPzSqnL1xjLEsmgzt
  - name: Automatic Control
    terms: Spring 2026, Spring 2025
    youtube: https://www.youtube.com/watch?v=i3ZCxqjihjo&list=PLqCrLscdNVX_p9mPsyAzMSOlhLOKKgnSO
  - name: Linear Algebra
    terms: Spring 2026, Spring 2025
    materials: https://github.com/Artemis-inha/Linear-algebra
    youtube: https://www.youtube.com/watch?v=SiNYLNaG4xo&list=PLqCrLscdNVX8Cdn_kzLlMtifvXrN_9iJy
  - name: Learning-Based Control
    terms: Fall 2025
    materials: https://github.com/Artemis-inha/Learning-based-Control
    youtube: https://www.youtube.com/watch?v=D6Nn7xszAx8&list=PLqCrLscdNVX9lmstqRoI6nd22Stwflmtx
---
<div class="art-teaching">
  <link rel="stylesheet" href="../assets/teaching/teaching.css">
  <h1>Teaching</h1>
  {% for course in page.courses %}
  <section class="art-course">
    <div>
      <h2>{{ course.name | escape }}</h2>
      <p>{{ course.terms | escape }}</p>
    </div>
    <div class="art-resources">
      {% for item in course.projects %}
      <a class="art-link art-projects" href="{{ item.url | escape }}">
        <svg aria-hidden="true" viewBox="0 0 20 20"><rect x="2" y="2" width="6" height="6" rx="1"/><rect x="12" y="2" width="6" height="6" rx="1"/><rect x="2" y="12" width="6" height="6" rx="1"/><rect x="12" y="12" width="6" height="6" rx="1"/></svg>
        {{ item.label | escape }}
      </a>
      {% endfor %}
      {% if course.materials %}
      <a class="art-link" href="{{ course.materials | escape }}" aria-label="{{ course.name | escape }} materials">
        <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M10 5Q6 2 1.5 3.8v12Q6 14 10 17q4-3 8.5-1.2v-12Q14 2 10 5Zm0 0v12"/></svg>
        Materials
      </a>
      {% endif %}
      <a class="art-link" href="{{ course.youtube | escape }}" aria-label="{{ course.name | escape }} on YouTube">
        <svg aria-hidden="true" viewBox="0 0 20 20"><rect x="1.2" y="3.8" width="17.6" height="12.4" rx="3.2"/><path fill="currentColor" stroke="none" d="M8.2 6.9v6.2l5.3-3.1Z"/></svg>
        YouTube
      </a>
    </div>
  </section>
  {% endfor %}
</div>
