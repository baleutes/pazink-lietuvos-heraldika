# Pažink Lietuvos Heraldiką

Source code to a Lithuanian coat of arms guessing game built with React and TypeScript.

## Project Structure

```
src/
├── components/
│   ├── Quiz.tsx              # Main game component
│   └── Quiz.module.css       # Component styling
├── hooks/
│   └── useQuiz.ts            # Game logic hook
├── data/
│   └── coats-of-arms.json    # Tracks which .png to display for which city/town/village
├── App.tsx                   # Root component
├── main.tsx                  # Entry point
└── index.css                 # Global styles
public/
├── coats-of-arms/            # 410 .png coat of arms images for various Lithuanian cities, towns and villages
└── favicon.png               # Lithuanian coat of arms used as the project's favicon
```

## Requirements

The only requirement is to have NodeJS 16 (or newer) installed on your machine.

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/pazink-lietuvos-heraldika.git
cd pazink-lietuvos-heraldika
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser