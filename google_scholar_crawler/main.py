"""Fetch a Scholar profile and publish the existing citation JSON formats."""

import json
import os
from datetime import datetime, timezone
from pathlib import Path


def collect_author(client, scholar_id):
    scholar_id = scholar_id.strip()
    if not scholar_id:
        raise ValueError("GOOGLE_SCHOLAR_ID must contain a Google Scholar profile ID")
    client.set_timeout(30)
    client.set_retries(2)
    author = client.search_author_id(scholar_id)
    client.fill(author, sections=['basics', 'indices', 'counts', 'publications'])
    if not author.get('name'):
        raise ValueError("Google Scholar returned a profile without a name")
    citations = author.get('citedby')
    if type(citations) is not int or citations < 0:
        raise ValueError("Google Scholar returned a missing or invalid citation count")
    publications = author.get('publications')
    if not isinstance(publications, list):
        raise ValueError("Google Scholar returned a missing or invalid publication list")
    author['publications'] = {paper['author_pub_id']: paper for paper in publications}
    author['updated'] = datetime.now(timezone.utc).isoformat()
    return author


def write_results(author, directory):
    # Serialize both files before touching any existing data.
    payloads = {
        'gs_data.json': json.dumps(author, ensure_ascii=False, indent=2) + '\n',
        'gs_data_shieldsio.json': json.dumps({
            'schemaVersion': 1,
            'label': 'citations',
            'message': str(author['citedby']),
        }, indent=2) + '\n',
    }
    directory = Path(directory)
    directory.mkdir(parents=True, exist_ok=True)
    for name, payload in payloads.items():
        temporary = directory / (name + '.tmp')
        temporary.write_text(payload, encoding='utf-8')
        temporary.replace(directory / name)


def main():
    from scholarly import scholarly

    author = collect_author(scholarly, os.environ.get('GOOGLE_SCHOLAR_ID', ''))
    write_results(author, 'results')
    print(f"Fetched {author['citedby']} citations for {author['name']}")


if __name__ == '__main__':
    main()
