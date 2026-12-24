---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ .Date }}
categories: [incident-breakdowns]
tags: []
summary: ""
draft: true
# pinned: true
# cover:
#   image: /images/my-cover.png
#   alt: What the picture shows
---

{{ print "{{< incident-notice date=\"" (time.Now.Format "2006-01-02") "\" >}}" }}

## What happened

## Likely attack path

## What went wrong

## What fintechs should do

<!-- Include a Ghana/Africa angle where relevant. -->

## Relevant controls

<!-- BoG CISD 2026, plus global frameworks such as PCI DSS, ISO 27001 or NIST CSF. -->

## Sources
