# PolyMind Design Guidelines

## Design Approach

**Selected System**: Material Design 3 principles with inspiration from Linear's modern productivity aesthetics and Slack's conversation patterns

**Justification**: PolyMind is a utility-focused brainstorming tool requiring clear information hierarchy, readable debate flows, and efficient interaction patterns. Material Design provides excellent patterns for data-dense interfaces while maintaining visual clarity.

## Core Design Elements

### Typography

**Font Family**: 
- Primary: Inter (Google Fonts) for UI and body text
- Monospace: JetBrains Mono for technical details or code snippets if needed

**Hierarchy**:
- Page Titles: text-4xl font-bold (36px)
- Section Headers: text-2xl font-semibold (24px)
- Agent Names: text-lg font-semibold (18px)
- Body Text: text-base (16px) with leading-relaxed for readability
- Meta Information: text-sm text-gray-600 (14px)
- Timestamps/Labels: text-xs (12px)

### Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, and 8 for consistency
- Micro spacing: p-2, gap-2 (8px)
- Standard spacing: p-4, gap-4, m-4 (16px)
- Section spacing: p-6, gap-6 (24px)
- Major sections: p-8, py-8 (32px)

**Grid Structure**:
- Container: max-w-7xl mx-auto for main content
- Debate Area: max-w-5xl for optimal reading width
- Sidebar (if needed): Fixed width w-64 or w-80

## Component Library

### Agent Persona Cards

Four distinct agent identities with unique visual treatments:

**Engineer** (Blue Palette):
- Avatar: Circuit/gear icon
- Border/accent: Blue-600
- Background tint: Blue-50
- Personality: Structured, analytical responses

**Visionary** (Purple Palette):
- Avatar: Lightbulb/star icon
- Border/accent: Purple-600
- Background tint: Purple-50
- Personality: Creative, expansive thinking

**Economist** (Green Palette):
- Avatar: Chart/graph icon
- Border/accent: Green-600
- Background tint: Green-50
- Personality: Data-driven, ROI-focused

**Ethical Guardian** (Amber Palette):
- Avatar: Shield/balance icon
- Border/accent: Amber-600
- Background tint: Amber-50
- Personality: Thoughtful, impact-conscious

### Debate Interface

**Message Bubbles**:
- Rounded corners: rounded-xl
- Shadow: shadow-sm
- Padding: p-6
- Border-left indicator: border-l-4 in agent's accent color
- Agent avatar: Top-left, w-10 h-10 rounded-full
- Timestamp: text-xs in top-right corner

**Threading System**:
- Indent responses: ml-12 for nested replies
- Connection lines: Subtle border-l-2 border-gray-200 connecting related arguments
- Round indicators: Numbers 1, 2, 3, etc. for debate rounds

### Input Section

**Challenge Input Area**:
- Full-width card with rounded-lg
- Multi-line textarea: min-h-32
- Character counter: Bottom-right corner
- Submit button: Primary CTA with px-8 py-3

**Suggested Topics**:
- Horizontal scrollable chips: flex overflow-x-auto gap-2
- Each chip: px-4 py-2 rounded-full border with hover:shadow transition

### Progress Tracker

**Debate Rounds Indicator**:
- Horizontal stepper showing current round
- Completed rounds: Filled circles with checkmarks
- Current round: Pulsing circle with accent border
- Future rounds: Outlined circles
- Spacing: gap-4 between steps

### Synthesis Panel

**Final Solution Card**:
- Prominent placement with elevated shadow-lg
- Icon: Combined/merge symbol at top
- Content: Larger text-lg for emphasis
- Highlight key insights with bold text or subtle bg-gray-100 backgrounds
- Call-to-action buttons: "Export as PDF", "Share Results", "Start New Debate"

### Navigation

**Top Header**:
- Height: h-16
- Logo/brand on left
- Navigation links: flex gap-6 in center
- User actions: Right-aligned
- Sticky positioning: sticky top-0 with backdrop-blur-md

**Sidebar (Optional for History)**:
- Fixed position on desktop (lg:block hidden on mobile)
- Debate history list with timestamps
- Search/filter input at top
- Each history item shows topic preview and agent count

### Action Buttons

**Primary Actions**: 
- Solid backgrounds with agent-specific colors
- px-6 py-3, rounded-lg
- font-semibold text-base

**Secondary Actions**:
- Outlined buttons with border-2
- Same padding as primary
- Hover: Fill with subtle background

## Animations

Use sparingly and purposefully:
- Agent avatar pulse during "thinking": animate-pulse
- New message slide-in: transition-all duration-300 ease-out
- Round completion checkmark: Scale animation
- NO complex scroll-based animations
- NO distracting background effects

## Images

**Hero Section**: 
Include a conceptual illustration showing four abstract personas around a glowing central idea/lightbulb. Style should be modern, gradient-based with geometric shapes representing collaboration and diverse thinking. Place this as a full-width hero with max-h-96, with blurred button backgrounds for any CTAs overlaid on the image.

**Agent Avatars**:
Use icon library (Heroicons) for agent persona icons, not custom illustrations. Simple, recognizable symbols in circular containers.

**No other images needed** - focus on clean typography and agent-specific color coding for visual distinction.

## Page Structure

**Landing Page**:
1. Hero with value proposition and "Start Brainstorming" CTA (h-96)
2. "How It Works" section with 4-step process (py-20)
3. Agent showcase grid: 2x2 on desktop, stack on mobile
4. Example debate snippet showing interface preview
5. Use case examples (sustainability, education, etc.) as cards
6. Final CTA section: "Experience Multi-Perspective Thinking" (py-16)

**Debate Interface**:
- Challenge input at top (sticky or prominent card)
- Real-time debate stream: Chronological agent responses
- Progress tracker in sidebar or top banner
- Synthesis panel appears after final round
- Fixed action bar at bottom for mobile