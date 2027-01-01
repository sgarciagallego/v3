# Fonts of the word "everyone"

Each file has only the letters e, v, r, y, o and n of a font from [Google Fonts](https://github.com/google/fonts), without hinting or layout features. The size and the line are changed to those of the heading font, and the font is renamed, as some of the originals have a Reserved Font Name.

| File | From | Licence |
| --- | --- | --- |
| `didone.woff2` | [Abril Fatface](https://github.com/google/fonts/tree/main/ofl/abrilfatface) | [OFL 1.1](LICENSE-OFL.txt) |
| `slab.woff2` | [Alfa Slab One](https://github.com/google/fonts/tree/main/ofl/alfaslabone) | [OFL 1.1](LICENSE-OFL.txt) |
| `blackletter.woff2` | [UnifrakturCook](https://github.com/google/fonts/tree/main/ofl/unifrakturcook) | [OFL 1.1](LICENSE-OFL.txt) |
| `script.woff2` | [Pacifico](https://github.com/google/fonts/tree/main/ofl/pacifico) | [OFL 1.1](LICENSE-OFL.txt) |
| `pixel.woff2` | [VT323](https://github.com/google/fonts/tree/main/ofl/vt323) | [OFL 1.1](LICENSE-OFL.txt) |
| `typewriter.woff2` | [Special Elite](https://github.com/google/fonts/tree/main/apache/specialelite) | [Apache 2.0](LICENSE-Apache.txt) |
| `inline.woff2` | [Fascinate Inline](https://github.com/google/fonts/tree/main/ofl/fascinateinline) | [OFL 1.1](LICENSE-OFL.txt) |
| `outline.woff2` | [Londrina Shadow](https://github.com/google/fonts/tree/main/ofl/londrinashadow) | [OFL 1.1](LICENSE-OFL.txt) |

## Change a face

1. Choose an openly licensed font, and add its copyright notice to the licence file. Give the new file a name of its own.
2. Install [fontTools](https://github.com/fonttools/fonttools) outside the project: `python3 -m venv /tmp/fonts && /tmp/fonts/bin/pip install fonttools brotli`.
3. Save the script below as `/tmp/fonts/cut.py`, and run it: `/tmp/fonts/bin/python /tmp/fonts/cut.py Original.ttf slab.woff2 "Everyone Slab"`. For a narrow font, add `1.25`, the most that its letters may be widened.
4. Look at each letter in `mixes.ts` (`src/components/atoms/slogan`). One that the script had to narrow by more than a third looks squeezed, so give that letter another face. Set `from` there to about how heavy the new face looks.

It keeps six letters, makes them as tall as those of the heading font on the same line, and fits each in the width that "everyone" has for it.

```python
import sys

from fontTools import subset
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont

# The width for each letter, the height of an "n" and the line of the heading font, in ems
ROOM = {"e": 0.49, "v": 0.47, "r": 0.32, "y": 0.52, "o": 0.54, "n": 0.54}
HEIGHT, ABOVE, BELOW = 0.52, 0.93, 0.27

source, target, name, *widest = sys.argv[1:]
widest = float(widest[0]) if widest else 1
font = TTFont(source)

options = subset.Options(layout_features=[], hinting=False, name_IDs=[0, 1, 2, 4, 6, 13, 14])
options.drop_tables += ["GSUB", "GPOS", "GDEF", "kern", "gasp"]
subsetter = subset.Subsetter(options)
subsetter.populate(text="".join(ROOM))
subsetter.subset(font)

glyphs, letters = font.getGlyphSet(), font.getBestCmap()


def bounds(letter):
    pen = BoundsPen(glyphs)
    glyphs[letters[ord(letter)]].draw(pen)
    return pen.bounds


em = round(bounds("n")[3] / HEIGHT)
cut = {}
for letter, room in ROOM.items():
    left, _, right, _ = bounds(letter)
    width = round(room * em)
    fit = min(widest, width / (right - left))
    side = (width - (right - left) * fit) / 2
    drawing, pen = DecomposingRecordingPen(glyphs), TTGlyphPen(None)
    glyphs[letters[ord(letter)]].draw(drawing)
    drawing.replay(TransformPen(pen, (fit, 0, 0, 1, side - left * fit, 0)))
    cut[letters[ord(letter)]] = pen.glyph(), (width, round(side))
    print(letter, f"{fit:.2f}")

for glyph, (outline, metrics) in cut.items():
    font["glyf"][glyph], font["hmtx"][glyph] = outline, metrics

font["head"].unitsPerEm = em
above, below = round(ABOVE * em), round(BELOW * em)
font["hhea"].ascent, font["hhea"].descent, font["hhea"].lineGap = above, -below, 0
table = font["OS/2"]
table.sTypoAscender, table.sTypoDescender, table.sTypoLineGap = above, -below, 0
table.usWinAscent, table.usWinDescent = above, below

for record in font["name"].names:
    if record.nameID in (1, 4, 6):
        record.string = name.replace(" ", "") if record.nameID == 6 else name

font.flavor = "woff2"
font.save(target)
```
