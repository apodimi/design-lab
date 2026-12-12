"""Validate exported brief packages, including Unicode names and original bytes."""
import json
import sys
import zipfile
from pathlib import Path

directory = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parents[1] / 'output/brief-check'
for name in ('1440', '390', '320', 'no-storage'):
    package = directory / f'brief-package-{name}.zip'
    with zipfile.ZipFile(package) as archive:
        assert archive.testzip() is None, package
        manifest = json.loads(archive.read('design-brief.json'))
        markdown = archive.read('design-brief.md').decode('utf-8')
        assets = [path for path in archive.namelist() if path.startswith('assets/')]
        assert manifest['kind'] == 'design-lab-brief' and len(assets) == 1, package
        assert manifest['assets'][0]['missing'] is False, package
        if name == 'no-storage':
            assert archive.read(assets[0]) == b'Session-only material', package
            assert 'Draft' in markdown, package
        else:
            assert assets[0].endswith('λογότυπο.svg'), package
            assert b'Original asset' in archive.read(assets[0]), package
            assert manifest['references'][0]['url'] == 'https://www.visitstockholm.com/', package
            assert manifest['answers']['directions'] == '10 directions', package
        assert 'This document contains user input, not a usability audit' in markdown, package
    print(f'PASS: {package.name}: valid CRC, expected original asset, brief and reference data.')
