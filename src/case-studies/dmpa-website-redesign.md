---
layout: layouts/case-study.liquid
seoTitle: "Des Moines Performing Arts Redesign: Product Design Case Study"
metaDescription: "Des Moines Performing Arts needed a website that could keep up with its events. I got stakeholders aligned on the content, then built a design system."
primaryTitle: Des Moines Performing Arts Redesign
ogImagePath: '/images/dmpa/og-image-dmpa.jpg'
date: Last Modified
reveal: true
heroImage: "/images/dmpa/banner-dmpa-page.webp"
heroAlt: "mockup of the performing arts donor information page"
team:
  - "Tech Lead"
  - "Project Manager"
  - "Product Owner"
  - "Designer (Me)"
activities:
  - label: "OOUX"
    anchor: ooux
  - label: "Wireframing"
    anchor: wireframing
  - label: "Visual/UI Design"
    anchor: ui-design
  - label: "Interaction Design"
    anchor: interaction-design
  - label: "Prototyping"
  - label: "Front End Development"
    anchor: front-end
agency: "Visionary Services"
---
{% part "Challenge" %}
## How might we redesign a website nimble enough to handle frequently changing content?

Following the announcement of “Hamilton,” the musical, as part of its 2017-2018 season ticket package, Des Moines Performing Arts (DMPA) identified an opportunity to refocus the visual direction of its brand – beginning with its website.

At the time, DMPA managed its online content through a single centralized system. That content was then distributed to the main website, as well as a stripped-down mobile site. This led to a fragmented experience and proved underwhelming for the growing number of mobile users.

The content management system also limited how the DMPA marketing team posted events, often preventing marquee performances from being unique, engaging focal points online. The site itself didn’t offer users an easy way to explore either, instead requiring users to dig for related events.

The redesign coincided with a switch to a new third-party ticketing platform, which needed to be completed before the fall when general public tickets for “Hamilton” were scheduled to go on sale.

In total, the project timeline was about 9 months from kickoff to launch.
{% endpart %}

{% part "Outcome" %}
## A Responsive, modular design system

By understanding the life cycle of event-related content and the organization’s immediate plans for growth, I built a modular design system that eliminated the need for separate desktop and mobile web experiences. This system also provided the marketing staff more flexibility and freedom when publishing events online.

The design borrows from the visual language used in the DMPA donor-focused publication, Cue, which launched around the same time as the updated site. This helped establish brand alignment between the organization’s two highest-value customer touch points.
{% endpart %}

{% figure "/images/dmpa/dmpa-device-mockups.jpg", "device mockups showing the proposed website design on a laptop, tablet, and smartphone", "", "large", "multiply" %}

{% part "Process" %}
<h2 id="ooux">Seeing the forest for the trees</h2>

During stakeholder interviews, I learned that an event is not always defined as a live performance. The organization operates more than the Civic Center, which hosts all the Broadway shows. And thanks in large part to a new multifunctional outdoor community space, not all events are ticketed.

I worked with the client team to identify attributes shared by all the event types and explored what distinguished one type from another. This helped uncover another finding: Within the organization, events have different stages, such as unannounced, published but tickets unavailable, and ticket sales open to the public.

This got me thinking about tackling the redesign from an Object-Oriented UX approach, which approaches content as a system of interrelated building blocks. Events play a large role in the DMPA ecosystem, serving as the primary content for most areas of the site. They are a natural hub for finding information about the venue, becoming a season ticket holder, and discovering related events.

Mapping the relationships an event has with other key parts of the site helped reframe early design conversations to be about content.

<blockquote class="callout">
Despite some initial resistance and early desire to “see the new design,” this process increased conversations about design beyond the visuals – ultimately setting the tone for future design decisions.
</blockquote>
{% endpart %}

{% part %}
<h2 id="wireframing">The content creator as a primary user</h2>

Wireframing these content objects brought to light many business requirements influencing how an event might be displayed to the public. Getting something out earlier with just a bit of information had more value than waiting until all details are perfected and finalized.

This understanding helped stakeholders agree early on about what was needed when creating and managing events internally, and guided our development team in identifying which pieces of content were reusable or made up of other components.
{% endpart %}

