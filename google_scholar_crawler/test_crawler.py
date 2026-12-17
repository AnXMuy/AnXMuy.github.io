import copy
import json
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import Mock

from main import collect_author, write_results


class CrawlerTests(unittest.TestCase):
    def test_installed_scholarly_client_initializes(self):
        # Mocked fetch tests alone cannot detect incompatible transitive APIs.
        from scholarly import scholarly
        scholarly.set_timeout(30)
        scholarly.set_retries(2)

    def client(self, **changes):
        profile = {'name': 'Test Author', 'citedby': 100,
                   'publications': [{'author_pub_id': 'profile:paper', 'bib': {'title': 'MMAE'}}]}
        profile.update(changes)
        client = Mock()
        client.search_author_id.return_value = copy.deepcopy(profile)
        return client

    def test_outputs_preserve_existing_schema(self):
        client = self.client()
        author = collect_author(client, ' profile ')
        client.search_author_id.assert_called_once_with('profile')
        client.set_timeout.assert_called_once_with(30)
        client.set_retries.assert_called_once_with(2)
        self.assertIn('profile:paper', author['publications'])
        self.assertTrue(author['updated'].endswith('+00:00'))
        with tempfile.TemporaryDirectory() as directory:
            write_results(author, directory)
            data = json.loads((Path(directory) / 'gs_data.json').read_text())
            badge = json.loads((Path(directory) / 'gs_data_shieldsio.json').read_text())
            self.assertEqual(data, author)
            self.assertEqual(badge, {'schemaVersion': 1, 'label': 'citations', 'message': '100'})

    def test_zero_citations_and_no_publications_are_valid(self):
        self.assertEqual(collect_author(self.client(citedby=0, publications=[]), 'id')['citedby'], 0)

    def test_empty_profile_id_fails_before_network(self):
        client = self.client()
        with self.assertRaisesRegex(ValueError, 'GOOGLE_SCHOLAR_ID'):
            collect_author(client, '  ')
        client.search_author_id.assert_not_called()

    def test_invalid_profile_fails(self):
        for changes in ({'name': ''}, {'citedby': None}, {'citedby': -1},
                        {'citedby': True}, {'citedby': '100'}, {'publications': None}):
            with self.subTest(changes=changes), self.assertRaises(ValueError):
                collect_author(self.client(**changes), 'id')

    def test_fetch_failure_leaves_existing_results_untouched(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / 'gs_data.json'
            path.write_text('previous successful data')
            client = self.client()
            client.fill.side_effect = RuntimeError('Scholar blocked request')
            with self.assertRaises(RuntimeError):
                write_results(collect_author(client, 'id'), directory)
            self.assertEqual(path.read_text(), 'previous successful data')


class PublishingTests(unittest.TestCase):
    def test_create_update_and_unchanged_publish(self):
        script = Path(__file__).with_name('publish.sh').resolve()
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            remote, repo, results = root / 'remote.git', root / 'repo', root / 'results'
            def run(*args, cwd=None):
                return subprocess.check_output(args, cwd=cwd, stderr=subprocess.STDOUT, text=True)
            run('git', 'init', '--bare', str(remote))
            run('git', 'init', str(repo))
            run('git', 'config', 'user.name', 'Test', cwd=repo)
            run('git', 'config', 'user.email', 'test@example.com', cwd=repo)
            (repo / 'homepage.txt').write_text('preserve main and working files')
            run('git', 'add', '.', cwd=repo)
            run('git', 'commit', '-m', 'Initial homepage', cwd=repo)
            run('git', 'remote', 'add', 'origin', str(remote), cwd=repo)
            (repo / 'homepage.txt').write_text('uncommitted user changes')
            original_head = run('git', 'rev-parse', 'HEAD', cwd=repo)
            results.mkdir()
            write_results({'name': 'Test', 'citedby': 1, 'publications': {}}, results)
            run('bash', str(script), str(results), cwd=repo)
            def stats(*args):
                return run('git', '--git-dir', str(remote), *args)
            head = stats('rev-parse', 'google-scholar-stats')
            self.assertEqual(set(stats('ls-tree', '--name-only', 'google-scholar-stats').split()),
                             {'gs_data.json', 'gs_data_shieldsio.json'})
            run('bash', str(script), str(results), cwd=repo)
            self.assertEqual(stats('rev-parse', 'google-scholar-stats'), head)
            write_results({'name': 'Test', 'citedby': 2, 'publications': {}}, results)
            run('bash', str(script), str(results), cwd=repo)
            self.assertEqual(stats('rev-list', '--count', 'google-scholar-stats').strip(), '2')
            self.assertEqual(json.loads(stats('show', 'google-scholar-stats:gs_data.json'))['citedby'], 2)
            self.assertEqual(run('git', 'rev-parse', 'HEAD', cwd=repo), original_head)
            self.assertEqual((repo / 'homepage.txt').read_text(), 'uncommitted user changes')


if __name__ == '__main__':
    unittest.main()
