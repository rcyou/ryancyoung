---
layout: layouts/case-study.liquid
seoTitle: "Bore Planning App: Product Design Case Study"
metaDescription: "Drillers don't always stick to the plan. I talked with crews to learn why, then designed and tested an app that helps them get back on track."
primaryTitle: Embedded Bore Planning App
ogImagePath: '/images/bore/og-image-bore.jpg'
date: Last Modified
heroImage: "/images/bore/banner-bore-device.jpg"
heroAlt: "main app screen on a rugged computer monitor with a gloved finger selecting an import option"
team:
  - "Product Owner"
  - "Tech Lead"
  - "Engineers (6)"
  - "Delivery Lead"
  - "UX Researcher"
  - "UX Designer (Me)"
activities:
  - label: "User Research"
    anchor: user-research
  - label: "Wireframing"
    anchor: wireframing
  - label: "Visual/UI Design"
    anchor: ui-design
  - label: "Icon Design"
  - label: "Interaction Design"
    anchor: interaction-design
  - label: "Prototyping"
  - label: "User Testing"
    anchor: user-testing
---
{% part "Challenge" %}
## How might we help directional drillers get back on plan when they accidentally veer off course?

Horizontal directional drilling (HDD) or directional boring is something you may have  seen but never paid much attention to. It’s a method of installing underground utilities without needing to dig a trench or pathway to place the cables or pipe.

In its simplest form, there are as few as  two crew members – one on the drill rig forcing large rods into the Earth to create a hole, and one out in front with something that looks like a metal detector, which is able to tell where the drill head is underground. This last person is called a locator, and they relay the information about the drill head to the drill operator in order to steer and create the hole.

A global industrial equipment manufacturer wanted to update its proprietary on-rig directional drilling software and include a new feature that alerts and assists operators when the intended trajectory of their drill has changed while it’s moving underground.
{% endpart %}

{% images "large double-img", "Examples of the embedded app interface prior to our work on the project." %}
{% img "/images/bore/boreassist-screen.jpg", "original on-rig interface showing a bore plan, drill head position, and machine-related information", "border" %}
{% img "/images/bore/boreassist-on-rig.jpg", "the original on-rig interface shown on a small digital screen installed on a drill rig", "border" %}
{% endimages %}

{% part %}
This project remains ongoing. However my contributions in the earlier phases came within the first 6 months, approximately. During this time we worked on a 2-week sprint cadence, ending each sprint with a demo of our team’s progress.
{% endpart %}

{% part "Research" %}
## Unpacking the problem

We were first given a wish list of sorts that contained a mix of existing and new software features, including an auto-correct feature aimed at helping drillers get back on their planned path.

In order to learn more about the problem domain, and, more importantly, understand the perceived user value behind these features, we spent the first 2 weeks conducting remote stakeholder interviews. Specifically, we spoke with people on the company's commercialization team who had frequent first-hand experience with customers and an understanding of the software.

Through these conversations we were able to prioritize the features with our client product owner in order to form a high-level backlog for our development team. We also received a demo of the existing software to understand what would be essential to maintain market parity. This kicked off our crash course in directional drilling.
{% endpart %}

{% part %}
## Ideation

While familiarizing ourselves with the industry and the needs of a drilling crew out in the field, I started sketching out ideas for the new interface. Without much knowledge to that point of how a bore plan is created and executed, I began by brainstorming how we could let a drill operator know something significant happened and how they might be able to act on that information.

The existing software allows drill operators to see their plan on a screen mounted on the rig, and a third-party tool helps drillers see where the drill head is at in real time. This got us thinking of how we might merge this information to create an experience similar to turn-by-turn directions in something like Google Maps or Waze.
{% endpart %}

{% figure "/images/bore/bore-ui-sketches.jpg", "very early sketches capturing information that is essential to drillers and how we might indicate when their drill path has changed", "", "small", "border" %}

{% part %}
<h2 id="user-research">User research</h2>

To enhance our knowledge and better understand who would be using this software, my research colleague and I attended a day-long HDD training seminar at a local community college. An extremely eye opening opportunity, we talked to a variety of vendors and introduced ourselves to a couple drill crews who let us ask them questions and get feedback on our early ideas for the auto-correct feature.
{% endpart %}

{% images "large double-img", "" %}
{% img "/images/bore/poc-off-plan.jpg", "an early wireframe we showed to drillers to ask about the likelihood of going off plan", "border" %}
{% img "/images/bore/poc-corrected-plan.jpg", "an early wireframe we showed to drillers to ask about how they get back on plan", "border" %}
{% endimages %}