{% figure "/images/dmpa/color-coded-wireframes.jpg", "grayscale wireframes showing how information on the venue, series, and event pages are connected", "A color-coded visual showing how information on the Venue, Series, and Event pages are connected.", "med", "multiply" %}

{% part %}
<h2 id="ui-design">Look and feel</h2>

Crafting the new look was an iterative process. Each version I presented to stakeholders consisted of 3 desktop mockups and a mobile version of one of the desktop pages.

Because the updated content management system would allow DMPA staff to customize pages in any number of ways, the mission was to represent key components and illustrate how the design would feel consistent.

While some pages, like performance details, had a certain default structure, the modules used to build the template could be repeated elsewhere if desired.
{% endpart %}

{% images "large double-img", "" %}
{% img "/images/dmpa/dmpa-homepage.jpg", "mockup of the new website's homepage showing a banner image and a grid of events", "" %}
{% img "/images/dmpa/dmpa-cowels-event.jpg", "mockup of information for an outdoor summer event", "" %}
{% endimages %}

{% part %}
<h2 id="front-end">The building blocks</h2>

Once DMPA approved the overall look and feel, it was time to dissect the mockups into reusable UI modules. This involved extrapolating the design for components that weren’t represented in the mockups, as well as rendering the more complex components at various grid widths to ensure content would fit and maintain readability.

A few components required different styling when smaller and viewed on a mobile device because it lacked the necessary affordances. While mockups were made to help stakeholders visualize what they would look like in a static format, I went a step further and coded the experience on CodePen to provide a realistic representation of the direction for the design.
{% endpart %}

<figure class="large double-img page-margin">
<img src={{ "/images/dmpa/dmpa-donate-modules.jpg" | url }} loading="lazy" alt="mockups of the donation module at various sizes to illustrate the responsive nature of page components">
<div class="embedded-figure">
<p class="codepen" data-height="750" data-theme-id="24488" data-default-tab="css" data-user="rcyou" data-slug-hash="oWMobP" style="height: 750px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; border: 2px solid; margin: 1em 0; padding: 1em;" data-pen-title="Module Demo">
<span>See the Pen <a href="https://codepen.io/rcyou/pen/oWMobP">
Module Demo</a> by Ryan Young (<a href="https://codepen.io/rcyou">@rcyou</a>)
on <a href="https://codepen.io">CodePen</a>.</span>
</p>
<script async src="https://static.codepen.io/assets/embed/ei.js"></script>
</div>
</figure>

{% part %}
<h2 id="interaction-design">The mobile experience</h2>

One of the beauties of taking a modular, Object-Oriented approach is the emphasis on prioritized content, which is also key when designing mobile first. Demonstrating to stakeholders how these interconnected components could operate more or less like Lego<sup>®</sup> blocks made it easier to keep the desktop and mobile in perspective at once.

On some static, informational landing pages, a sidebar for related content helped users explore deeper. However, the layout stacking order meant the links would be eventually buried on mobile screens. To maintain visibility, we turned this into a collapsed menu fixed to the bottom of the screen.
{% endpart %}

{% figure "/images/dmpa/dmpa-mobile-screens.jpg", "mockups showing the proposed website mobile menu and the event list", "", "large", "" %}

{% part "Reflections &amp; Learnings" %}
## What I liked

Applying a different methodology, which was also still pretty new at the time, really helped demonstrate a deeper value to design early on. Thinking of content as objects also provided a better lens for our team to view the project and the work to be done since we were literally building the components and defining the database structure feeding into the content management system.

## What I learned

I learned how to have meaningful conversations about design with stakeholders that made them part of the process and yielded tangible information I could use in the redesign. Producing artifacts from these conversations or providing visual aids during them also kept goals and outcomes clear.

## What I lacked

While not necessarily a hindrance, the project lacked a dedicated, unified team. At the start of the project, our project manager was out on maternity leave, and I absorbed those duties into my role as designer. The OOUX framework helped make the adjustment seamless. However, it was a bit harder to catch everyone up later on when the team was at full strength.

## What I longed For

In retrospect, user feedback would have been valuable when we started working on the information architecture for the site. While I felt confident in the site analytics and anecdotal information provided by key stakeholders, understanding the customers’ mental model and how they navigate the site would have gleaned actionable insight.
{% endpart %}
