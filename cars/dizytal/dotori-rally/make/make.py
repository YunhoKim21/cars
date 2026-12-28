"""The sample of a car that is built after another one (domains/vehicles/_module/docs/variations.md): dizytal/dotori on steel wheels, lighter and stronger. All else is made by the scripts of that car, and comes out as it does there.
  uv run --no-project --python 3.13 --with bpy==5.3.1 --with scipy --with shapely python cars/dizytal/dotori-rally/make/make.py [folder]"""
import sys
from pathlib import Path
import numpy as np
sys.path.insert(0, str(next(p for p in Path(__file__).resolve().parents if (p / 'domains').is_dir()) / 'domains/vehicles/_module/pipeline/made'))
from family import after
from shapely.geometry import Point

base = after('dizytal/dotori', __file__)


def holes(s, by=0.):
    """ten round holes near the rim in the place of the five petals: a steel wheel"""
    return [Point(.150 * np.cos(a), .150 * np.sin(a)).buffer(.020 + by, 4) for a in np.arange(10) * 2 * np.pi / 10]


base.parts.petals = holes
base.SAYS.update(mass=1090)  # kg, a guess: less inside it than in that one

if __name__ == '__main__': base.run()
