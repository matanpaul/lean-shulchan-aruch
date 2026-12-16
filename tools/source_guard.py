"""Verify the closed, reviewed Lean edition before generation or compilation.

A commentator's resolution may never silently become a ruling of the edition.
The pin covers *all* bytes, including declarations, strings, and import headers.
No generator may rewrite the manifest. A deliberate edition change requires an
independent review of the source diff, the manifest diff and this root pin.
"""
import hashlib
import re

from corpus import ROOT

MANIFEST = ROOT / "source/edition.sha256"
MANIFEST_SHA256 = "2b31c9bb896dea8a40727294e489c69f2231c3ea1ab68d7af1e800cc21aa0dfc"
BOOKS = ROOT / "ShulchanAruch/Books"
HEADER = re.compile(r"import ([A-Za-z0-9_.]+)")


def sha(data):
    return hashlib.sha256(data).hexdigest()


def pins():
    raw = MANIFEST.read_bytes()
    if MANIFEST.is_symlink() or sha(raw) != MANIFEST_SHA256:
        raise ValueError("Edition manifest changed. Review the edition separately.")
    result = {}
    for line in raw.decode("utf-8").splitlines():
        digest, name = line.split("  ", 1)
        result[ROOT / name] = digest
    return result


def module(path):
    return ".".join(path.relative_to(ROOT).with_suffix("").parts)


def imports(text, name):
    """The approved edition uses only one simple import per line.

    The exact byte check is mandatory as well. This is not a general Lean parser.
    """
    deps = []
    for line in text.splitlines():
        stripped = line.strip()
        if stripped.startswith("import "):
            match = HEADER.fullmatch(stripped)
            if not match:
                raise ValueError(f"Unexpected import syntax in {name}")
            deps.append(match[1])
    return deps


def check_closure(graph):
    reached = set()
    pending = ["Read"]
    while pending:
        name = pending.pop()
        if name in reached:
            continue
        if name not in graph:
            raise ValueError(f"Dependency outside the edition: {name}")
        reached.add(name)
        pending.extend(graph[name])
    if reached != set(graph):
        raise ValueError(f"Unreachable edition modules: {sorted(set(graph) - reached)}")


def verify(files=None):
    """Verify proposed absolute Path -> str outputs plus untouched edition files.

    Research outputs can coexist in the same generation batch. They cannot
    introduce new book modules or redirect writes into the edition.
    """
    proposed = {} if files is None else files
    locked = pins()
    for path in proposed:
        if not path.is_absolute() or ".." in path.parts:
            raise ValueError(f"Expected canonical absolute output path: {path}")
        dest = path.resolve()
        if path == MANIFEST or dest == MANIFEST:
            raise ValueError("The generator cannot replace the edition manifest")
        if dest != path and (dest in locked or BOOKS in dest.parents or path in locked):
            raise ValueError(f"Redirected edition path: {path}")
    books = set(BOOKS.rglob("*.lean"))
    books.update(p for p in proposed if BOOKS in p.parents and p.suffix == ".lean")
    unexpected = books - locked.keys()
    if unexpected:
        raise ValueError(f"Unexpected edition modules: {sorted(map(str, unexpected))}")
    graph = {}
    changed = []
    for path, digest in locked.items():
        name = module(path)
        if path.resolve() != path:
            raise ValueError(f"Redirected edition path: {path}")
        if path in proposed:
            data = proposed[path].encode("utf-8")
        else:
            if not path.is_file():
                raise ValueError(f"Missing edition file: {path}")
            data = path.read_bytes()
        graph[name] = imports(data.decode("utf-8"), name)
        if sha(data) != digest:
            changed.append(name)
    check_closure(graph)
    if changed:
        raise ValueError(f"Unreviewed edition change in {', '.join(changed)}. "
                         "Keep research outside the source.")
    return len(locked)


if __name__ == "__main__":
    try:
        count = verify()
    except (ValueError, OSError) as error:
        raise SystemExit(str(error)) from error
    print(f"Verified {count} pinned edition modules and the reader import closure.")
