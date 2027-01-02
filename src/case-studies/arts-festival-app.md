---
layout: layouts/case-study.liquid
seoTitle: "Arts Festival App: Product Design Case Study"
metaDescription: Making it easier for festival goers to keep track of artists they’ve seen & the ones they want to follow.
primaryTitle: Arts Festival Mobile App
ogImagePath: '/images/arts-fest/og-image-festival.jpg'
date: Last Modified
heroImage: "/images/arts-fest/banner-arts-3phones.webp"
heroAlt: "mockups of the app showing an empty state, a list of visual artists, and an abstract artist's profile"
activities:
  - label: "Design Thinking"
    anchor: design-thinking
  - label: "User Research"
    anchor: user-research
  - label: "Wireframing"
    anchor: wireframing
  - label: "UI Design"
    anchor: ui-design
  - label: "Prototyping"
    anchor: prototyping
agency: "Visionary Services"
---
{% part "Problem" %}
## How might we help festival goers remember the artists they liked?

Each year, Des Moines Arts Festival staff members receive dozens of calls and emails from people looking for help recalling a particular artist from the festival. Often it is one from the most recent event. But sometimes, the artist is from a festival many years back.

Approximately 180 artists set up their tents downtown in late June. Their names, as well as contact info and images of their work, are published on the festival website as part of a searchable database organized by year that dates back to 2009. This has helped, but people continue to reach out.
{% endpart %}

{% part "Research" %}
<h2 id="design-thinking">Unpacking the problem</h2>

Curious to know whether other festivals with similar cachet face this challenge, I emailed a handful of directors and program managers. I received replies from 5 people, 4 of whom said their organization has an artist directory online akin to the Des Moines Arts Festival. In their experience, this directory seems to diminish calls and emails, which tend to be infrequent.

Interestingly, one respondent from a festival production company that organizes more than 20 events said they field calls all year. In fact, this type of ‘detective work’ is one of the more fun aspects of the job.

<blockquote>
I’ve been told that [the website] has been a source of ongoing connections for commissions and additional sales. I also know the majority of [artist] sales are in-person at the show.
<cite>&mdash; Texas festival director</cite>
</blockquote>

While appearing to be not much of an issue for festival staff, I turned my attention to event patrons. I created a survey using Google Forms with 13 questions (11 required) asking people about their experiences at the Des Moines Arts Festival and their reliance on technology while at the event.

In the survey, I specifically asked whether they have encountered a time when they wanted to look up an artist from the festival but couldn’t remember the artist’s name or information.

I posted the link on my social media accounts where I knew I had a localized audience. Over 10 days, 13 people responded.
{% endpart %}

{% images "large double-img", "" %}
{% img "/images/arts-fest/survey-q-remember-artist.jpg", "a survey question asking if someone has experienced a time they wanted to look up an artist from the festival but couldn't remember their info. 77 percent had.", "round-card" %}
{% img "/images/arts-fest/survey-q-check-website.jpg", "pie chart showing 85 percent of people do not check the festival website when at the festival.", "round-card" %}
{% endimages %}

{% part %}
More than 75 percent of respondents said they’d experienced a time at some point after attending the festival they wanted to learn more about an artist but couldn’t remember the artist’s name or info.

Perhaps more fascinating: People reported low levels of phone usage while at the festival outside of calling and text messaging. When people recalled using their phones, taking photos or looking up nearby restaurants were the main activities.

<ul class="callout-list arts-fest-data">
<li data-content="84%">People who said they do not check the festival website on their phone while at the event.</li>
<li data-content="70%">People who said they would use a festival-specific mobile app.</li>
<li data-content="2">Number of people who said they might use a mobile app, but also said they do not typically visit the website on their phone while at the festival.</li>
<li data-content="5">Number of people who said they’ve bought a piece of art from an artist from the festival at some point after the event.</li>
</ul>

Seeing the art, listening to live music, and the general atmosphere stood out as the top 3 highlights for most people attending the festival.
{% endpart %}

{% figure "/images/arts-fest/survey-q-phone-usage.jpg", "a bar chart showing only 2 people frequently or often use their phones at the festival for activities other than calling or texting.", "", "med round-card", "" %}

{% part %}
<h2 id="user-research">Who are we designing for?</h2>

In spite of the limited data, I elected to sketch out the type of user who would benefit most from a solution to this problem. Not only did this allow me to imagine the experience from another vantage point, but this persona also helped me reframe my ideas and decisions as I got deeper into my process.
{% endpart %}

