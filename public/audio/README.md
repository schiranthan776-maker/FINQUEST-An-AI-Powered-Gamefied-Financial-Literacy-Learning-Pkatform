# FinQuest Custom Audio Folder 🎵

You can place your own custom audio files (`.mp3`, `.wav`, `.ogg`, `.m4a`) in this `public/audio/` directory!

## 1. Custom Sound Effects Override
Place your custom sound effect files here and name them:
- `public/audio/correct.mp3` - Plays on correct answer
- `public/audio/wrong.mp3` - Plays on incorrect answer
- `public/audio/click.mp3` - Plays on button clicks
- `public/audio/victory.mp3` - Plays when completing a lesson
- `public/audio/streak.mp3` - Plays on combo streak

In `src/services/soundEngine.js`, you can call `soundEngine.playCustomAudio('/audio/correct.mp3')`.

## 2. Lesson Audio Narration
In `src/data/curriculum.js`, you can add an `audioUrl` field to any flashcard or question:
```js
flashcards: [
  {
    term: 'Medium of Exchange',
    definition: 'An item widely accepted to trade goods...',
    example: 'Paying ₹50 cash for bread...',
    audioUrl: '/audio/medium_of_exchange.mp3' // <-- Your custom narration MP3!
  }
]
```
When clicked, FinQuest will play your custom voice recording!
