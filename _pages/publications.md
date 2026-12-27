---
layout: faculty
title: Research
permalink: /publications/
excerpt: "Sumin Kang’s publications and software for optimization, including LattiVO and ScaledCutNBD."
# Shared 3D view of LattiVO's first integer programming example.
lattivo_example: "https://lattivo.github.io/#eyJ2IjoxLCJzdGF0ZSI6eyJ0aXRsZSI6IkludGVnZXIgcHJvZ3JhbW1pbmciLCJzZW5zZSI6Im1heCIsIm9iaiI6IjN4ICsgNXkiLCJyb3dzIjpbeyJzIjoiMnggKyB5IOKJpCAxMyIsIm9uIjp0cnVlLCJjb2xvciI6MH0seyJzIjoieCArIDN5IOKJpCAxNyIsIm9uIjp0cnVlLCJjb2xvciI6MX0seyJzIjoi4oiSeCArIHkg4omkIDIiLCJvbiI6dHJ1ZSwiY29sb3IiOjJ9XSwidHlwZXMiOlsiWisiLCJaKyJdLCJjdXQiOiJ4ICsgeSDiiaQgOCIsImFwcGx5IjpmYWxzZX0sIm9yYml0Ijp7ImF6IjowLjU4LCJ0aWx0IjoxLjA3LCJ6b29tIjoxLCJkeCI6MCwiZHkiOjB9LCJwYW5lbCI6bnVsbH0"
---
## Journal Articles

### [Distributionally risk-receptive and robust multistage stochastic integer programs and interdiction models](https://doi.org/10.1007/s10107-024-02192-y){:target="_blank" rel="noopener noreferrer"}

<span class="author-name">S. Kang</span> and M. Bansal<br>
*Mathematical Programming* 220(1–2), 93–136, 2026

### [Distributionally risk-receptive and risk-averse network interdiction problems with general ambiguity set](https://doi.org/10.1002/net.22114){:target="_blank" rel="noopener noreferrer"}

<span class="author-name">S. Kang</span> and M. Bansal<br>
*Networks* 81(1), 3–22, 2023

## Manuscripts in Revision

### Bi-parameterized two-stage stochastic mixed integer programs: applications to decision dependent uncertainty

<span class="author-name">S. Kang</span> and M. Bansal<br>
*INFORMS Journal on Computing* · Minor revision<br>
[Preprint on arXiv](https://arxiv.org/abs/2501.01081){:target="_blank" rel="noopener noreferrer"}

### Benders decomposition with scaled cuts for multistage stochastic mixed-integer programs

W. Romeijnders, N. van der Laan, and <span class="author-name">S. Kang</span><br>
*SIAM Journal on Optimization* · Minor revision<br>
[Software: ScaledCutNBD](#scaledcutnbd)

## Working Paper

### Partial convexifications for two-stage stochastic mixed-integer programs

<span class="author-name">S. Kang</span> and W. Romeijnders

## Publications Before Doctoral Studies

### A closed loop based facility layout design using a cuckoo search algorithm

<span class="author-name">S. Kang</span>, M. Kim, and J. Chae<br>
*Expert Systems with Applications* 93, 322–335, 2018

### Harmony search for the layout design of an unequal area facility

<span class="author-name">S. Kang</span> and J. Chae<br>
*Expert Systems with Applications* 79, 269–281, 2017

## Software & Tools
{: #software-tools}

I am passionate about turning theoretical ideas into practical tools and building software that makes optimization more intuitive and fun!
{: .software-intro}

<article class="software-item">
{% include software-figure.html id="lattivo" title="LattiVO: Integrality gap" label="Enlarge figure" preview="lattivo-example.svg" alt="LattiVO example with an integer optimum of 32 and an LP relaxation bound of 171/5." %}
<div markdown="1">
### LattiVO

LattiVO is an interactive tool for **visualizing integer programs** in 2D and 3D. You can explore the integrality gap and experiment with valid inequalities to see how they tighten the LP relaxation.

[Try the 3D example]({{ page.lattivo_example }}){:target="_blank" rel="noopener noreferrer"}
</div>
</article>

<article class="software-item" id="scaledcutnbd">
{% include software-figure.html id="bound" title="Simple integer recourse" label="View with formulas" preview="scaledcutnbd-legend.svg" detail="scaledcutnbd-math.svg" alt="The scaled-cut bound follows the stepped expected recourse function more closely than the Lagrangian bound." %}
<div markdown="1">
### ScaledCutNBD
{: #scaledcutnbd-title}

ScaledCutNBD is a Julia package for solving multistage stochastic mixed-integer programs. It implements a nested Benders decomposition algorithm with **scaled cuts**, which generalize Lagrangian cuts.

[View on GitHub](https://github.com/suminK/ScaledCutNBD){:target="_blank" rel="noopener noreferrer"} · [Related paper](#benders-decomposition-with-scaled-cuts-for-multistage-stochastic-mixed-integer-programs)
</div>
</article>

<script>
  {% include lattivo-cut.js %}

  document.querySelectorAll('.figure-preview').forEach(preview => {
    const detail = document.getElementById(preview.getAttribute('aria-controls'));
    if (!detail || !detail.showModal) return;
    preview.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      detail.showModal();
      if (detail.id === 'lattivo-detail') playLattivoCut(detail);
    });
    detail.addEventListener('click', event => {
      if (event.target === detail) detail.close();
    });
  });
</script>
