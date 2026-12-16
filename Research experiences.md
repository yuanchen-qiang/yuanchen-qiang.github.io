---
layout: default
title: Research
permalink: /research/
---

# Research

## Work in Progress
---
layout: default
title: Research
permalink: /research/

# Add each paper’s exact title between the quotes when the final PDF is ready.
papers:
  - file: /files/bsa-2026.pdf
    title: ""
    context: "British Sociological Association Annual Conference, 2026"
  - file: /files/ialis-2025.pdf
    title: ""
    context: "IALIS Conference, 2025"
  - file: /files/vietnam.pdf
    title: ""
    context: "Course paper on Vietnam, 2026"

# Copy this entry for each additional group presentation.
# Credit the original paper in citation. List only your teammates in co_presenters.
discussions:
  - file: /files/discussion-01.pdf
    citation: ""
    paper_url: ""
    co_presenters: ""
    my_role: ""
---

{% assign uploads = site.static_files | map: "path" %}
{% capture paper_list %}
{% for paper in page.papers %}
{% if uploads contains paper.file %}

{% if paper.title != "" %}**{{ paper.title | escape }}**<br>{% endif %}{{ paper.context | escape }} · [Paper (PDF)]({{ paper.file | relative_url }})

{% endif %}
{% endfor %}
{% endcapture %}
{% assign paper_list = paper_list | strip %}
{% capture discussion_list %}
{% for talk in page.discussions %}
{% if uploads contains talk.file and talk.citation != "" and talk.co_presenters != "" and talk.my_role != "" %}

**{{ talk.citation | escape }}**<br>
Presented with {{ talk.co_presenters | escape }}. {{ talk.my_role | escape }}<br>
{% if talk.paper_url != "" %}[Original paper]({{ talk.paper_url }}) · {% endif %}[Group slides (PDF)]({{ talk.file | relative_url }})

{% endif %}
{% endfor %}
{% endcapture %}
{% assign discussion_list = discussion_list | strip %}

# Research

[Research Assistantships](#research-assistantships) · [Work in Progress](#work-in-progress){% if paper_list != "" %} · [Selected Course Papers](#selected-course-papers){% endif %} · [Replication & Data Analysis](#replication-data){% if discussion_list != "" %} · [Paper Discussions](#paper-discussions){% endif %}

## Research Assistantships
{: #research-assistantships}

### Judicial Disclosure in China

**Prof. Jongyoon Baik** · Research Assistant<br>
*Global Studies, The Chinese University of Hong Kong, Shenzhen*<br>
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

{% if uploads contains "/files/case-filtering.ipynb" %}
[View the Python notebook](https://github.com/yuanchen-qiang/yuanchen-qiang.github.io/blob/main/files/case-filtering.ipynb)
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

## Work in Progress
{: #work-in-progress}

### Does Where We Stand Depend on Where We Sit? A Lab Experiment on National Identification and Political Attitudes of Taiwan Voters

I am conducting a laboratory experiment to test whether national identification has a causal effect on political attitudes and voting behavior among voters in Taiwan.

[Research proposal available upon request](mailto:yuanchenqiang@link.cuhk.edu.cn?subject=Taiwan%20experiment%20proposal)

{% if paper_list != "" %}
---

## Selected Course Papers
{: #selected-course-papers}

{{ paper_list }}

{% endif %}
---

## Replication & Data Analysis
{: #replication-data}

**Chen et al. (2023)** · Independent replication

{% if uploads contains "/files/chen-2023-replication.pdf" %}
[Replication report and code (PDF)]({{ "/files/chen-2023-replication.pdf" | relative_url }})
{% endif %}

{% if uploads contains "/files/case-filtering.ipynb" %}
**Screening court records in Python** · Code sample

This notebook illustrates the screening procedure I used to select cases for Prof. Zhang’s project on court jurisdiction in China.

[View the notebook on GitHub](https://github.com/yuanchen-qiang/yuanchen-qiang.github.io/blob/main/files/case-filtering.ipynb) · [Download the notebook]({{ "/files/case-filtering.ipynb" | relative_url }})
{% endif %}

{% if uploads contains "/files/excel-analysis.xlsx" %}
**Data analysis in Excel** · Course exercise

[Download the workbook (XLSX)]({{ "/files/excel-analysis.xlsx" | relative_url }})
{% endif %}

{% if discussion_list != "" %}
---

## Paper Discussions
{: #paper-discussions}

In these group presentations, my classmates and I discussed research by other scholars. Each entry credits the original authors and describes my contribution to the presentation.

{{ discussion_list }}

{% endif %}
---

[Back to Home]({{ "/" | relative_url }})

---

## Selected Course Papers

---

## Research Assistantships

### Judicial Transparency and Information Disclosure in China

### Judicial Jurisdiction and Environmental Litigation

### Artificial Intelligence and Judicial Decision-Making

### Social Organizations in China

### Computational Social Science and Empirical Legal Studies

### The Political Economy of Judicial Transparency in China

---

[Back to Home](/)
