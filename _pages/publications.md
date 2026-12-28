---
layout: page
permalink: /publications/
ref: publications
title: Publications
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

{% include bib_search.liquid %}

<div class="publications">

{% bibliography --query @*[journal!=preprint]* %}

<h2 class="pub-section" id="preprints">Preprints</h2>

{% bibliography --query @*[journal=preprint]* %}

</div>
