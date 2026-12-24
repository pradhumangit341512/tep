export interface Photo {
  src: string; // e.g. "/photos/og-omelette.jpg" (file in /public/photos)
  alt: string;
}

// Add your own dish photos here. The Gallery page shows them automatically.
export const photos: Photo[] = [];
