# Citation data workflow

`Get Citation Data` runs daily at 08:00 UTC, on manual dispatch, and when its
workflow or crawler changes on `main`. It uses Python 3.11 and installs
`requirements.txt` before running the regression tests.

`GOOGLE_SCHOLAR_ID` may be supplied as a repository secret. If absent, the
workflow uses the homepage's public profile ID, `q38x_T8AAAAJ`.

The crawler validates the profile and citation count before writing
`results/gs_data.json` and `results/gs_data_shieldsio.json`. Failed or timed-out
fetches fail the job and skip publishing. Existing published data remains
unchanged. Google Scholar can rate-limit GitHub-hosted runners, so a successful
local fetch does not guarantee every scheduled fetch will succeed.

The publishing step uses the checkout's GitHub token with `contents: write`,
sets the bot's name and email, and creates or updates `google-scholar-stats`.
It preserves the branch history and pushes without force. Unchanged files do
not create an empty commit.

## Local verification

Run these commands from the repository root in an activated virtual environment.

```sh
python -m pip install -r google_scholar_crawler/requirements.txt
python -m unittest discover -s google_scholar_crawler -p 'test_*.py' -v
```

The tests use a mocked profile for fetch behavior and temporary local Git
repositories for publishing. The real dependency import test also checks that
`scholarly` can initialize with the installed package versions.

To fetch live data, run from `google_scholar_crawler`.

```sh
GOOGLE_SCHOLAR_ID=q38x_T8AAAAJ python main.py
```
