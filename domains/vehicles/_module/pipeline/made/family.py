"""A car built after another one: the same scripts, and only what is other written anew. The whole of its make/make.py:

  import sys
  from pathlib import Path
  sys.path.insert(0, str(next(p for p in Path(__file__).resolve().parents if (p / 'domains').is_dir()) / 'domains/vehicles/_module/pipeline/made'))
  from family import after
  base = after('modern/andante', __file__)       # its make.py with all that lies beside it: base.parts, base.panels, base.shape ...
  base.parts.wheel = wheel                       # a function of this file in the place of one of its own
  base.SAYS.update(mass=1290)                    # what its .json is to say in the place of the base's: any of its words
  if __name__ == '__main__': base.run()

  uv run --no-project --python 3.13 --with bpy==5.3.1 --with scipy --with shapely python cars/<maker>/<car>/make/make.py [folder] [fresh] [shade=0] ...      what the base's own make.py takes after its name

What is not touched comes out to the last digit as it does for the base, and the game keeps such a triangle once for both cars (docs/variations.md). So the skin (shape.py) is left alone where it can be: a longer bumper as a part, not as a pulled skin, for the middle of the car moves with its skin and all of it with that.
A file beside this make.py with the name of one of the base's (rims.py, say) is taken in its place. parts.glb: its own when there is one. By hand and without a line of script: copy that of the base here, change it (notes.md of the base says how), and run.
Functions of the base that take another one out of their own file (`from shape import HALF`) keep what they took: such a value is set in both places, base.HALF and base.parts.HALF."""
import importlib.util
import inspect
import sys
from pathlib import Path

ROOT = next(p for p in Path(__file__).resolve().parents if (p / 'domains').is_dir())
SAVE = None  # glb.save as it was before a word was put in


def after(of, file):
    """of: '<maker>/<car>'; file: the make.py of the car that is built after it -> the base's make.py as a module, not yet run"""
    own = Path(file).resolve(); car, there = own.parents[1], own.parents[3] / of / 'make'  # both lie in the same folder of cars
    if not there.is_dir(): there = ROOT / 'cars' / of / 'make'
    if not (there / 'make.py').is_file(): raise SystemExit(f'{of}: 짓는 스크립트가 없습니다 ({there}). 바탕으로 쓸 수 있는 차는 make/make.py가 있는 차입니다.')
    if there == own.parent: raise SystemExit(f'{of}: 자기 자신을 바탕으로 할 수 없습니다.')
    sys.path[:] = [str(own.parent), str(there), *(p for p in sys.path if p not in (str(own.parent), str(there)))]
    spec = importlib.util.spec_from_file_location('make', there / 'make.py'); M = importlib.util.module_from_spec(spec); sys.modules['make'] = M  # under this name another process finds it too (some cut their levels side by side)
    spec.loader.exec_module(M)
    if not hasattr(M, 'main'): raise SystemExit(f'{of}: make.py에 main(folder)이 없어 바탕으로 쓸 수 없습니다. 게임 쪽에 글로 부탁하세요.')
    M.NAME, M.__file__, M.SAYS = car.name, str(own), {}  # where it writes, its name, its parts.glb
    import glb
    global SAVE
    save = SAVE = SAVE or glb.save
    glb.save = lambda path, name, levels, info, *a, **k: save(path, name, levels, {**info, **M.SAYS}, *a, **k)
    if hasattr(M, 'WROTE'):  # what it has cut before is kept by the content of its scripts: these here count as well
        mine = b''.join(p.read_bytes() for p in sorted(own.parent.glob('*.py'))); M.WROTE = {n: b + mine for n, b in M.WROTE.items()}; M.KEPT = M.KEPT.parent / f'{car.parent.name}-{car.name}'

    def run(argv=None):
        A = list(sys.argv[1:] if argv is None else argv); said = dict(a.split('=', 1) for a in A if '=' in a); F = [a for a in A if '=' not in a and a != 'fresh']; takes = inspect.signature(M.main).parameters
        kind = lambda v, old: int(v) if isinstance(old, (bool, int)) else v; more = {('own' if k == 'parts' else k): v for k, v in said.items()}
        wrong = [k for k in more if k not in takes]
        if wrong: raise SystemExit(f'{of}의 make.py는 {", ".join(wrong)}을(를) 모릅니다. 아는 것: {", ".join(list(takes)[1:])}')
        M.main(F[0] if F else str(car), **({'fresh': True} if 'fresh' in A and 'fresh' in takes else {}), **{k: kind(v, takes[k].default) for k, v in more.items()})
    M.run = run; return M
