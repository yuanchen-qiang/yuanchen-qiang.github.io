---
layout: default
title: Research
permalink: /research/
materials:
  - file: bsa-2026.pdf
    group: paper
    label: British Sociological Association Annual Conference, 2026
  - file: ialis-2025.pdf
    group: paper
    label: IALIS Conference, 2025
  - file: vietnam.pdf
    group: paper
    label: Vietnam, 2026
  - file: chen-2023-replication.pdf
    group: analysis
    label: Independent replication of Chen et al. (2023)
  - file: case-filtering.ipynb
    group: analysis
    label: Screening Chinese court records in Python
  - file: excel-analysis.xlsx
    group: analysis
    label: Data analysis in Excel
  - file: discussion-01.pdf
    group: discussion
    label: GSA Reading Group · Session 1
  - file: discussion-02.pdf
    group: discussion
    label: GSA Reading Group · Session 2
  - file: discussion-03.pdf
    group: discussion
    label: CUHK-Shenzhen Law Society · Presentation 1
  - file: discussion-04.pdf
    group: discussion
    label: CUHK-Shenzhen Law Society · Presentation 2
  - file: discussion-05.pdf
    group: discussion
    label: CUHK-Shenzhen Law Society · Presentation 3
  - file: discussion-06.pdf
    group: discussion
    label: James D. Fearon (1995), Rationalist Explanations for War
    source: https://doi.org/10.1017/S0020818300033324
  - file: discussion-07.pdf
    group: discussion
    label: The Belt and Road Initiative
  - file: discussion-08.pdf
    group: discussion
    label: Deterrence and Punishment
  - file: discussion-09.pdf
    group: discussion
    label: Getting Ahead in the CCP
---

{% assign paths = site.static_files | map: "path" %}
{% assign papers = "" %}
{% assign analyses = "" %}
{% assign discussions = "" %}
{% assign notebook = "" %}
{% for item in page.materials %}
{% assign preferred = "/files/" | append: item.file %}
{% assign fallback = "/" | append: item.file %}
{% assign path = "" %}
{% if paths contains preferred %}
{% assign path = preferred %}
{% elsif paths contains fallback %}
{% assign path = fallback %}
{% endif %}
{% if path != "" %}
{% assign url = path | relative_url %}
{% assign label = item.label | escape %}
{% if item.file == "case-filtering.ipynb" %}
{% assign notebook = "https://github.com/yuanchen-qiang/yuanchen-qiang.github.io/blob/main" | append: path %}
{% endif %}
{% capture row %}
<li class="research-material">
<h3>{{ label }}</h3>
{% if item.credit %}<p class="material-credit">{{ item.credit | escape }}</p>{% endif %}
{% if item.summary %}<p class="material-summary">{{ item.summary | escape }}</p>{% endif %}
<p class="material-links">{% if item.group == "paper" %}<a href="{{ url }}">Paper (PDF)</a>{% elsif item.group == "discussion" %}<a href="{{ url }}">Slides (PDF)</a>{% if item.source %} · <a href="{{ item.source | escape }}">Original paper</a>{% endif %}{% elsif item.file == "case-filtering.ipynb" %}<a href="{{ notebook }}">View notebook</a> · <a href="{{ url }}" download>Download notebook</a>{% elsif item.file == "excel-analysis.xlsx" %}<a href="{{ url }}" download>Workbook (XLSX)</a>{% else %}<a href="{{ url }}">Report (PDF)</a>{% endif %}</p>
</li>
{% endcapture %}
{% if item.group == "paper" %}
{% assign papers = papers | append: row %}
{% elsif item.group == "analysis" %}
{% assign analyses = analyses | append: row %}
{% elsif item.group == "discussion" %}
{% assign discussions = discussions | append: row %}
{% endif %}
{% endif %}
{% endfor %}

