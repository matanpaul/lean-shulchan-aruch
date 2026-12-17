"""Build the workbench index from the same verified Lean clauses as the reader."""
import json

import details
import profiles


def catalog(books):
    """Attach local model tags and exclusions. Return [siman, seif, inputs, rules]."""
    index = {}
    for part in details.EDITIONS:
        chapters = books[part]
        index[part] = []
        clauses = {
            (s, k): [
                details.Clause(row["first"], row["last"], row["layer"], row["role"],
                               row["when"], row["outcome"], "")
                for row in page["rows"]
            ]
            for s, chapter in enumerate(chapters, 1)
            for k, page in enumerate(chapter, 1)
        }
        # Verify the TSV anchors so a change in clause order cannot put an
        # English model tag on an unrelated Hebrew reading.
        tags = profiles.bind_tags(clauses, profiles.RULES / f"{part}.tsv", complete=True)
        config = json.loads((profiles.RULES / f"{part}.json").read_text(encoding="utf8"))
        registry = profiles.profiles(clauses, tags, config)
        for (s, k), rows in clauses.items():
            page = chapters[s-1][k-1]
            profile = registry.get((s, k))
            if profile and profile.avoid:
                for expr, _ in profile.avoid:
                    profiles.guards(expr, rows)
                page["avoid"] = profile.avoid
            inputs = set()
            count = 0
            for i, c in enumerate(rows):
                if c.role in details.NOTES:
                    continue
                reading, issue, result = tags[s, k][i+1]
                page["rows"][i].update(reading=reading, issue=issue.replace("_", " "),
                                       result=result.replace("_", " "))
                if c.guards:
                    inputs.update(profiles.atoms(c.guards))
                    count += 1
            if count:
                index[part].append([s, k, len(inputs), count])
        print(part, len(index[part]), "generated experiments,", sum(x[3] for x in index[part]), "conditional readings")
    return index
