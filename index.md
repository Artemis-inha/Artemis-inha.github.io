---
title: Home
layout: home
nav_order: 1
permalink: /
preview_image: /assets/demos/car1.webp
demos:
  - { file: car1, width: 480, height: 270, label: 'Car on a race track' }
  - { file: robot1, width: 300, height: 168, label: 'Robot handling objects on the floor' }
  - { file: robot3, width: 520, height: 293, label: 'Quadrotor flying through a hoop' }
  - { file: robot6, width: 695, height: 412, label: 'Bipedal robot in motion' }
  - { file: robot2, width: 426, height: 240, label: 'Running quadruped' }
  - { file: robot9, width: 426, height: 240, label: 'Wheeled quadruped on a rooftop' }
  - { file: robot5, width: 426, height: 240, label: 'Robot arms cooking shrimp' }
  - { file: robot8, width: 1000, height: 562, label: 'Basketball shooting robot' }
  - { file: robot7, width: 720, height: 405, label: 'Swimming robot' }
  - { file: robot4, width: 426, height: 240, label: 'Humanoid robot in the lab' }
---

# Artemis Lab: ARTificial Embodiment of Motion Intelligence Systems

Prof. Junwoo Jang, Inha University
{: .fs-6}

Our lab focuses on the efficient **modeling and control of robots and intelligent motion systems**. Inspired by the remarkable agility and adaptability of humans and animals in nature, we strive to replicate such athletic movements using AI-driven algorithms. To achieve this, we develop novel techniques based on optimal control theory, machine learning, and probability theory. These techniques are supported by rigorous theoretical foundations and validated through physical experiments on robotic platforms.

[Youtube](https://www.youtube.com/channel/UCF_fnL_JG-Y0Xm9hdpdjSkQ)

<style>
  .lab-demos button {
    display: inline-block;
    width: 360px;
    max-width: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;
    vertical-align: baseline;
    line-height: 0;
  }
  .lab-demos button:focus-visible { outline: 2px solid #7253ed; outline-offset: 2px; }
  .lab-demos video { display: block; width: 100%; height: 100%; object-fit: fill; }
</style>
<p class="lab-demos">
  {% for demo in page.demos %}
  {% assign path = '/assets/demos/' | append: demo.file | relative_url %}
  <button type="button" aria-label="{{ demo.label | escape }}" style="aspect-ratio: {{ demo.width }} / {{ demo.height }}">
    <video muted loop playsinline preload="none" {% if forloop.index > 2 %}loading="lazy"{% endif %}
      width="{{ demo.width }}" height="{{ demo.height }}" poster="{{ path }}.webp"
      data-src="{{ path }}.mp4">{{ demo.label | escape }}</video>
  </button>
  {% endfor %}
</p>
<script defer src="{{ '/assets/js/home-demos.js' | relative_url }}"></script>
