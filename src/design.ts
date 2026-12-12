/**
 * The design schema for this site, written by rwaft from the build plan.
 * Its colours and fonts are also Tailwind tokens in src/index.css: style with
 * those utilities (bg-primary, text-muted-foreground, font-heading) rather than
 * reading the raw values here.
 */
export const site = {
	"name": "Atelier Objects",
	"tagline": "Curated essentials for the intentional home",
	"kind": "website",
	"layout": "site",
	"pages": [
		{
			"name": "Home",
			"path": "/"
		},
		{
			"name": "Catalog",
			"path": "/catalog"
		},
		{
			"name": "Product Detail",
			"path": "/product"
		},
		{
			"name": "Checkout",
			"path": "/checkout"
		}
	],
	"design": {
		"mood": "warm editorial minimalist tactile architectural",
		"mode": "light",
		"palette": {
			"background": "#f9f6f0",
			"foreground": "#1a1715",
			"card": "#ffffff",
			"cardForeground": "#1a1715",
			"primary": "#2c2621",
			"primaryForeground": "#faf8f5",
			"secondary": "#eae3d9",
			"secondaryForeground": "#2c2621",
			"muted": "#f0eae1",
			"mutedForeground": "#706962",
			"accent": "#c45b38",
			"accentForeground": "#0a0a0a",
			"border": "#e4ddd3",
			"ring": "#2c2621"
		},
		"fonts": {
			"heading": "Instrument Serif",
			"body": "Plus Jakarta Sans"
		},
		"radius": "sm"
	},
	"photoCredit": false
} as const
