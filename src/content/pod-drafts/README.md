# SwS Research Pods - Real Content System

This directory contains **real SwS research pod profiles** ready to replace the Star Trek placeholder pods.

## Pod Guidelines

### What is a Research Pod?
Research pods are **autonomous teams of 3-8 researchers, makers, and community members** united by shared scientific challenges. They self-organize around community needs, share resources, and collaborate across disciplines.

### Pod Categories
Organize pods by their primary focus area:
- **Environmental Science** - Ocean health, climate, biodiversity
- **Community Health** - Public health, accessibility, wellness  
- **Technology & Tools** - Open hardware, software, data platforms
- **Social Innovation** - Economics, governance, community organizing
- **Education & Outreach** - Youth programs, citizen science, training
- **Cross-Disciplinary** - Multi-domain collaborative efforts

### Required Pod Information

#### Essential Details (Required)
```yaml
---
title: 'Pod Name'
description: 'One sentence describing the pod focus and community impact'
focus: 'Environmental Science'  # Primary category from above
status: 'active'  # active, forming, dormant, completed
founded: '2024-03'  # YYYY-MM format
members: 6  # Current active member count
location: 'Global'  # 'Global', 'San Francisco', 'Remote', etc.
image: '/images/pods/pod-slug.png'  # Hero image
contact: 'discord'  # Primary contact method: 'discord', 'email', 'website'
tags: ['ocean-health', 'edna', 'youth-science']  # 3-5 specific tags
placeholder: false  # Always false for real pods
draft: false  # Set to true while still organizing
---
```

#### Optional Enhancement Fields
```yaml
# Leadership & Organization  
leads: ['Dr. Maya Patel', 'Alex Chen']  # Pod coordinators
established: '2024-03-15'  # Specific founding date if known
meeting_schedule: 'Weekly Wednesdays 7pm PST'  # Regular meetings

# Resources & Tools
tools: ['R', 'qPCR', 'field-sampling-kit']  # Key tools/methods used
lab_access: 'UCSF Community Lab'  # Physical lab or makerspace
funding: ['NSF EAGER', 'community-crowdfunding']  # Current funding sources

# Collaboration & Impact
partner_orgs: ['Ocean Conservancy', 'SF Bay Student Org']  # External partners
current_projects: ['bay-area-edna-survey', 'youth-training-program']  # Active projects
publications: 2  # Number of community reports/papers produced
community_reach: 500  # Estimated people directly impacted

# Recruiting & Participation
seeking: ['marine-biologist', 'data-analyst', 'community-organizer']  # Roles needed
skill_level: 'all-welcome'  # 'beginner-friendly', 'intermediate', 'advanced', 'all-welcome'
time_commitment: '2-4 hours/week'  # Expected participation level
onboarding: 'monthly-orientation'  # How new members join
```

## Pod Profile Structure

### 1. Pod Overview (Required)
- **Mission statement** - One powerful sentence about impact
- **Community connection** - Which communities benefit?
- **Current focus** - What are you working on right now?

### 2. What We Do (Required)
- **Research activities** - Specific projects and methods
- **Community engagement** - How do you involve communities?
- **Collaboration style** - How does the pod work together?

### 3. Current Projects (Required)
- **Active projects** - 2-3 current initiatives
- **Recent achievements** - Concrete outcomes and impact
- **Upcoming milestones** - What's next in the pipeline?

### 4. Join Us (Required)
- **Who we're seeking** - Specific roles and skills needed
- **How to get involved** - Onboarding process
- **Time commitment** - Realistic expectations
- **Contact information** - How to reach out

### 5. Resources & Tools (Optional)
- **Equipment access** - Labs, instruments, software
- **Expertise available** - What skills exist in the pod?
- **Learning opportunities** - Training and mentorship offered

## Voice & Tone for Pods

- **Welcoming** - "Come as you are, contribute what you can"
- **Specific** - Clear about what the pod actually does
- **Impact-focused** - Emphasize community benefits
- **Collaborative** - Highlight teamwork and mutual support
- **Accessible** - No gatekeeping language or excessive jargon
- **Authentic** - Real challenges and honest about what's needed

## Pod Lifecycle Management

### Pod Status Types:
- **`active`** - Regular meetings, ongoing projects, recruiting
- **`forming`** - Just starting, seeking founding members
- **`dormant`** - Temporarily inactive, may reactivate
- **`completed`** - Accomplished goals, members moved on

### Status Guidelines:
- Update status quarterly
- Include `status_updated: '2025-01-15'` field for tracking
- Mark as `draft: true` if pod is still organizing internally
- Archive completed pods to separate directory

## File Naming Convention
Use descriptive kebab-case names:
- `ocean-health-edna-pod.md`
- `community-air-quality-sensors.md` 
- `bioacoustics-accessibility-research.md`
- `youth-stem-explorers-bay-area.md`

## Images for Pods
- Store pod images in `src/assets/images/pods/`
- Use group photos when possible (with consent)
- Show pods in action - sampling, building, meeting
- 1200x600px format for consistency
- Alt text describing the activity shown

## Integration with Website
Pod profiles automatically populate:
- `/pods` page gallery view
- Individual pod pages at `/pods/[slug]`
- Research page author bios
- Contact page collaboration opportunities

## Content Review Process
1. **Draft** - Pod self-documents using template
2. **Community Review** - Other pods and SwS members provide feedback
3. **Leadership Review** - SwS coordinators ensure alignment with values
4. **Publish** - Pod goes live on website
5. **Maintain** - Quarterly updates on status and projects