{% figure "/images/arts-fest/arts-fest-persona.jpg", "persona sketch of Lilah, a 36-year-old woman who works in insurance and is always on the lookout for something fun to decorate her home.", "Persona sketch of Lilah, a 36-year-old woman who works in insurance and is always on the lookout for something fun to decorate her home.", "med", "border" %}

{% part %}
Given the survey data, duplicating the content from the festival website did not seem like a sufficient strategy for getting someone like Lilah interested in a dedicated mobile app. The perceived value needs to be greater than the effort required from the user.

This got me thinking about ways our devices could be a proactive resource at events like this without expecting to change people’s behavior. I did some research on location-based services and found potential in a technology many touted would save the retail industry not long ago.
{% endpart %}

{% part "A Solution" %}
## Keeping track of your browsing history, literally

Low energy Bluetooth beacons placed in each artist’s tent seem like a hands-free way mobile app users could enjoy a magically-generated list of all the artists they’d visited at the festival. Later, they could separate their list by marking which artist they liked.

For anyone who spent multiple days at the festival, the list could be organized by the day they attended, and over time, by the year.

A real-time schedule of events or restaurant coupons might entice new users to download the app. But long-term adoption would come from maintaining this personal catalog.
{% endpart %}

{% figure "/images/arts-fest/arts-fest-storyboard.jpg", "an illustration showing how Bluetooth beacons can unintrusively send a signal to a phone", "A storyboard showing how Bluetooth beacons can unintrusively send a signal to a phone.", "med", "multiply" %}

{% part "Process" %}
<h2 id="wireframing">Sketching the interface</h2>

With a concept in mind, I drew out some ideas for a simple app. Because this is meant to help Lilah remember which artists she likes, listing them out front and center seemed the most appropriate for the main screen.

Since Lilah also enjoys going to the concerts during the festival, it made sense to include a master schedule of all the events, so she and her friends can keep track of what’s happening in real time and set up alerts for anything she wants to see.
{% endpart %}

{% figure "/images/arts-fest/arts-fest-sketches.jpg", "sketches of a future app interface", "", "small", "" %}

{% part %}
<h2 id="ui-design">Designing the app experience</h2>

One challenge with the Des Moines Arts Festival is that organizers put together a new brand campaign each year for the festival. However, I started with the look and feel from a past year that aligned with the bold, energetic vibe I associate with the event.
{% endpart %}

{% images "large three-imgs", "" %}
{% img "/images/arts-fest/arts-app-list.jpg", "iphone mockup showing a list of artists", "border" %}
{% img "/images/arts-fest/arts-app-artist.jpg", "iphone mockup showing an artist's profile page", "border" %}
{% img "/images/arts-fest/arts-app-events.jpg", "iphone mockup showing a list of live music acts playing that day", "border" %}
{% endimages %}

<figure id="prototyping" class="med">
<iframe width="100%" height="600" loading="lazy" src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2Fvm4XreU4BOGqz8svwS3ScX%2FArts-Fest-App%3Fnode-id%3D1908%253A3054%26scaling%3Dscale-down%26page-id%3D1908%253A3053%26starting-point-node-id%3D1908%253A3054"></iframe>
</figure>

{% part "Reflections &amp; Learnings" %}
## What I liked

Not only is the Des Moines Arts Festival one of my favorite local events, arts and culture in general lends itself well to bold and playful themes. I really enjoyed mixing and matching colors and riffing on imagery when working on building a cohesive look and feel to the app. Prototyping and putting together all the screens into a realistic experience is also one of my favorite parts of a project.

## What I learned

Although this project focuses on the design, I learned a lot about Bluetooth technology and Near Field Communications. I had to in order to feel confident in proposing the solution I ultimately came up with. While I abide by a ‘no constraints’ mindset, I am a big believer in designers understanding the capabilities of technology in order to more creatively connect the dots between desirability and feasibility.

## What I lacked

I hoped my user questionnaire would have garnered more engagement. While 13 responses is a good number for this small, concepting project, more data needs to be collected from diverse audiences to have a holistic view of user need and desirability. Considerations also need to be made around the business as far as cost in addition to beacon reusability and weatherproofing.

## What I longed For

It would have been fantastic to have a development partner building a proof of concept with me during this process. Despite my research to understand what’s possible, it always helps to get something working – even something as simple as an app that triggers a message or logs the data transmitted when a user is in the proximity of a beacon. Since artist tents are pretty close to each other, I am curious to know how these signals could be parsed when multiple beacons are nearby.
{% endpart %}
