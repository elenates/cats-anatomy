"""Put a cut-out patient into the drawn basket (Na veterině #131: Ája and the kittens).

The basket is our own drawing in two layers: veterina/kosik-zadni.svg (back rim and the dark inside,
behind the animal) and veterina/kosik-predni.svg (blanket and basket front, in front of it). The lower
part of the animal is darkened a little, as if it sat in the basket's shadow.

    python3 tools/images/veterina_kosik.py <cut-out.webp> <out.webp> <width> <rim at fraction of height>
    # Ája:    aja-cut.webp    images/veterina/vyrezy/aja.webp    520 0.94   (the rembg u2net cut-out of the head and shoulders)
    # kittens: kotata-cut.webp images/veterina/vyrezy/kotata.webp 540 0.86

Needs Pillow, numpy and cairosvg.
"""
import os, sys, io
import numpy as np, cairosvg
from PIL import Image, ImageFilter

HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "veterina")
RIM_Y = 330  # basket opening (ellipse centre) in the 600×600 drawing


def layer(name):
    png = cairosvg.svg2png(url=os.path.join(HERE, name), output_width=600, output_height=600)
    return Image.open(io.BytesIO(png)).convert("RGBA")


def main(src, out, width, rim):
    back, front = layer("kosik-zadni.svg"), layer("kosik-predni.svg")
    cat = Image.open(src).convert("RGBA")
    cat = cat.resize((width, round(cat.height * width / cat.width)), Image.LANCZOS)
    cat.putalpha(cat.split()[3].filter(ImageFilter.MinFilter(3)))  # drop the 1 px halo
    y0 = RIM_Y + 15 - int(cat.height * rim)
    a = np.array(cat).astype(float)
    for y in range(a.shape[0]):  # shade towards the rim
        a[y, :, :3] *= 1 - min(1, max(0, (y + y0 - 260) / 85)) * 0.5
    cat = Image.fromarray(a.astype("uint8"))
    top = max(0, -y0) + 20
    s = Image.new("RGBA", (600, 600 + top), (0, 0, 0, 0))
    s.alpha_composite(back, (0, top))
    s.alpha_composite(cat, ((600 - width) // 2, y0 + top))
    s.alpha_composite(front, (0, top))
    s = s.crop(s.getbbox())
    s.save(out, "WEBP", quality=85, method=6)
    print(out, s.size)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], int(sys.argv[3]), float(sys.argv[4]))
