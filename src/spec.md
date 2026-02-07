# Valentine Proposal Website for Gauri

## Overview
A cute, interactive Valentine proposal website where the user asks their best friend Gauri to be their Valentine. The application features playful interactions, gentle animations, romantic background music, and a warm romantic aesthetic with personalized nicknames and confession text.

## Visual Design
- Color palette: soft pastel pinks, blush, light peach, and warm whites
- Background: smooth pastel gradient with subtle floating hearts and sparkles
- All UI elements have rounded corners (buttons, cards, bubbles)
- Gentle animations throughout (fade, float, bounce, scale effects)
- Clean, romantic typography with cozy aesthetic
- Heart-shaped cursor hover effect

## Audio Features
- Soft, romantic instrumental background music that autoplays at low volume when the site loads
- Music loops smoothly and continuously
- Small mute/unmute button (music icon) positioned in a corner for easy access
- Toggle functionality to control audio playbook

## Landing Screen
- All content centered vertically and horizontally
- Main heading: "❤️ Gauri ❤️"
- Subheading: "Will you be my Valentine this year? 💘"
- **Confession text**:
  "I know we are best friends,  
  but I want you to be my Valentine.  
  Can we be together for one day, pleaseeeeeeeee."
- Italic subtext: "Every moment with you feels like a memory worth keeping."
- Two interactive buttons:
  - **Yes! 💖** button: rose pink with fast glowing pulse animation, slightly larger
  - **No 🙄** button: light grey or pale blue, smaller with playful interactions

## No Button Interactions
When clicked, the No button triggers playful responses with enhanced positioning:
- **Button repositioning**: No button moves to random positions but always maintains separation from Yes button to keep layout playful
- **Nickname rotation**: Uses random nicknames from the list: Gunnu, Gunni, Gauruu, Gaura, Bachuu, Rashmalai, Cutiepie, and Gunnu 🥺🫀
- Visual effects that rotate through: move away from cursor, shake briefly, shrink slightly, bounce, fade
- Display random cute speech bubbles with updated teasing messages:
  - "Wait… are you sure? 👀"
  - "That was a misclick, right? 😌"
  - "Think again, bestie 🙃"
  - "No escape allowed 💘"
  - "You're testing my patience 😂"
  - "This button is suspicious"
  - "Be honest now 😏"
  - "Friendship says try again 💕"
  - "Nice try, Gauri 😌"
  - "You already know the answer 🌸"
  - "This website believes in you"
  - "I'll pretend I didn't see that 🙈"
  - "Come on now 😭"
- After 6-8 clicks: make No button tiny and semi-transparent while Yes button becomes clearly dominant
- Gradually make Yes button more prominent while keeping No button clickable

## Success Flow (Yes Button)
Fast, responsive transition to celebration screen featuring:
- Confetti animation and floating hearts
- Soft glowing romantic pastel background
- Success message: "🎉 Yay! I knew you'd say yes! 💕"
- Romantic illustration card
- Follow-up text: "You just made my Valentine's Day special, Gunnu 💗"
- **Personal Memory Photos**: Display IMG-20251218-WA0042.jpg and IMG-20251218-WA0043.jpg inside a soft, rounded card with pastel pink or blush background. Images appear sequentially with gentle fade-in or slide-up animations, maintaining the cozy aesthetic. Photos are centered, responsive, and harmoniously integrated with celebration elements.

## Memory Section
Appears below celebration with:
- Title: "Why this felt right 💫"
- Sequential fade-in of 3-5 memory lines:
  - "From random laughs to comfortable silences"
  - "From best friends to this moment"
  - "Same chaos, different year"
  - "Some people just feel like home"
  - "Still choosing you, even as my Valentine"
  - "Because this year needed you in it"

## Just for You Section
Romantic quotes section with:
- Title: "Just for you 💫"
- Sequential fade-in of romantic quotes:
  1. "Where there is love there is life." — Mahatma Gandhi
  2. "I would rather spend one lifetime with you, than face all the ages of this world alone." — J.R.R. Tolkien
  3. "Love does not consist of gazing at each other, but in looking outward together in the same direction." — Antoine de Saint-Exupéry
  4. "You don't love someone for their looks, or their clothes, or for their fancy car, but because they sing a song only you can hear." — Oscar Wilde (commonly attributed)

## Interactive Features
- Soft click sound effects on button interactions
- Fast, smooth transitions between all screens and states
- Nickname rotation system for personalized teasing messages
- Progressive button behavior changes based on interaction count
- Smart button positioning to maintain separation and playful layout

## Footer
Centered footer with low opacity: "Made with 💖, honesty, and very real feelings."

## Technical Requirements
- Fully responsive design for mobile and desktop
- All game state and interactions handled in frontend only
- No backend data persistence required
- Fast animations and smooth transitions throughout
- Audio autoplay functionality with user controls
- Nickname randomization logic for interactive messages
- Button positioning logic to ensure No button never appears beside Yes button
- Optimized image loading performance for mobile and desktop
- Sequential image animations with proper timing and transitions