{% part %}
We learned in these conversations how drillers currently solve the problem of going off plan – sometimes intentionally – and also that large and small crews seemed to operate in significantly different ways when problems arise. Invigorated by these insights, we sought to talk to more crews of varying sizes and work in different soil types.

We were connected with a handful of drillers and foremen from across the country. To keep track of their stories, we created a journey map, similar to a game board, for plotting important information that came up during our conversations. We printed icons on different colored stickers to represent key moments and then wrote in the details from beginning to end. This kept the conversation fluid and showed us where we may need to probe further in real time.
{% endpart %}

{% images "large double-img", "We created Candyland-style journey maps to fill in various plot points as drillers told us about complex &amp; challenging drilling jobs during discovery interviews." %}
{% img "/images/bore/journey-board-nightmare.jpg", "a Candyland-style customer journey map detailing a nightmarish drill job under a large canal", "border" %}
{% img "/images/bore/journey-board-easy.jpg", "a Candyland-style customer journey map completed during an interview with a driller about an easy gas line project", "border" %}
{% endimages %}

{% part "Process" %}
<h2 id="wireframing">Wireframing the interface</h2>

Armed with the context of how drill crews perform their jobs and analyze problems, I began blocking out various screens in Adobe XD. Our client was already adopting Google’s Material Design language for many of its newer apps and websites, so I used the Google guidelines and patterns for a first pass through the key features we were working on.

Our team had access to a rugged PC setup identical to what is mounted on a rig, and I was able to use the touch screen as a second monitor to display the wireframes and grayscale screens so that we could test font size, contrast, target area, and overall layout.

This became a valuable focal point within our team space for facilitating conversations with developers and our stakeholders during sprint demos around expected behavior.
{% endpart %}

{% images "large double-img", "" %}
{% img "/images/bore/bore-mockup-display.jpg", "Grayscale bore plan wireframe on a rugged touchscreen, beside a laptop running the design file", "" %}
{% img "/images/bore/bore-device-test.jpg", "Gloved finger using three round action buttons on a bore plan, on the rugged touchscreen", "" %}
{% endimages %}

{% part %}
<h2 id="interaction-design">The FAB wheel</h2>

As the interface design matured, my research colleague and I thought about how we could make the main view of the plan cross section more actionable. Using what we learned, we talked through the actions a user may want to take when looking at the plan. We further explored how the touch screen could operate as a means of progressive disclosure, and that led us to the FAB (floating action button) wheel.

Depending on the screen or object selected, different actions would be shown to the user. During my time on the project there was only a need for a 2-button and 4-button option. However, I also modeled out how other wheels would look to help my team and other designers who come on to support the project later.

The tricky part came in selecting proper icons so that users were provided the correct affordance for each button. In the beginning, we were nearly spot on, but I made a few iterations over the course of several user testing sessions to make sure each icon was very clear.
{% endpart %}

{% images "large stacked-imgs", "" %}
{% img "/images/bore/FAB-wheel.gif", "Animation of the floating action button wheel on an interactive bore plan", "" %}
{% img "/images/bore/FAB-wheel-examples.jpg", "Button wheel layouts with two, three, five and six options around a center point", "darken" %}
{% endimages %}

{% part %}
## Testing outdoors

Once I got the look and feel to a branded state, I brought the rugged PC home to examine the contrast and readability of the interface on a bright, sunny day. I managed to test the display using its default factory settings, as well as at 100-percent brightness. These tests led me to increase the minimum font size and darken some colors that had already met WCAG standards but were still difficult to see in full sunlight.
{% endpart %}

{% figure "/images/bore/bore-device-outside.jpg", "New bore plan form on the rugged touchscreen, tested outdoors in bright sun", "Creating a new bore plan outside with the screen display at 100 percent brightness.", "med", "" %}

{% part %}
<h2 id="user-testing">Iterative testing with users</h2>

We were able to do in-person tests with a couple local drilling companies, as well as a handful of company employees who work on the manufacturing and testing of drilling equipment. However, we also did remote user testing using an Adobe XD prototype over Zoom with 8 participants in the U.S. and Canada.

Leading up to these remote sessions, I became the lone UX representative on the team and assumed the responsibilities of recruiting users and coordinating calendars in addition to the testing itself. I tested with each remote user at least twice – a couple 3 times – though they saw different features each time.

Each feature I designed for testing was closely associated with a specific scenario, and I would provide participants with reference materials for context, such as a fake visual of an obstacle or mock up plans to edit. Sometimes a feature would still be an early idea, but I would test general usability and also ask for contextual feedback.

