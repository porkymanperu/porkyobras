# Porky Obras - Public Works Map

A mobile-first interactive map application that displays registered public works in Lima, Peru with filtering by work type and detailed information for each project.

**Experience Qualities**:
1. **Efficient** - Users can quickly filter and locate specific public works projects with minimal interaction
2. **Informative** - Clear presentation of project status, descriptions, and photographic evidence builds transparency
3. **Accessible** - Large touch targets, high contrast, and intuitive navigation ensure usability across all devices and users

**Complexity Level**: Light Application (multiple features with basic state)
This is a focused mapping application with filtering, modal interactions, and data visualization. It has straightforward state management (filter selection, modal open/close) without requiring multiple views or complex workflows.

## Essential Features

### Interactive Map Display
- **Functionality**: Full-screen map showing all registered public works with category-specific markers
- **Purpose**: Provides immediate geographic context and overview of all projects
- **Trigger**: Application loads
- **Progression**: App loads → Map renders with all markers → User sees geographic distribution of works
- **Success criteria**: All works display with correct coordinates, markers are visible and tappable

### Work Type Filtering
- **Functionality**: Top bar selector that filters visible markers by work category
- **Purpose**: Allows users to focus on specific types of infrastructure projects
- **Trigger**: User taps category selector in top bar
- **Progression**: User taps filter → Dropdown opens → User selects category → Map updates markers instantly
- **Success criteria**: Only markers matching selected type remain visible; "All" option shows everything

### Work Detail Modal
- **Functionality**: Popup displaying comprehensive information when marker is tapped
- **Purpose**: Provides detailed project information, images, and status updates
- **Trigger**: User taps a map marker
- **Progression**: User taps marker → Modal slides up → Shows name, image, status badge, description → User can expand description or open external link
- **Success criteria**: Modal displays all available data, handles missing images gracefully, "see more" link opens in new tab

### Category-Specific Icons
- **Functionality**: Visual differentiation of work types through distinct marker icons
- **Purpose**: Enables quick visual scanning and category identification on the map
- **Trigger**: Marker renders on map
- **Progression**: Map loads → Each marker renders with type-specific icon → User recognizes categories visually
- **Success criteria**: All 8 work types have distinct, recognizable icons in consistent visual style

## Edge Case Handling

- **Missing Images**: Display placeholder image with work type icon when photo_actual_url is null
- **Missing Links**: Hide "More Information" button when link_mas_info is null
- **Long Descriptions**: Truncate at 500 characters with "Show more" expansion for longer content
- **Clustered Markers**: Works at same location should remain individually accessible
- **Empty Filter Results**: Show message "No works found for this category" when filter yields no results
- **Map Load Failure**: Display error message with retry option if map tiles fail to load

## Design Direction

The design should evoke **civic transparency, professionalism, and approachability**. Think government service meets modern tech—trustworthy blue tones balanced with warm accent colors that feel welcoming. The interface should feel official yet accessible, data-rich yet clean. Visual hierarchy should guide users naturally from overview (map) to detail (modal), with clear status indicators that communicate project progress at a glance.

## Color Selection

A civic-focused palette with government blues and status-driven accent colors:

- **Primary Color**: Deep civic blue `oklch(0.45 0.15 250)` - Conveys authority, trust, and official government status
- **Secondary Colors**: 
  - Warm construction orange `oklch(0.65 0.18 45)` for active/in-progress states
  - Clean slate gray `oklch(0.55 0.02 250)` for neutral UI elements
- **Accent Color**: Bright status green `oklch(0.70 0.20 145)` for completed works and success states
- **Foreground/Background Pairings**:
  - Primary Blue (oklch(0.45 0.15 250)): White text (oklch(0.98 0 0)) - Ratio 8.2:1 ✓
  - Construction Orange (oklch(0.65 0.18 45)): White text (oklch(0.98 0 0)) - Ratio 5.1:1 ✓
  - Status Green (oklch(0.70 0.20 145)): White text (oklch(0.98 0 0)) - Ratio 4.8:1 ✓
  - Background (oklch(0.97 0.005 250)): Dark text (oklch(0.20 0.02 250)) - Ratio 14.5:1 ✓

## Font Selection

Typography should balance governmental formality with modern readability, using clear sans-serif faces optimized for mobile screens and data display.

- **Primary Font**: Space Grotesk - Technical yet approachable, excellent for headings and UI elements
- **Secondary Font**: Inter - Highly legible for body text and data, optimized for screens

- **Typographic Hierarchy**:
  - H1 (Modal Title): Space Grotesk Bold/24px/tight tracking
  - H2 (Filter Bar): Space Grotesk Medium/16px/normal tracking
  - Body (Description): Inter Regular/15px/relaxed leading (1.6)
  - Caption (Location): Inter Medium/13px/normal leading
  - Badge (Status): Inter SemiBold/12px/uppercase/wide tracking

## Animations

Animations should feel purposeful and governmental—smooth but not playful. Modal transitions slide up from bottom with gentle ease for mobile feel. Marker filtering fades markers in/out with staggered timing (50ms offset) to indicate system is working. Filter dropdown expands with subtle spring physics. Status badges pulse gently on "in progress" works to draw attention to active projects. Hover states on desktop use 150ms color transitions.

## Component Selection

- **Components**:
  - **Select**: Filter dropdown in top bar with shadcn Select component
  - **Dialog/Drawer**: Mobile-optimized Drawer for work details (slides from bottom)
  - **Badge**: Status indicators with variant colors (adjudicado=blue, en_ejecucion=orange, ejecutado=green)
  - **Button**: "Ver más información" CTA and close actions
  - **Card**: Container for work information within modal
  - **ScrollArea**: For long descriptions within constrained modal height
  
- **Customizations**:
  - Custom map marker components with category icons from Phosphor
  - Image component with placeholder fallback logic
  - Expandable description component with "show more/less" toggle
  - Custom top bar with fixed positioning and subtle shadow
  
- **States**:
  - Buttons: Solid primary for CTAs, ghost for secondary actions, scale on tap (0.95)
  - Select: Highlighted border on focus, dropdown animates down with arrow indicator
  - Markers: Scale up 1.1x on hover (desktop), drop shadow increases, z-index raises
  - Badges: Solid backgrounds with high contrast text, subtle shadow for depth
  
- **Icon Selection**:
  - Bridge (mega obras) - Phosphor `Bridge`
  - Drop (agua emergencia) - Phosphor `Drop`
  - FirstAid (hospitales) - Phosphor `FirstAid`
  - Bowl (ollas comunes) - Phosphor `BowlFood`
  - Motorcycle (motos) - Phosphor `Motorcycle`
  - Buildings (centro histórico) - Phosphor `Buildings`
  - CurrencyCircleDollar (peajes) - Phosphor `CurrencyCircleDollar`
  - HardHat (infraestructura) - Phosphor `HardHat`
  
- **Spacing**:
  - Top bar: py-3 px-4 (mobile), py-4 px-6 (desktop)
  - Modal content: p-6 gap-4 for sections
  - Marker clusters: min 32px separation
  - Touch targets: min 44x44px for all interactive elements
  
- **Mobile**:
  - Top bar remains fixed with z-50
  - Drawer slides from bottom (native mobile pattern)
  - Filter select opens as bottom sheet on mobile
  - Map controls positioned for thumb reach (bottom-right)
  - Description text: 15px minimum for readability without zoom
