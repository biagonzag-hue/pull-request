from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"

BACKGROUND = (10, 14, 18, 255)
ACCENT = (200, 255, 61, 255)
DESIGN = 64
SUPERSAMPLE = 4

SHAPES = [
    (22, 29.5, 20, 5, 1.5),
    (8, 27, 6, 10, 2),
    (15, 20, 7, 24, 2.5),
    (42, 20, 7, 24, 2.5),
    (50, 27, 6, 10, 2),
]


def render(size: int, scale: float, destination: Path) -> None:
    canvas_size = size * SUPERSAMPLE
    image = Image.new("RGBA", (canvas_size, canvas_size), BACKGROUND)
    draw = ImageDraw.Draw(image)
    unit = canvas_size / DESIGN
    center = canvas_size / 2

    def point(value: float) -> float:
        return center + (value - DESIGN / 2) * scale * unit

    for x, y, width, height, radius in SHAPES:
        draw.rounded_rectangle(
            (
                round(point(x)),
                round(point(y)),
                round(point(x + width)),
                round(point(y + height)),
            ),
            radius=round(radius * scale * unit),
            fill=ACCENT,
        )

    image.resize((size, size), Image.Resampling.LANCZOS).save(
        destination, format="PNG", optimize=True
    )


def main() -> None:
    render(192, 1.0, PUBLIC / "pwa-192x192.png")
    render(512, 1.0, PUBLIC / "pwa-512x512.png")
    render(192, 0.8, PUBLIC / "maskable-192x192.png")
    render(512, 0.8, PUBLIC / "maskable-512x512.png")
    render(180, 1.0, PUBLIC / "apple-touch-icon.png")


if __name__ == "__main__":
    main()