The learnings from this were incredibly valuable, and I was able to make iterative changes on a weekly basis. This helped me understand at a granular level how a drill operator or crew supervisor thinks and allowed me to closely map the interface to their mental model.

<blockquote class="callout">
Thanks to my frequent interactions with users, by the end of my time with the team, our product owner’s supervisor commented that I knew more about HDD than some of their employees.
</blockquote>
{% endpart %}

{% figure "/images/bore/bore-remote-testing.png", "Remote usability test over video call, with a participant trying the bore plan prototype", "", "large", "border" %}

{% part %}
## Additional design efforts

While revamping the embedded app started as the primary objective, our team was also tasked with leveraging the Windows ecosystem to create a branded, pseudo operating system so only the installed apps could be accessed from the machine.

A persistent launch bar, fixed to the bottom of the screen, was created to provide quick access to all the apps installed on the device and offer a means to toggle between them while out in the field. This was the first deliverable our team completed so that other developers in the company's IT department could immediately adopt it and build companion apps.

Our team also simultaneously worked on a native mobile app that had many of the same basic features as the embedded solution. A lot of the user feedback gathered helped influence what features would be essential for a MVP and what could be possibly offered behind a paywall. This app went live in the summer of 2019 and is called <a href="https://apps.apple.com/us/app/boreplan/id1467957378" target="_blank" title="BorePlan on the App Store">BorePlan, available in the Apple and Android app stores today</a>.
{% endpart %}

{% part "Outcome" %}
<h2 id="ui-design">Going full bore</h2>

Not only is the new embedded app branded and better organized visually, it also gives users the freedom to create a bore plan directly on the drill. Users can edit imported or locally-created plans if they happen to run into issues during execution, then they can be exported onto a portable USB drive and added to printed project reports or other deliverables once the work is complete.

We also leverage a lot of the same information this equipment manufacturing company requests from users in the Projects web app around materials and hardware, which allows the system to make quick calculations, which were previously done manually by the driller or another crew member. Overall, the goal was to lower the barrier to entry for smaller crews who may not have access to the same resources available to larger companies.
{% endpart %}

{% images "med double-img", "" %}
{% img "/images/bore/VMR-RigSettings.jpg", "Settings screen for angle and distance units, machine model and rod type", "" %}
{% img "/images/bore/VMR-Modal.jpg", "Pop-up for editing the bore's entry angle, position and setback", "" %}
{% endimages %}

{% figure "/images/bore/VMR-Home.jpg", "Start screen with options to create, open or import a bore plan, or set up the rig", "", "med", "" %}

{% images "med double-img", "" %}
{% img "/images/bore/VMR-OpenFile.jpg", "List of saved bore plans with last updated date and status", "" %}
{% img "/images/bore/VMR-2FAB.jpg", "Bore plan with edit and delete buttons shown around a selected point", "" %}
{% endimages %}

{% figure "/images/bore/VMR-MudMix.jpg", "Mud mixture calculator showing the recommended fluid additives for a given machine and soil", "", "med", "" %}

{% part "Reflections &amp; Learnings" %}
## What I liked

Embedded apps were a new frontier for me. I’d mostly designed several web systems leading up to this project, so I enjoyed exploring a different platform and understanding what the possibilities and constraints were when crafting a new UI. Having collaborative teammates also helped – especially when they ran into issues and we were able to research and talk through what would be possible to achieve the most desirable experience.

## What I learned

I learned a lot about directional drilling – more than I ever thought I would or could. I think this is where my experience as a journalist benefits me as a UX designer. At the beginning it seemed like there was so much to learn in order to deliver a great product, but persistence and having a client team and users out in the field who were happy to educate me took me a long way. I will always remember what the colored utility flags mean when I see them on the side of the road.

## What I lacked

For a while, our team lacked velocity from a delivery standpoint. While I was able to execute from a design perspective, it took several sprints for the development to catch up. By the end of my time with the team, I was already exploring feature ideas with users that wouldn’t be groomed and put in the backlog for many months. This made it challenging to maintain the same level of collaboration towards the end.

## What I longed For

As I started to roll off the project, the team was in the home stretch of delivering the mobile app. I wished I could have stayed on a bit longer to provide QA or conduct user testing prior to the app going live in the app stores because there are some subtle UI differences I would have advocated against to maintain consistency with what was coming in the embedded app. All of my user testing was with a design prototype too, so it would have been great to test the real product with those same users.
{% endpart %}
