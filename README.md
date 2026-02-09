# MaydayMap

**Know the number. Anywhere in the world.**

MaydayMap is an open-source website that displays emergency phone numbers - police, fire, and medical - for every country, built around an interactive 3D globe. Click a country, get the numbers. No sign-up, no ads, no nonsense.

## Why This Exists

This project was born from a real emergency. I was threatened in Costa Rica and had no idea what number to call. I wish I could have found country's useful information quickly. MaydayMap exists so that never happens to anyone else.

## Tech Stack

- **Next.js** (App Router) - framework
- **react-globe.gl** - interactive 3D globe
- **Tailwind CSS** - styling
- **Static JSON** - emergency number data (no backend needed)

## Getting Started

```bash
# Clone the repo
git clone https://github.com/maydayhelp/maydayhelp.git
cd maydayhelp

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
app/           → Next.js App Router pages and layouts
components/    → React components (globe, panels, etc.)
data/          → Static JSON data (emergency numbers)
public/        → Static assets (textures, images)
```

## Contributing

Contributions are welcome! Whether it's fixing a typo, adding missing emergency numbers, or improving the UI — every bit helps.

1. Fork the repo
2. Create a branch (`git checkout -b fix/missing-numbers`)
3. Make your changes
4. Open a pull request

If you're adding or correcting emergency numbers, please cite a reliable source.

## License

This project is licensed under the [GNU General Public License v3.0](LICENSE).