<style>
section h1, section h2, section h3, .research-material h3 { font-style: italic; }
nav[aria-label="Research sections"] { margin: 0 0 1.6rem; line-height: 1.75; }
ul.research-materials { list-style: none; margin: 0 0 1.5rem; padding: 0; }
.research-material + .research-material { margin-top: 1.35rem; }
.research-material h3 { margin: 0 0 .25rem; line-height: 1.4; color: #303538; }
.research-material p { margin: 0; }
.research-material .material-credit { color: #686868; font-size: .83rem; margin-bottom: .4rem; }
.research-material .material-summary { color: #444; margin-bottom: .45rem; }
.research-material .material-links { font-size: .87rem; }
</style>

# Research

<nav aria-label="Research sections">
<a href="#research-assistantships">Research Assistantships</a> · <a href="#work-in-progress">Work in Progress</a>{% if papers != "" %} · <a href="#selected-course-papers">Selected Course Papers</a>{% endif %}{% if analyses != "" %} · <a href="#replication-data">Replication &amp; Data Analysis</a>{% endif %}{% if discussions != "" %} · <a href="#paper-discussions">Paper Discussions</a>{% endif %}
</nav>

<h2 id="research-assistantships">Research Assistantships</h2>

### Judicial Disclosure in China

**Prof. Jongyoon Baik** · Research Assistant<br>
*Department of Global Studies, The Chinese University of Hong Kong, Shenzhen*<br>
June – December 2025 and November 2026 – present

I study why some judgments disappear from China Judgments Online after publication. I compare the texts of removed judgments with government documents and court publications to examine whether official narratives help explain patterns of removal.

### Court Jurisdiction and Environmental Litigation

**Prof. Peng Zhang** · Research Assistant<br>
*Department of Economics, The Chinese University of Hong Kong, Shenzhen*<br>
July – October 2026

I worked on a project examining which courts hear administrative and environmental cases that cross jurisdictional boundaries in China.

- I wrote Python code to identify relevant cases among more than five million records.
- Using court documents and legal reporting, I contributed over 1,000 observations across 11 provincial-level regions to a county-level dataset identifying which courts heard environmental cases at first instance.
- I reviewed research on jurisdictional reforms, audited the data in Stata, and wrote code for staggered and stacked difference-in-differences analyses.

{% if notebook != "" %}
[View the Python notebook]({{ notebook }})
{% endif %}

### Artificial Intelligence and Judicial Decision-Making

**Prof. John Zhuang Liu** · Research Assistant<br>
*Faculty of Law, The University of Hong Kong*<br>
May – July 2026

I reviewed a book manuscript on the use of AI to predict case outcomes and help judges draft decisions. I checked whether the cited studies supported the manuscript’s claims and identified additional sources.

### Social Organizations in China

**Prof. Darcy Yangbo Song** · Research Assistant<br>
*Department of Economics, The Chinese University of Hong Kong, Shenzhen*<br>
February – April 2026

I extracted and checked variables on Chinese social organizations to help build a panel dataset covering 2019–2023.

### Computational Social Science and Empirical Legal Studies

**Prof. Ye Luo** · Research Assistant<br>
*HKU Business School, The University of Hong Kong*<br>
November 2025 – March 2026

I classified the empirical methods used in articles in *The Journal of Law and Economics* and reproduced selected results in Stata. The methods included ordinary and two-stage least squares, difference-in-differences, and regression discontinuity. I also drafted prompts for an AI research agent.

### The Political Economy of Judicial Transparency in China

**Prof. Rachel Stern** · Undergraduate Research Assistant<br>
*School of Law, University of California, Berkeley*<br>
February – May 2025

I traced the history of China Judgments Online through statutes, regulations, government documents, and news reports. I examined the political and economic factors behind the platform’s development and the consequences of making court decisions public.

---

<h2 id="work-in-progress">Work in Progress</h2>

### Does Where We Stand Depend on Where We Sit? A Lab Experiment on National Identification and Political Attitudes of Taiwan Voters

I am conducting a laboratory experiment to test whether national identification has a causal effect on political attitudes and voting behavior among voters in Taiwan.

[Research proposal available upon request](mailto:yuanchenqiang@link.cuhk.edu.cn?subject=Taiwan%20experiment%20proposal)

{% if papers != "" %}

---

<h2 id="selected-course-papers">Selected Course Papers</h2>

<ul class="research-materials">{{ papers }}</ul>
{% endif %}
{% if analyses != "" %}

---

<h2 id="replication-data">Replication &amp; Data Analysis</h2>

<ul class="research-materials">{{ analyses }}</ul>
{% endif %}
{% if discussions != "" %}

---

<h2 id="paper-discussions">Paper Discussions</h2>

These slides are from group presentations in which my classmates and I discussed research by other scholars.

<ul class="research-materials">{{ discussions }}</ul>
{% endif %}

---

[Back to Home]({{ "/" | relative_url }})
